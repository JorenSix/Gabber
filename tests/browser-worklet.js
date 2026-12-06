async () => {
    const results=[];
    for (const sampleRate of [44100,48000]) {
        const ctx=new OfflineAudioContext(1,sampleRate*3,sampleRate);
        await ctx.audioWorklet.addModule('js/gabber-bridge-processor.js');
        const node=new AudioWorkletNode(ctx,'gabber-processor',{parameterData:{
            bands_per_octave:36,sample_rate:sampleRate,ff_min:110,ff_max:8000,ff_ref:440,overlap:0}});
        let metadata=null, bad=0, error=null, sums=[], counts=[];
        node.onprocessorerror=()=>{error='Audio processor failed';};
        node.port.onmessage=e=>{
            if(!Array.isArray(e.data)){if(e.data.bin_centers)metadata=e.data;return;}
            for(const [t,b,m,hz,i] of e.data){
                if(!metadata || i<0 || i>=metadata.frequencies.length)bad++;
                if(t>sampleRate/2 && t<sampleRate*1.5){
                    sums[i]=(sums[i]||0)+m; counts[i]=(counts[i]||0)+1;
                }
            }
        };
        const osc=ctx.createOscillator();osc.frequency.value=440;
        osc.connect(node);node.connect(ctx.destination);osc.start();
        await ctx.startRendering();await new Promise(r=>setTimeout(r,200));
        if(error || !metadata || !sums.length || bad) throw Error(JSON.stringify({error,metadata:!!metadata,bad}));
        const peak=sums.map((s,i)=>s/counts[i]).reduce((best,v,i,a)=>v>(a[best]||0)?i:best,0);
        const peakHz=metadata.frequencies[peak];
        if(Math.abs(Math.log2(peakHz/440))>1/36+1e-6)throw Error('Incorrect tone frequency: '+peakHz);
        results.push({sampleRate,bins:metadata.frequencies.length,peakHz,bad});
        node.port.close();
    }
    return results;
}
