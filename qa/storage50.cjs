const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const {bundle23,assets}=vm.runInContext(code+';({bundle23,assets:OFFLINE_ASSETS})',ctx);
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
 const path='./bekal23/'+part+'.bin';assert.ok(assets.includes(path),key);
 assert.ok(offset>=0&&length>0&&offset+length<=sizes[path],key);
 used.add(path)
}
let retired=0;
for(let i=210;i<=228;i++){
 const path='./bekal23/'+i+'.bin';
 assert.ok(!assets.includes(path)&&!used.has(path),path);
 assert.ok(fs.existsSync(path),'recoverable old file '+path);retired+=fs.statSync(path).size
}
assert.equal(retired,6756750);
assert.equal(used.size,assets.filter(x=>x.startsWith('./bekal23/')).length);
console.log('Storage50 PASS',JSON.stringify({assets:assets.length,packageBytes:assets.reduce((n,x)=>n+sizes[x],0),activeVoiceClips:Object.keys(bundle23).length,activeVoiceParts:used.size,retiredBytes:retired}));
