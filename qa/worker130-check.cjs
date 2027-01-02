const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('sw.js','utf8'),m=JSON.parse(fs.readFileSync('qa/worker130-moved.json','utf8'));
const all=JSON.parse(s.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m)[1]);let count=0;
assert.ok(Buffer.byteLength(s)<5300000);
for(const [i,x] of m.shards.entries()){
 const ctx={self:{}};vm.runInNewContext(fs.readFileSync(x.file,'utf8'),ctx);
 const name='lgaMedia130_'+(i+1),obj=ctx.self[name];
 assert.deepEqual(Object.keys(obj),x.keys);assert.ok(s.includes('self.importScripts("./'+x.file+'")'));assert.ok(s.includes('Object.assign(media81,self.'+name+')'));
 for(const [p,v] of Object.entries(obj)){assert.ok(!Object.hasOwn(all,p),p);assert.deepEqual(Buffer.from(v,'base64'),fs.readFileSync(p),p);all[p]=v;count++}
}
assert.deepEqual(Object.keys(all).sort(),m.beforeKeys.slice().sort());console.log('Worker130 exact fallback partition PASS',count,'moved images,',m.originalBytes,'->',m.reducedBytes,'script bytes');
