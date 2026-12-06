() => {
    const g=Object.create(Gabber.prototype);
    Object.assign(g,{microphone:{},frequencies:Array.from({length:73},(_,i)=>110*2**(i/12)),
        historyData:new Uint8Array(73*400),audioContext:{sampleRate:48000},lastHistoryBlock:1000,pitchByBlock:new Map()});
    for(let age=0;age<400;age++) {
        g.historyData[age*73+24]=Math.round(128+100*Math.sin(age*.1));
        g.pitchByBlock.set(1000-age,440);
    }
    const c=document.createElement('canvas');c.width=800;c.height=400;const draw=SwissGL(c),images=[];
    for(const depth of [0,1]) {
        g.frame(draw,depth);const pixels=new Uint8Array(800*400*4);
        draw.gl.readPixels(0,0,800,400,draw.gl.RGBA,draw.gl.UNSIGNED_BYTE,pixels);images.push(pixels);
    }
    let changed=0;
    for(let i=0;i<images[0].length;i+=4) {
        if(images[0][i]!==images[1][i])changed++;
    }
    function traceColor(seconds) {
        const x = Math.floor((1-seconds/g.historyDuration)*c.width);
        const offset = (Math.floor(c.height/3)*c.width+x)*4;
        return Array.from(images[0].slice(offset,offset+3));
    }
    const [fresh,mid,cool,old] = [0.05,2.5,5,7].map(traceColor);
    if (!(fresh[0]>220 && fresh[2]<40 && mid[0]<fresh[0] && mid[2]>fresh[2] &&
          cool[0]<40 && cool[2]>190 && old.join()===cool.join()))
        throw Error('Pitch trace cooling failed: '+JSON.stringify([fresh,mid,cool,old]));
    if(changed<1000 || draw.gl.getError())throw Error('Depth rendering failed');
    draw.reset();return {changedPixels:changed,fresh,mid,cool,old};
}
