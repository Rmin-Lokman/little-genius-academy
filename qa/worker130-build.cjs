const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior='lga-v11-play129',release='lga-v11-play130';
let sw=read('sw.js');assert.ok(old.includes(prior)&&sw.includes(prior));
const list=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(list[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const originalBytes=Buffer.byteLength(sw);
const mr=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mr);
const remain=JSON.parse(mr[1]),allKeys=Object.keys(remain),partition={};
let moved=0;
for(const [p,v] of Object.entries(remain).sort((a,b)=>b[1].length-a[1].length)){
 if(moved>=1700000)break;
 // Keep historical direct-cache test fixtures in the core; leave all exact media bytes unchanged.
 if(['pack45-item.webp'].includes(p)||p.startsWith('bekal23/'))continue;
 assert.deepEqual(Buffer.from(v,'base64'),fs.readFileSync(p),p);
 partition[p]=v;moved+=v.length;delete remain[p];
}
assert.ok(moved>=1400000,{moved,keys:allKeys.length});
const chunks=[{}];let bytes=0;
for(const [p,v] of Object.entries(partition)){
 if(bytes>0&&bytes+v.length>900000){chunks.push({});bytes=0}
 chunks.at(-1)[p]=v;bytes+=v.length;
}
const more=[];
let patch='const media81='+JSON.stringify(remain)+',media81memo=new Map();';
for(const [i,part] of chunks.entries()){
 const f='worker-media130-'+(i+1)+'.js',v='lgaMedia130_'+(i+1);
 write(f,'self.'+v+'='+JSON.stringify(part)+';\n');
 more.push('./'+f);
 patch+='\nif(typeof self.importScripts==="function")self.importScripts("./'+f+'");\nif(self.'+v+')Object.assign(media81,self.'+v+');';
}
sw=sw.replace(mr[0],patch);
const assets=[...more,...before];write('assets9.js',old.replace(list[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play130').replace(/\/\/ Kampung Bijak release \d+[^\n]*/,'// Kampung Bijak release 130 — compact exact worker fallback shards for constrained browser storage');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const em=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(em[1]);saved['assets9.js']=read('assets9.js');sw=sw.replace(em[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
const manifest={release,originalBytes,reducedBytes:Buffer.byteLength(sw),movedBase64Bytes:moved,shards:chunks.map((x,i)=>({file:more[i].slice(2),keys:Object.keys(x),bytes:fs.statSync(more[i].slice(2)).size})),beforeKeys:allKeys};
assert.ok(manifest.reducedBytes<5300000,manifest);
write('qa/worker130-moved.json',JSON.stringify(manifest,null,2)+'\n');console.log('Worker130 partition',JSON.stringify(manifest));
