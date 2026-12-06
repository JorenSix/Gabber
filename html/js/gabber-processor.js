
class GabberProcessor extends AudioWorkletProcessor {

	static get parameterDescriptors() {
		return [
		{ name: 'bands_per_octave', defaultValue: 36 },
		{ name: 'sample_rate', defaultValue: 48000 },
		{ name: 'ff_min', defaultValue: 110 },
		{ name: 'ff_max', defaultValue: 8000},
		{ name: 'ff_ref', defaultValue: 440 },
		{ name: 'overlap', defaultValue: 0 }
		];
	}
	
	constructor(options){
		super(options);

		this.gabber = Module();

		this.transform = this.gabber.cwrap("transform", "number", ["number","number"]);
		this.bandcenters = this.gabber.cwrap("bandcenters", "number", ["number","number"]);

		this.initialize = this.gabber.cwrap("initialize", "number", ["number","number","number","number","number","number"]);
		
		this.release = this.gabber.cwrap("release", "number", []);
		//console.log(Module);
		//
		var bands_per_octave = options.parameterData.bands_per_octave;

		var sample_rate = options.parameterData.sample_rate;
		var overlap = options.parameterData.overlap;
		
		var ff_min = options.parameterData.ff_min;
		var ff_max = options.parameterData.ff_max;
		var ff_ref = options.parameterData.ff_ref;

		this.analysisDelay = this.initialize(sample_rate, bands_per_octave, ff_min , ff_ref, ff_max, overlap);
        this.inputSamples = 0

		this.counter = 0;

        const capacity = 4096;
        const ptr = this.gabber._malloc(capacity * 4);
        const count = this.bandcenters(ptr, capacity);
        this.bin_centers = Array.from(new Float32Array(this.gabber.HEAPF32.buffer, ptr, count));
        this.gabber._free(ptr);
        const selected = this.bin_centers.map((hz, index) => ({hz, index}))
            .filter(b => b.hz >= ff_min && b.hz <= Math.min(ff_max, sample_rate / 2));
        if (selected.length < 2) throw new Error('Frequency range requires at least two bins');
        this.ff_max_index = selected[0].index;
        this.ff_min_index = selected[selected.length - 1].index;
        this.frequencies = selected.reverse().map(b => b.hz);
        this.sendBinCenters = false;

		this.inputAudioBytes = 128 * 4 * 1000;
    	this.inputAudioPtr = this.gabber._malloc(this.inputAudioBytes);
	}

	process(inputs,outputs,parameters){
		//mono first channel
		var audioInputBuffer = inputs[0][0];
        if (!audioInputBuffer) return true;

		//send the bin center info on the first buffer.
		if(!this.sendBinCenters){
			this.port.postMessage({'ff_max_index': this.ff_max_index, 
        'ff_min_index': this.ff_min_index,
        'bin_centers' : this.bin_centers, 'frequencies': this.frequencies});
		
			this.sendBinCenters = true;
		}

		// Get data byte size, allocate memory on Emscripten heap, and get pointer
		
		// Copy data to Emscripten heap (directly accessed from this.gabber.HEAPU8)
		var audioHeap = new Uint8Array(this.gabber.HEAPU8.buffer, this.inputAudioPtr, this.inputAudioBytes );
		audioHeap.set(new Uint8Array(audioInputBuffer.buffer));

		var max_bin_index = this.transform(audioHeap.byteOffset,audioInputBuffer.length);
        this.inputSamples += audioInputBuffer.length;

		if(max_bin_index!=0){
			//Retrieve the frequency domain data
			var frequencyData = new Float32Array(this.gabber.HEAPF32.buffer, this.inputAudioPtr, this.inputAudioBytes/4);

			var maxBand = 1;
			var maxValue = 0;

      		var coefficents = []
			for( var i = 0 ; i < max_bin_index ; i+=3){
			  var t  = ~~frequencyData[i+0]; //time in audio samples
			  var fi = ~~frequencyData[i+1]; //Frequency band 
			  var m  =   frequencyData[i+2] // magnitude value

        	  var f = this.bin_centers[fi] //frequency in Hz
			  var fin = this.ff_min_index - fi;

			  if(fin >= 0 && fin < this.frequencies.length)
			  coefficents.push([t,fi,m,f,fin]);
			}
			this.port.postMessage(coefficents);
		}

        if (this.inputSamples % 2048 === 0)
            this.port.postMessage({analysis_sample: this.inputSamples - this.analysisDelay - 1});

		//this.gabber._free(audioHeap.byteOffset);

		return true;
	}
}


registerProcessor('gabber-processor', GabberProcessor);
