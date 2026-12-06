// Both rendering and labels use the first/last actual bin centers.
const FrequencyAxis = {
    midi(hz) { return 69 + 12 * Math.log2(hz / 440); },
    hz(midi) { return 440 * 2 ** ((midi - 69) / 12); },
    format(hz, unit = 'hz') {
        if (unit === 'midi') return `${this.midi(hz).toFixed(2)} MIDI`;
        if (unit === 'cents') return `${(100 * this.midi(hz)).toFixed(0)} MIDI cents`;
        return `${hz.toFixed(2)} Hz`;
    },
    ticks(frequencies, height, unit) {
        const low = frequencies[0], high = frequencies[frequencies.length - 1];
        const result = [];
        if (unit === 'hz') {
            for (let power = Math.floor(Math.log10(low)); power <= Math.ceil(Math.log10(high)); power++)
                for (const factor of [1, 2, 5]) {
                    const hz = factor * 10 ** power;
                    if (hz >= low && hz <= high) result.push({hz, label: String(hz)});
                }
        } else {
            const span = this.midi(high) - this.midi(low);
            const step = [1, 2, 3, 6, 12, 24, 48, 96].find(s => height * s / span >= 40) || 96;
            for (let note = Math.ceil(this.midi(low) / step) * step; note <= this.midi(high); note += step)
                result.push({hz: this.hz(note), label: String(unit === 'cents' ? note * 100 : note)});
        }
        let last = -Infinity;
        return result.filter(tick => {
            const y = height - this.yAt(tick.hz, height, frequencies);
            if (y - last < 36) return false;
            last = y; return true;
        });
    },
    timeTicks(duration, width) {
        const target = duration / Math.max(1, Math.floor(width / 90));
        const power = 10 ** Math.floor(Math.log10(target));
        const step = [1, 2, 5, 10].map(n => n * power).find(n => n >= target);
        const ticks = [];
        for (let age = 0; age <= duration; age += step)
            ticks.push({age, label: age === 0 ? '0 s' : `−${Number(age.toFixed(3))} s`});
        return ticks;
    },
    hzAt(y, height, frequencies) {
        if (!frequencies || frequencies.length < 2 || height <= 0) return null;
        const t = Math.max(0, Math.min(1, 1 - y / height));
        const low = frequencies[0], high = frequencies[frequencies.length - 1];
        return low * Math.pow(high / low, t);
    },
    yAt(hz, height, frequencies) {
        return height * (1 - Math.log(hz / frequencies[0]) /
            Math.log(frequencies[frequencies.length - 1] / frequencies[0]));
    }
};
if (typeof module !== 'undefined') module.exports = FrequencyAxis;
