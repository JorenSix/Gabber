const assert=require('node:assert/strict'),kde=require('../html/js/pitch-kde.js');
const weights=new Float64Array(1280);kde.add(weights,69,2);
for(const bandwidth of [5,25,100]) {
 const density=kde.estimate(weights,bandwidth);
 const area=density.reduce((sum,value)=>sum+value,0)*0.1;
 assert.ok(Math.abs(area-1)<0.02,'KDE must integrate to one');
 assert.ok(density[690]>density[680]);
 assert.ok(Math.abs(density[689]-density[691])<1e-10,'Gaussian symmetry');
}
const density=kde.estimate(weights,25);
assert.ok(Math.abs(density[690]-1/(.25*Math.sqrt(2*Math.PI)))<1e-9);
const recent=new Float64Array(1280);kde.add(recent,69,.5);
assert.ok(Math.abs(kde.estimate(recent,25,2)[690]/density[690]-.25)<1e-9);
console.log('Gaussian KDE normalization, bandwidth, symmetry and recency passed');
