import {detectPitch} from './pitch-detector.mjs';
class PitchProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        this.count = 0;
        this.frame = new Float32Array(2048);
        this.stride = Math.max(1, Math.round(sampleRate / 24000));
        this.ring = new Float32Array(this.frame.length * this.stride);
    }
    process(inputs) {
        const channels = inputs[0];
        if (!channels?.length) return true;
        for (let i = 0; i < channels[0].length; i++) {
            let value = 0;
            for (const channel of channels) value += channel[i] / channels.length;
            this.ring[this.count % this.ring.length] = value;
            this.count++;
            if (this.count >= this.ring.length && this.count % 1024 === 0) {
                for (let j = 0; j < this.frame.length; j++) {
                    let sum = 0;
                    for (let k = 0; k < this.stride; k++) sum += this.ring[(this.count + j * this.stride + k) % this.ring.length];
                    this.frame[j] = sum / this.stride;
                }
                const pitch = detectPitch(this.frame, sampleRate / this.stride);
                this.port.postMessage({sample: this.count - this.ring.length / 2, ...pitch});
            }
        }
        return true;
    }
}
registerProcessor('gabber-pitch', PitchProcessor);
