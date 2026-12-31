// EXPERIMENT ONLY: build a lean install from the fully checked-out repository.
// Never erase original source audio files; only the staged offline manifest changes.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const inventory=JSON.parse(fs.readFileSync('qa/voice56-inventory.json')),selected=JSON.parse(fs.readFileSync('qa/retained56-list.json'));
const {gzipSync,gunzipSync}=require('node:zlib');
const cp=process.env.FFLATE_PACKAGE;
assert.ok(cp,'Install pinned fflate before running this staging build');
const meta=JSON.parse(fs.readFileSync(cp+'/package.json','utf8'));
assert.equal(meta.version,'0.8.2');assert.equal(meta.license,'MIT');
fs.copyFileSync(cp+'/esm/browser.js','yati/fflate56.mjs');
fs.copyFileSync(cp+'/LICENSE','yati/fflate56-LICENSE.txt');
const originalOrt=fs.readFileSync('yati/ort-wasm-simd-threaded.wasm'),compressed=gzipSync(originalOrt,{level:9}),ortParts=[];
assert.deepEqual(gunzipSync(compressed),originalOrt);
fs.mkdirSync('yati/ort56',{recursive:true});
for(let n=0;n<compressed.length;n+=380000){
 const name='ort56/'+String(ortParts.length).padStart(2,'0')+'.bin';
 fs.writeFileSync('yati/'+name,compressed.subarray(n,n+380000));ortParts.push('./'+name)
}
const ortHash=crypto.createHash('sha256').update(originalOrt).digest('hex');
const ortModule=`import {gunzipSync} from './fflate56.mjs';
const parts=${JSON.stringify(ortParts)},size=${compressed.length},originalSize=${originalOrt.length},originalSHA=${JSON.stringify(ortHash)};
export async function localOrt56(read,forceFallback=false){
 const data=new Uint8Array(size);let offset=0;
 for(const part of parts){
  const b=new Uint8Array(await read(part));
  const expected=Math.min(380000,size-offset);
  if(b.length!==expected)throw Error('ORT compressed part length');
  data.set(b,offset);offset+=b.length
 }
 if(offset!==size)throw Error('ORT compressed size');
 let raw;
 if(!forceFallback&&typeof DecompressionStream==='function'){
  try{raw=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}catch{}
 }
 if(!raw){const x=gunzipSync(data);raw=x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength)}
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),x=>x.toString(16).padStart(2,'0')).join('');
 if(raw.byteLength!==originalSize||hash!==originalSHA)throw Error('ORT integrity');
 return raw
}
`;
fs.writeFileSync('yati/ort-pack56.mjs',ortModule);
let yati=fs.readFileSync('yati/yati.js','utf8');
const wasmCall="bytes(new URL('./ort-wasm-simd-threaded.wasm',import.meta.url).href)";
assert.ok(yati.includes(wasmCall));
yati="import {localOrt56} from './ort-pack56.mjs';\n"+yati.replace(wasmCall,'localOrt56(bytes)');
fs.writeFileSync('yati/yati.js',yati);
const ortAdd=['./yati/ort-pack56.mjs','./yati/fflate56.mjs','./yati/fflate56-LICENSE.txt',...ortParts.map(p=>'./yati/'+p.slice(2))];
console.log('Compressed BM runtime',originalOrt.length,compressed.length,'saved',originalOrt.length-compressed.length);
assert.ok(compressed.length<originalOrt.length*0.65);

const root='english56/recordings';fs.mkdirSync(root,{recursive:true});
const books=Buffer.concat(Array.from({length:32},(_,i)=>fs.readFileSync(i>=30?'voice18-'+(i-30)+'.bin':i>=25?'voice17-'+(i-25)+'.bin':i>=23?'voice16-'+(i-23)+'.bin':i>=21?'voice15-'+(i-21)+'.bin':i<18?'read'+i+'.bin':'play'+(i-18)+'.bin')));
const core=fs.readFileSync('voice9-en.bin');let part=0,buffers=[],bytes=0;
const index={},parts=[];
function flush(){if(!bytes)return;const f=root+'/'+part+'.bin';fs.writeFileSync(f,Buffer.concat(buffers));parts.push('./'+f);part++;buffers=[];bytes=0}
for(const [text,origin,...a] of selected){
 let buf,offset,n,d;
 if(origin==='bundle23'){buf=fs.readFileSync('bekal23/'+a[0]+'.bin');[,offset,n]=a;d=Math.round(n/4)}
 else{buf=origin==='core'?core:books;[offset,n,d]=a}
 assert.ok(offset>=0&&n>100&&offset+n<=buf.length,text);assert.ok(!index[text],text);
 if(bytes+n>380000)flush();
 const clip=buf.subarray(offset,offset+n);assert.equal(clip.length,n);
 index[text]=[part,bytes,n,d];buffers.push(clip);bytes+=n;
}
flush();fs.writeFileSync('audioRetained56.js','const retained56='+JSON.stringify(index)+';\n');
const get=p=>fs.readFileSync(p==='./'?'index.html':p.slice(2));
const assetFile=fs.readFileSync('assets9.js','utf8'),match=assetFile.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),old=JSON.parse(match[1]);
const retired=new Set(['./voice9-en.bin',...old.filter(x=>/^\.\/(?:read\d+|play\d+|voice1[5-8]-\d+)\.bin$/.test(x)),...Object.values(inventory.bundle23).map(r=>'./bekal23/'+r[0]+'.bin')]);
assert.equal(retired.size,188); // explicitly checked voice-only legacy parts and original core.
retired.add('./yati/ort-wasm-simd-threaded.wasm');
for(const p of retired)assert.ok(old.includes(p),p);
const remaining=old.filter(p=>!retired.has(p));
const vehicle=remaining.filter(p=>/^\.\/bekal23\/\d+\.bin$/.test(p));
assert.equal(vehicle.length,19);assert.ok(remaining.some(x=>x.startsWith('./nature22/')));assert.ok(remaining.includes('./guru18.bin'));
const engine=['packed-worker.js','voice54.mjs','adapter.mjs','worker.mjs','model-info.mjs','FLITE-COPYING.txt','PROVENANCE.txt',...fs.readdirSync('english56/model').map(f=>'model/'+f)].map(x=>'./english56/'+x);
const add=['./english56-client.js','./audioRetained56.js',...engine,...parts,...ortAdd];
const assets=[...add,...remaining];const release='lga-v11-play056';
fs.writeFileSync('assets9.js',assetFile.replace(match[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replace(/lga-v11-play055/g,release));
for(const f of ['index.html','test22.html']){
 let s=fs.readFileSync(f,'utf8');const needle='<script src="./kenderaan55.js"></script>';assert.ok(s.includes(needle));s=s.replace(needle,needle+'<script src="./audioRetained56.js"></script><script src="./english56-client.js"></script>'+(f==='test22.html'?'<script>window.realSay56=say9;</script>':''));fs.writeFileSync(f,s)
}
let sw=fs.readFileSync('sw.js','utf8').replace(/lga-v11-play055/g,release).replace(/play055/g,'play056').replace(/\/\/ Kampung Bijak release 55/,'// Kampung Bijak release 56');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const f of ['assets9.js','index.html','test22.html','english56-client.js','audioRetained56.js','kenderaan55.js','kenderaan55.css','yati/yati.js','yati/ort-pack56.mjs','yati/fflate56.mjs','test22.js'])saved[f]=fs.readFileSync(f,'utf8');
for(const f of engine.filter(p=>p.endsWith('.mjs')||p.endsWith('packed-worker.js')))saved[f.slice(2)]=get(f).toString();
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};for(const p of assets){const b=get(p);sizes[p]=b.length;hashes[p]=crypto.createHash('sha256').update(b).digest('hex')}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
const migration56="\n// Only the explicit retired shipped files may be removed. Do not touch\n// lga-state, profile/history stores, generated voice caches, or other origins.\nconst retired56Paths = new Set(RETIRED_PLACEHOLDER);\nconst critical56Paths = CRITICAL_PLACEHOLDER;\nconst retired56URL = new Set([...retired56Paths].map(p=>new URL(p,self.registration.scope).href));\nconst retired56ID = new Set([...retired56URL].flatMap(u=>[u,'asset37:'+u]));\nasync function candidates56(){\n const found=[];\n for(const name of await caches.keys()){\n  if(!/^lga-v(10|11)-/.test(name)&&name!=='kb-suara')continue;\n  const cache=await caches.open(name);\n  for(const request of await cache.keys()){\n   if(retired56URL.has(request.url)&&(name!=='kb-suara'||request.url.endsWith('/yati/ort-wasm-simd-threaded.wasm')))found.push([cache,request])\n  }\n }\n let db,keys=[];\n try{\n  db=await db48();\n  keys=await new Promise((yes,no)=>{\n   const t=db.transaction('packs','readonly'),r=t.objectStore('packs').getAllKeys();\n   t.oncomplete=()=>yes(r.result.filter(k=>retired56ID.has(k)));t.onerror=t.onabort=no\n  });\n }catch{}\n return {found,db,keys}\n}\nasync function retireReady56(source){\n const scope=self.registration.scope;\n if(!source?.id||!source.url?.startsWith(scope))return {ready:false,reason:'client'};\n const windows=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(scope));\n if(windows.some(c=>c.id!==source.id))return {ready:false,reason:'other-window'};\n const {found,keys}=await candidates56();\n if(!found.length&&!keys.length)return {ready:true,old:0};\n for(let i=0;i<critical56Paths.length;i+=8){\n  const hits=await Promise.all(critical56Paths.slice(i,i+8).map(p=>local48(p)));\n  if(hits.some(r=>!r?.ok))return {ready:false,reason:'replacement-missing',old:found.length+keys.length}\n }\n return {ready:true,old:found.length+keys.length}\n}\nasync function retireOld56(source){\n const check=await retireReady56(source);\n if(!check.ready||!check.old)return {...check,removed:0};\n // Recheck candidates immediately before deleting. All replacement files\n // have passed local availability checks; the document has played/generated\n // both voices. Old application versions in other open windows block cleanup.\n const {found,db,keys}=await candidates56();let removed=0;\n for(const [cache,key] of found)if(await cache.delete(key))removed++;\n if(db&&keys.length){\n  await new Promise((yes,no)=>{\n   const t=db.transaction('packs','readwrite'),s=t.objectStore('packs');\n   for(const key of keys)s.delete(key);\n   t.oncomplete=yes;t.onerror=t.onabort=no\n  });removed+=keys.length\n }\n return {ready:true,old:check.old,removed}\n}\nself.addEventListener('message',event=>{\n if(!event.ports[0]||!['check','retire'].includes(event.data?.retireLegacy56))return;\n const source=event.source;\n event.waitUntil((async()=>{\n  let result;\n  try{result=event.data.retireLegacy56==='check'?await retireReady56(source):await retireOld56(source)}\n  catch(e){result={ready:false,reason:'storage'}}\n  event.ports[0].postMessage({release:CACHE,...result})\n })())\n});\n".replace('RETIRED_PLACEHOLDER',JSON.stringify([...retired])).replace('CRITICAL_PLACEHOLDER',JSON.stringify([...add,'./yati/yati.js','./daily.bin','./guru18.bin',...remaining.filter(p=>p.startsWith('./yati/model22/'))]));
sw+='\n'+migration56;
fs.writeFileSync('sw.js',sw);
const original=old.reduce((n,p)=>n+get(p).length,0),lean=assets.reduce((n,p)=>n+sizes[p],0);
const report={original,lean,saved:original-lean,retired:retired.size,assets:assets.length,retained:Object.keys(index).length,parts:parts.length,vehicle:vehicle.length,ortOriginal:originalOrt.length,ortCompressed:compressed.length};
fs.writeFileSync('lean56-build-report.json',JSON.stringify(report,null,2));console.log(report);assert.ok(lean<79*1024*1024,'package still exceeds budget');
fs.writeFileSync('english56-retired.json',JSON.stringify([...retired],null,2));
