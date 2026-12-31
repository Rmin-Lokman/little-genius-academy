const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const {bundle23,angkut23,assets,retained56,CLIPS9,readingMap13}=vm.runInContext(code+';({bundle23,angkut23,assets:OFFLINE_ASSETS,retained56,CLIPS9,readingMap13})',ctx);
const worker=fs.readFileSync('sw.js','utf8'),sizes=JSON.parse(worker.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),workerAssets=JSON.parse(worker.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]);
assert.deepEqual([...assets],workerAssets);
assert.ok(assets.includes('./storage50.js'));
for(const x of assets){
 assert.ok(Number.isInteger(sizes[x])&&sizes[x]>0,x);
 const file=x==='./'?'index.html':x;
 if(fs.existsSync(file))assert.equal(fs.statSync(file).size,sizes[x],x);
}
const used=new Set();
for(const [key,[part,offset,length]] of Object.entries(bundle23)){
 const path='./bekal23/'+part+'.bin';assert.ok(!assets.includes(path),key); // originals preserved in the source repo, now synthesized or retained
 assert.ok(offset>=0&&length>0&&offset+length<=fs.statSync(path).size,key);
 used.add(path)
}
// The same packed-file store contains the 500 vehicle photos as well as voice.
const vehicleParts=new Set();
assert.equal(angkut23.length,500);
for(const [id,name,kind,part,offset,length] of angkut23){
 const path='./bekal23/'+part+'.bin';assert.ok(assets.includes(path),id);
 assert.ok(offset>=0&&length>0&&offset+length<=sizes[path],id);vehicleParts.add(path)
}
assert.equal(vehicleParts.size,19);
assert.ok([...vehicleParts].every(p=>!used.has(p)));
assert.equal(vehicleParts.size,assets.filter(x=>x.startsWith('./bekal23/')).length);
assert.equal(Object.keys(retained56).length,384);
for(const [phrase,[part,offset,length]] of Object.entries(retained56)){
 const path='./english56/recordings/'+part+'.bin';assert.ok(assets.includes(path),phrase);assert.ok(offset>=0&&length>0&&offset+length<=sizes[path],phrase)
}
assert.ok(assets.includes('./english56/packed-worker.js'));
assert.ok(assets.includes('./yati/ort-pack56.mjs'));assert.ok(!assets.includes('./yati/ort-wasm-simd-threaded.wasm'));
console.log('Storage51 PASS',JSON.stringify({assets:assets.length,packageBytes:assets.reduce((n,x)=>n+sizes[x],0),activeVoiceClips:Object.keys(bundle23).length,activeVoiceParts:used.size,vehiclePhotos:angkut23.length,vehicleParts:vehicleParts.size}));
