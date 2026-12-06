
// Example of streaming spectrogram data from WebAudio to WebGL2
class Gabber {
    constructor(midiKeyStart,midiKeyStop,bandsPerOctave, onStatus = () => {}, options = {}) {
        this.onStatus = onStatus;
        this.active = true;
        this.pitchByBlock = new Map();
        this.options = options;
        const input = options.audio ? Promise.resolve(null) : navigator.mediaDevices.getUserMedia({audio: true});
        input.then(stream => {

          if (!this.active) { stream?.getTracks().forEach(track => track.stop()); return; }
          this.stream = stream;
          this.audioContext = new AudioContext();

          this.magInfo = new Map();

          this.max_t_index = -100000;
          
          return Promise.all([this.audioContext.audioWorklet.addModule('js/gabber-bridge-processor.js'),
              options.pitch ? this.audioContext.audioWorklet.addModule('js/pitch-processor.js') : Promise.resolve()]).then(() => {

            if (!this.active) return;
            // After the resolution of module loading, an AudioWorkletNode can be
            // constructed.
            let GabberWorkletNode = new AudioWorkletNode(this.audioContext, 'gabber-processor', {
              channelCount:1, channelCountMode:'explicit',
              parameterData: {
                bands_per_octave: Math.floor(bandsPerOctave),
                sample_rate: this.audioContext.sampleRate,
                ff_min: this.midiKeyToHz(midiKeyStart),
                ff_max: this.midiKeyToHz(midiKeyStop),
                ff_ref: 440,
                overlap:0}
            });

            GabberWorkletNode.port.onmessage = (event) => {
              let data = event.data;

              if(Array.isArray(data)){
                this.collectCoefficients(data);

              } else if (data.analysis_sample !== undefined) {
                this.hasAudioClock = true;
                this.max_t_index = Math.max(this.max_t_index, Math.floor(data.analysis_sample / 1024));
              } else if (data['bin_centers']){
                this.frequencies = data['frequencies'];
              } else {
                console.error("Unknown message type",data);
              }
             
            };
            this.max_mag = 0.00000000001;

            this.microphone = options.audio ? this.audioContext.createMediaElementSource(options.audio) :
                this.audioContext.createMediaStreamSource(stream);
            if (options.audio) this.microphone.connect(this.audioContext.destination);
            if (options.pitch) {
                const pitchNode = new AudioWorkletNode(this.audioContext, 'gabber-pitch');
                pitchNode.port.onmessage = ({data}) => {
                    const block = Math.floor(data.sample / 1024);
                    this.pitchByBlock.set(block, data.hz || null);
                    while (this.pitchByBlock.size > 600) this.pitchByBlock.delete(this.pitchByBlock.keys().next().value);
                    options.onPitch?.({...data, time: data.sample / this.audioContext.sampleRate});
                };
                this.microphone.connect(pitchNode);
                pitchNode.connect(this.audioContext.destination);
            }
            this.microphone.connect(GabberWorkletNode);
            GabberWorkletNode.connect(this.audioContext.destination);
            this.onStatus(options.audio ? "Playing file" : "Listening");
            options.onReady?.(this);

        });

      }).catch(error => {
          this.free();
          this.onStatus("error", error.message);
      });
    }


    midiKeyToHz(midiKey){
        return 440.0 * Math.pow(2,(midiKey-69)/12)
    }

    // Resample each band's own coefficient clock at display-block centers.
    // Low bands have sparse samples; a missing sample is not zero energy.
    collectCoefficients(coefficients) {
        if (!this.lastCoefficient) this.lastCoefficient = [];
        for (const [time, band, mag, hz, index] of coefficients) {
            this.max_t_index = Math.max(this.max_t_index, Math.floor(time / 1024));
            const previous = this.lastCoefficient[index];
            if (previous && time > previous.time) {
                const hop = time - previous.time;
                this.maxCoefficientHop = Math.max(this.maxCoefficientHop || 1024, hop);
                const first = Math.ceil(previous.time / 1024 - 0.5);
                const last = Math.floor(time / 1024 - 0.5);
                for (let block = first; block <= last; block++) {
                    if (!this.magInfo.has(block)) this.magInfo.set(block, new Float32Array(this.frequencies.length));
                    const fraction = ((block + 0.5) * 1024 - previous.time) / hop;
                    this.magInfo.get(block)[index] = previous.mag + (mag - previous.mag) * fraction;
                }
            }
            this.lastCoefficient[index] = {time, mag};
        }
        while (this.magInfo.size > 500) this.magInfo.delete(this.magInfo.keys().next().value);
    }

    // Each texture row is one 1024-sample block, newest first.
    updateHistory() {
        if (!this.frequencies || !this.magInfo) return;
        const delay = Math.max(3, Math.ceil((this.maxCoefficientHop || 1024) / 1024) + 1);
        const newest = this.max_t_index - delay;
        if (this.lastHistoryBlock !== undefined && newest <= this.lastHistoryBlock) return;
        if (!this.magInfo.size && !this.hasAudioClock) return;
        const n = this.frequencies.length;
        if (!this.historyData) this.historyData = new Uint8Array(n * 400);
        const first = this.lastHistoryBlock === undefined ? newest :
            Math.max(this.lastHistoryBlock + 1, newest - 399);
        for (let block = first; block <= newest; block++) {
            this.historyData.copyWithin(n, 0, n * 399);
            this.historyData.fill(0, 0, n);
            const data = this.magInfo.get(block);
            this.max_mag *= 0.93;
            if (data) {
                // Normalize the whole block consistently, independent of bin order.
                for (const mag of data) this.max_mag = Math.max(this.max_mag, mag + 1e-12);
                for (let i = 0; i < n; i++) {
                    const mag = data[i] + 1e-12;
                    this.historyData[i] = Math.floor(mag / this.max_mag * 255);
                }
            }
        }
        this.lastHistoryBlock = newest;
    }

    timeAt(screenX, screenY, depth) {
        if (!this.historyData) return null;
        const n = this.frequencies.length;
        const bin = Math.max(0, Math.min(n-1, (screenY+1)/2*(n-1)));
        const lo = Math.floor(bin), hi = Math.min(n-1,lo+1), weight = bin-lo;
        const magnitude = age => (this.historyData[age*n+lo]*(1-weight)+this.historyData[age*n+hi]*weight)/255;
        const project = (age,mag) => (1-2*age/399)*(1-0.4*depth)+screenY*0.15*depth+(mag-0.5)*0.4*depth;
        let result = null, front = -1;
        for (let age=0;age<399;age++) {
            const a=magnitude(age), b=magnitude(age+1), x=project(age,a), next=project(age+1,b);
            if (screenX < Math.min(x,next) || screenX > Math.max(x,next) || x===next) continue;
            const t=(screenX-x)/(next-x), z=a+(b-a)*t;
            if (z>front) {front=z;result=(age+t)*1024/this.audioContext.sampleRate;}
        }
        return result;
    }

    get historyDuration() {
        return 399 * 1024 / this.audioContext.sampleRate;
    }

    frame(glsl, perspective, view) {
        if (!this.microphone) return;
        this.updateHistory();
        if (!this.historyData) return;
        const n = this.frequencies.length;
        const history = glsl({size:[n,400], format:'r8', data:this.historyData,
            tag:'history', wrap:'edge'});
        const pitchData = new Float32Array(400).fill(-1);
        if (this.pitchByBlock && this.lastHistoryBlock !== undefined) {
            const low = this.frequencies[0], high = this.frequencies[n-1];
            for (let age = 0; age < 400; age++) {
                const hz = this.pitchByBlock.get(this.lastHistoryBlock - age);
                if (hz >= low && hz <= high) pitchData[age] = Math.log(hz/low) / Math.log(high/low);
            }
        }
        const pitches = glsl({size:[1,400],format:'r32f',data:pitchData,filter:'nearest',wrap:'edge',tag:'pitches'});
        glsl({history, pitches, View:view, Mesh:[n-1,399], binCount:n, Clear:1, DepthTest:2, Perspective:0, depth:perspective, duration:this.historyDuration}, `
        varying float z;

        //VERT
        vec4 vertex() {
            vec2 sampleUV = vec2((UV.x * (binCount - 1.0) + 0.5) / binCount, (UV.y * 399.0 + 0.5) / 400.0);
            z = history(sampleUV).r;

            //flip x and y axis to go from left to right
            float x = 1.0 - UV.y * 2.0;
            float y = UV.x * 2.0 - 1.0;

            float z_val = (z - 0.5) * 0.5;
            float alpha = 1.0;

            // Oblique 3D projection keeps frequency rows calibrated while
            // depth moves ridges horizontally. No perspective division cancels it.
            x = x * (1.0 - 0.4 * depth) + y * 0.15 * depth + (z - 0.5) * 0.4 * depth;
            vec4 pos = vec4(x, y, z_val, alpha);

            return pos;
        }

        //FRAG
        void fragment() {
            vec3 mincolor = vec3(1.0, 1.0, 1.0);
            vec3 maxcolor = vec3(0.1, 0.1, 0.1);
            float magnitudeValue = clamp(z, 0.0, 1.0);

            //lineair interpolation between two values
            //https://docs.gl/sl4/mix

            vec3 c = mix(mincolor, maxcolor, magnitudeValue);
            float seconds = UV.y * duration;
            float line = abs(fract(seconds + 0.5) - 0.5);
            if (depth > 0.01 && line < fwidth(seconds) * 0.7)
                c = mix(c, vec3(0.55, 0.64, 0.78), 0.35 * depth);
            float pitch = pitches(vec2(0.5, (UV.y * 399.0 + 0.5) / 400.0)).r;
            if (pitch >= 0.0 && abs(UV.x - pitch) < 2.0 / float(View.w))
                c = mix(vec3(0.94, 0.12, 0.09), vec3(0.10, 0.34, 0.80),
                        smoothstep(0.0, 5.0, seconds));
            out0 = vec4(c, 1.0);
        }`);
        
    }

    free() {
        this.active = false;
        if (this.stream) this.stream.getTracks().forEach(track => track.stop());
        if (this.audioContext && this.audioContext.state !== 'closed') this.audioContext.close();
    }
}
