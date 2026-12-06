class PitchPanel {
    constructor() {
        this.file = document.getElementById('audio_file');
        this.audio = document.getElementById('file_audio');
        this.url = null;
        this.total = new Float64Array(1280);
        this.recent = [];
        this.trail = [];
        this.file.addEventListener('change', () => {
            if (this.url) URL.revokeObjectURL(this.url);
            this.url = this.file.files[0] ? URL.createObjectURL(this.file.files[0]) : null;
            this.audio.src = this.url || '';
            document.getElementById('source_file').checked = true;
        });
    }
    options() {
        const useFile = document.getElementById('source_file').checked;
        if (useFile && !this.url) throw new Error('Choose an audio file first.');
        this.total.fill(0); this.kdeDirty = true; this.recent = []; this.trail = []; this.lastTime = null;
        if (useFile) {
            const fresh = document.createElement('audio');
            fresh.id = 'file_audio'; fresh.controls = true; fresh.src = this.url;
            this.audio.replaceWith(fresh); this.audio = fresh;
        }
        return {pitch:true, audio:useFile ? this.audio : null,
            onPitch: value => this.add(value),
            onReady: session => {
                if (!useFile) return;
                this.audio.addEventListener('play', () => { if (!session.active) return; session.audioContext.resume(); session.onStatus('Playing file'); });
                this.audio.addEventListener('pause', () => { if (!session.active) return; session.audioContext.suspend(); session.onStatus(this.audio.ended ? 'File ended · last detected pitch shown' : 'Paused · last detected pitch shown'); });
                this.audio.play().catch(error => session.onStatus('error', error.message));
            }};
    }
    setRunning(running) {
        this.file.disabled = running;
        for (const input of document.querySelectorAll('input[name=source]')) input.disabled = running;
        if (!running) this.audio.pause();
    }
    add(value) {
        const delta = this.lastTime === null ? 0 : Math.max(0, Math.min(0.1,value.time-this.lastTime));
        this.lastTime = value.time;
        this.current = value.hz ? value : null;
        if (value.hz) {
            const midi = FrequencyAxis.midi(value.hz), note = Math.round(midi);
            if (note >= 0 && note < 128) {
                PitchKDE.add(this.total, midi, delta);
                this.kdeDirty = true;
                this.recent.push({time:value.time,midi,seconds:delta});
                this.trail.unshift({hz:value.hz,note,time:value.time});
                this.trail.length = Math.min(8,this.trail.length);
            }
        }
        const cutoff = value.time - 5;
        this.recent = this.recent.filter(item => item.time > cutoff)
            .map(item => ({...item, seconds:Math.min(item.seconds,item.time-cutoff)}));
        const names = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
        const name = note => names[(note%12+12)%12] + (Math.floor(note/12)-1);
        const hz = document.getElementById('pitch_hz'), noteLabel = document.getElementById('pitch_note');
        if (this.current) {
            const midi = FrequencyAxis.midi(value.hz), rounded = Math.round(midi), cents = (midi-rounded)*100;
            hz.textContent = `${value.hz.toFixed(2)} Hz`;
            noteLabel.textContent = `${name(rounded)} · MIDI ${midi.toFixed(2)} · ${(midi*100).toFixed(0)} MIDI cents`;
            document.getElementById('pitch_detail').textContent = `${cents>=0?'+':''}${cents.toFixed(1)} cents from ${name(rounded)} · ${(value.confidence*100).toFixed(0)}% periodicity`;
        } else {
            hz.textContent = '— Hz';noteLabel.textContent = 'No reliable pitch';
            document.getElementById('pitch_detail').textContent = '55–2000 Hz';
        }
        document.getElementById('recent_pitches').textContent = this.trail.map(item => `${name(item.note)} ${item.hz.toFixed(1)} Hz`).join(' · ') || 'No detections yet';
    }
    drawKDE(ctx, rect, bins, kde) {
        const bandwidth = Number(document.getElementById('kde_bandwidth').value) || 25;
        const totalWeight = this.total.reduce((sum,value)=>sum+value,0);
        if(this.kdeDirty || this.bandwidth !== bandwidth || !this.density) {
            this.density = PitchKDE.estimate(this.total,bandwidth);
            this.bandwidth = bandwidth; this.kdeDirty = false;
        }
        const recentWeights = new Float64Array(1280);
        for (const item of this.recent) PitchKDE.add(recentWeights,item.midi,item.seconds);
        const recent = PitchKDE.estimate(recentWeights,bandwidth,totalWeight);
        const max = Math.max(0.001,...this.density);
        ctx.save();
        ctx.beginPath();ctx.rect(kde.x,rect.y,kde.width,rect.height);ctx.clip();
        const curve = (values,color,lineWidth) => {
            ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.beginPath();
            for (let row=0;row<Math.ceil(rect.height);row++) {
                const hz=FrequencyAxis.hzAt(row,rect.height,bins);
                const position=FrequencyAxis.midi(hz)*10;
                const lo=Math.floor(position), weight=position-lo;
                const density=(values[lo]||0)*(1-weight)+(values[lo+1]||0)*weight;
                const x=kde.x+Math.min(kde.width-2,density/max*(kde.width-2));
                if(row===0)ctx.moveTo(x,rect.y+row);else ctx.lineTo(x,rect.y+row);
            }
            ctx.stroke();
        };
        curve(this.density,'#8fa6ad',1.5);
        curve(recent,'#147d79',2);
        if(this.current) {
            const y=rect.y+FrequencyAxis.yAt(this.current.hz,rect.height,bins);
            ctx.strokeStyle='#147d79';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(kde.x,y);ctx.lineTo(kde.x+kde.width,y);ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle='#52666b';ctx.textAlign='left';ctx.font='10px system-ui';
        ctx.fillText('Density',kde.x,rect.y+rect.height+17);
        ctx.fillStyle='#147d79';ctx.fillText('Recent 5 s',kde.x,rect.y+rect.height+31);
    }
}
