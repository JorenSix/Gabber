import assert from 'node:assert/strict';
import {detectPitch} from '../html/js/pitch-detector.mjs';
for(const sr of [22050,24000]) {
    for(const hz of [65.406,110,220,440,880,1760]) {
        const signal=Float32Array.from({length:2048},(_,i)=>0.4*Math.sin(2*Math.PI*hz*i/sr)+0.15*Math.sin(4*Math.PI*hz*i/sr));
        const pitch=detectPitch(signal,sr);
        assert.ok(pitch,`No pitch ${hz}`);
        const cents=Math.abs(1200*Math.log2(pitch.hz/hz));
        assert.ok(cents<12,`${hz}: error ${cents} cents`);
    }
}
assert.equal(detectPitch(new Float32Array(1024),12000),null);
let seed=123;
const noise=Float32Array.from({length:2048},()=>{seed=(1664525*seed+1013904223)>>>0;return seed/2**32-0.5;});
assert.equal(detectPitch(noise,12000),null);
console.log('Pitch tones, harmonics, silence and noise passed');
