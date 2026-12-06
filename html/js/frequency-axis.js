// Both rendering and labels use the first/last actual bin centers.
const FrequencyAxis = {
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
