
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('rescue58-worker-source.js','utf8'),scope='https://example.test/lga/',CACHE='lga-v11-play058';
const oldA=scope+'voice9-en.bin',oldB=scope+'bekal23/101.bin',wasm=scope+'yati/ort-wasm-simd-threaded.wasm',current=scope+'bekal23/210.bin',unrelated=scope+'other.bin';
async function run({network=true,other=false,release=CACHE,sourceId='p',wrong=false}={}){
 const cache=new Map([[oldA,15],[wasm,30],[current,11],[unrelated,9]]),ids=new Map([[oldB,new Uint8Array(12)],['asset37:'+oldA,{bytes:new Uint8Array(6)}],['asset37:'+wasm,new Uint8Array(7)],[current,new Uint8Array(8)],['parent-profile','preserve']]);
 const old={keys:async()=>[...cache.keys()].map(url=>({url})),match:async req=>cache.has(req.url)?{ok:true,arrayBuffer:async()=>new ArrayBuffer(cache.get(req.url))}:null,delete:async req=>cache.delete(req.url)};
 const db={transaction(){const tx={objectStore(){return {get(k){const r={result:ids.get(k)};queueMicrotask(()=>{r.onsuccess();tx.oncomplete()});return r},delete(k){ids.delete(k)}}}};return tx}};
 const ctx=vm.createContext({CACHE,ASSETS:['./bekal23/210.bin'],retired56Paths:new Set(['./voice9-en.bin','./bekal23/101.bin','./yati/ort-wasm-simd-threaded.wasm']),
 candidates56:async()=>({found:[...cache.keys()].map(url=>[old,{url}]),db,keys:[...ids.keys()]}),
 integrity48:async()=>!wrong,fetch:async()=>{if(!network)throw Error('offline');return {status:200,arrayBuffer:async()=>new ArrayBuffer(4)}},
 URL,AbortController,setTimeout,clearTimeout,self:{registration:{scope},clients:{matchAll:async()=>other?[{id:'q',url:scope+'index.html'}]:[]},addEventListener(){} }});
 const result=await vm.runInContext(src+'\nrescueLegacy58({id:'+JSON.stringify(sourceId)+',url:'+JSON.stringify(scope+'index.html')+'},'+JSON.stringify(release)+')',ctx);
 assert.ok(cache.has(wasm)&&cache.has(current)&&cache.has(unrelated));assert.equal(ids.get('parent-profile'),'preserve');assert.ok(ids.has(current)&&ids.has('asset37:'+wasm));
 if(network&&!other&&!wrong&&release===CACHE&&sourceId){assert.deepEqual([result.freed,result.removed,result.reason],[33,3,'reclaimed']);assert.ok(!cache.has(oldA)&&!ids.has(oldB)&&!ids.has('asset37:'+oldA))}
 else{assert.equal(result.removed,0);assert.ok(cache.has(oldA)&&ids.has(oldB))}
 return result.reason
}
(async()=>{const results=await Promise.all([run(),run({network:false}),run({other:true}),run({release:'wrong'}),run({wrong:true}),run({sourceId:''})]);assert.deepEqual(results,['reclaimed','network-proof','other-window','client','network-proof','client']);console.log('Local storage rescue isolation test',results)})().catch(e=>{console.error(e);process.exitCode=1})
