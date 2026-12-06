() => {
    const g = Object.create(Gabber.prototype);
    Object.assign(g, {microphone: {}, frequencies: Array.from({length:73}, (_,i) => 110*2**(i/12)),
        transformedFrequencyArray: new Uint8Array(73), bin_centers: [], new_data:false});
    g.transformedFrequencyArray[24] = 255;
    const results = [];
    for (const [w,h] of [[320,800],[800,800],[1200,400],[640,1600]]) {
        const c = document.createElement('canvas'); c.width=w; c.height=h;
        const draw = SwissGL(c);
        for (let i=0;i<400;i++) g.frame(draw,0);
        for (const p of [0,.3,1]) {
            const gl=c.getContext('webgl2'); gl.clear(gl.DEPTH_BUFFER_BIT); g.frame(draw,p);
            const bytes=new Uint8Array(w*h*4);
            gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
            let min=256, row=-1;
            for(let y=0;y<h;y++) {
                const value=bytes[(y*w+Math.floor(w/2))*4];
                if(value<min) {min=value;row=y;}
            }
            const error=Math.abs(row-(h/3-.5));
            if(error>1 || gl.getError()) throw Error(JSON.stringify({w,h,p,row,error}));
            results.push({w,h,p,error});
        }
        draw.reset();
    }
    return results;
}
