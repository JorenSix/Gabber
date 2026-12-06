// Gaussian KDE over absolute MIDI pitch, weighted by voiced audio duration.
// A 0.1-semitone grid with linear sample deposition preserves fractional notes.
const PitchKDE = {
    add(weights, midi, seconds) {
        const position=midi*10, low=Math.floor(position), fraction=position-low;
        if(low>=0 && low<weights.length)weights[low]+=seconds*(1-fraction);
        if(low+1>=0 && low+1<weights.length)weights[low+1]+=seconds*fraction;
    },
    estimate(weights, bandwidthCents=25, normalization=null) {
        const sigma=bandwidthCents/100, radius=Math.ceil(4*sigma*10);
        const total=normalization ?? weights.reduce((sum,value)=>sum+value,0);
        const density=new Float64Array(weights.length);
        if(total<=0)return density;
        const scale=1/(sigma*Math.sqrt(2*Math.PI)*total);
        for(let source=0;source<weights.length;source++) {
            if(!weights[source])continue;
            for(let target=Math.max(0,source-radius);target<=Math.min(weights.length-1,source+radius);target++) {
                const distance=(target-source)/10/sigma;
                density[target]+=weights[source]*Math.exp(-0.5*distance*distance)*scale;
            }
        }
        return density;
    }
};
if(typeof module!=='undefined')module.exports=PitchKDE;
