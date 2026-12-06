async () => {
    const rate=48000, seconds=4, buffer=new ArrayBuffer(44+rate*seconds*2), v=new DataView(buffer);
    const str=(offset,s)=>[...s].forEach((c,i)=>v.setUint8(offset+i,c.charCodeAt(0)));
    str(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);
    v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);
    v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,buffer.byteLength-44,true);
    for(let i=0;i<rate*seconds;i++)v.setInt16(44+2*i,Math.round(0.35*32767*Math.sin(2*Math.PI*440*i/rate)),true);
    const dt=new DataTransfer();dt.items.add(new File([buffer],'test-440.wav',{type:'audio/wav'}));
    const input=document.getElementById('audio_file');input.files=dt.files;input.dispatchEvent(new Event('change'));
    document.getElementById('toggle_audio').click();
    await new Promise(resolve=>setTimeout(resolve,3000));
    const hz=Number.parseFloat(document.getElementById('pitch_hz').textContent);
    if(Math.abs(hz-440)>0.5)throw Error('Incorrect file pitch: '+hz);
    if(!pitchPanel.total.some(v=>v>0))throw Error('Empty kde');
    if(glslCtx.gl.getError())throw Error('WebGL error');
    const rect=plotRect(), histY=rect.y+FrequencyAxis.yAt(440,rect.height,frequencies());
    if(!rect.kde || rect.kde.x+rect.kde.width>=rect.x)throw Error('KDE is not on left');
    const result={hz,note:document.getElementById('pitch_note').textContent,kdeLeft:rect.kde,
        shared440HzRow:histY,recentSeconds:pitchPanel.recent.reduce((s,v)=>s+v.seconds,0),glError:0};
    document.getElementById('toggle_audio').click();
    return result;
}
