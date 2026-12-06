const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const Gabber=vm.runInNewContext(fs.readFileSync('html/js/gabber.js','utf8')+';Gabber');
const g=Object.create(Gabber.prototype);
Object.assign(g,{frequencies:[110,220,440],magInfo:new Map([[10,[1,0,0]]]),max_t_index:13,max_mag:1,audioContext:{sampleRate:48000}});
g.updateHistory();assert.equal(g.lastHistoryBlock,10);const first=Array.from(g.historyData);
g.updateHistory();assert.deepEqual(Array.from(g.historyData),first,'RAF must not advance history');
g.magInfo.set(12,[0,0,1]);g.max_t_index=15;g.updateHistory();
assert.equal(g.historyData[0],0);assert.ok(g.historyData[2]>0);assert.equal(g.historyData[3],0,'missing block is blank');assert.ok(g.historyData[6]>0);
assert.ok(Math.abs(g.historyDuration-399*1024/48000)<1e-10);
assert.ok(Math.abs(g.timeAt(0,0,0)-g.historyDuration/2)<1e-8);
console.log('Audio-timed history, gaps and time picking passed');

g.hasAudioClock=true;g.magInfo.clear();g.max_t_index=20;g.updateHistory();assert.equal(g.lastHistoryBlock,17,'silence must advance the audio timeline');
const sparse=Object.create(Gabber.prototype);
Object.assign(sparse,{frequencies:[66,440],magInfo:new Map(),max_t_index:-100000,max_mag:1});
sparse.collectCoefficients([[0,0,1,66,0],[8192,0,1,66,0]]);
for(let block=0;block<8;block++)assert.equal(sparse.magInfo.get(block)[0],1,'No white gaps between sparse low-band measurements');
sparse.collectCoefficients([[16384,0,0,66,0],[24576,0,0,66,0]]);
assert.equal(sparse.magInfo.get(20)[0],0,'True silent coefficients must remain zero');
