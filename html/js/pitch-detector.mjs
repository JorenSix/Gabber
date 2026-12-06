// YIN cumulative mean normalized difference, with parabolic lag refinement.
// A periodicity estimate for one dominant pitch, not a polyphonic transcriber.
export function detectPitch(samples, sampleRate, minHz = 55, maxHz = 2000) {
    let energy = 0, mean = 0;
    for (const value of samples) { energy += value * value; mean += value; }
    mean /= samples.length;
    if (Math.sqrt(Math.max(0, energy / samples.length - mean * mean)) < 0.003) return null;
    const maxLag = Math.min(Math.floor(sampleRate / minHz), Math.floor(samples.length / 2) - 1);
    const minLag = Math.max(2, Math.floor(sampleRate / maxHz));
    const window = samples.length - maxLag;
    const difference = new Float64Array(maxLag + 1);
    let sum = 0;
    for (let lag = 1; lag <= maxLag; lag++) {
        let value = 0;
        for (let i = 0; i < window; i++) { const delta = samples[i] - samples[i + lag]; value += delta * delta; }
        sum += value;
        difference[lag] = sum > 0 ? value * lag / sum : 1;
    }
    for (let lag = minLag; lag < maxLag; lag++) {
        if (difference[lag] >= 0.12) continue;
        while (lag + 1 < maxLag && difference[lag + 1] < difference[lag]) lag++;
        const left = difference[lag - 1], mid = difference[lag], right = difference[lag + 1];
        const denominator = left - 2 * mid + right;
        const refined = lag + (denominator ? 0.5 * (left - right) / denominator : 0);
        const hz = sampleRate / refined;
        if (hz < minHz || hz > maxHz) return null;
        return {hz, confidence: Math.max(0, Math.min(1, 1 - mid))};
    }
    return null;
}
