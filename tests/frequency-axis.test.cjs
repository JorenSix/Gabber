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
