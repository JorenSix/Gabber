const assert = require('node:assert/strict');
const axis = require('../html/js/frequency-axis.js');
for (const height of [320, 800, 1600]) {
    const frequencies = [110, 220, 440, 880, 1760];
    for (const hz of frequencies) {
        const y = axis.yAt(hz, height, frequencies);
        assert.ok(Math.abs(axis.hzAt(y, height, frequencies) - hz) < 1e-9);
    }
    assert.equal(axis.hzAt(0, height, frequencies), 1760);
    assert.equal(axis.hzAt(height, height, frequencies), 110);
}
assert.equal(axis.hzAt(10, 100, null), null);
console.log('Frequency axis round trips passed');
assert.equal(axis.format(440,'midi'),'69.00 MIDI');
assert.equal(axis.format(440,'cents'),'6900 MIDI cents');
assert.equal(axis.format(440),'440.00 Hz');
for(const unit of ['hz','midi','cents']) {
    const ticks=axis.ticks([110,1760],400,unit);
    assert.ok(ticks.length>1);
    for(let i=1;i<ticks.length;i++) assert.ok(Math.abs(axis.yAt(ticks[i].hz,400,[110,1760])-axis.yAt(ticks[i-1].hz,400,[110,1760]))>=36);
}
assert.equal(axis.timeTicks(8.5,800)[0].label,'0 s');
