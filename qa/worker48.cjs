const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const scope='https://qa.invalid/little-genius-academy/',url=x=>new URL(typeof x==='string'?x:x.url||String(x),scope).href;
const stores=new Map();let quota=false,networkResponse=null;
class MockCache{
 constructor(){this.entries=new Map()}
 async match(key){return this.entries.get(url(key))?.clone()}
 async put(key,response){if(quota)throw new DOMException('test capacity','QuotaExceededError');this.entries.set(url(key),response.clone())}
 async delete(key){return this.entries.delete(url(key))}
 async keys(){return [...this.entries.keys()].map(url=>({url}))}
}
const caches={async open(n){if(!stores.has(n))stores.set(n,new MockCache());return stores.get(n)},async keys(){return [...stores.keys()]},async delete(n){return stores.delete(n)}};
const self={registration:{scope},location:{origin:'https://qa.invalid'},addEventListener(){},clients:{},importScripts(){}};
const ctx=vm.createContext({self,caches,crypto:webcrypto,Response,Headers,URL,Request,AbortController,DOMException,setTimeout,clearTimeout,fetch:async()=>networkResponse.clone()});
vm.runInContext(fs.readFileSync('sw.js','utf8'),ctx);
const run=x=>vm.runInContext(x,ctx);
(async()=>{
 const f='./pack45-item.webp',prev='lga-v11-play046',current=run('CACHE');
 const original=fs.readFileSync(f),previous=await caches.open(prev),active=await caches.open(current);
 await previous.put(f,new Response('invalid old script or image'));
 assert.equal(await run('local48("./pack45-item.webp")'),undefined);
 networkResponse=new Response('invalid network body');
 assert.equal(await run('repairAsset48("./pack45-item.webp")'),'invalid');
 assert.equal(await active.match(f),undefined);
 networkResponse=new Response(original);
 assert.equal(await run('repairAsset48("./pack45-item.webp")'),'saved');
 assert.deepEqual(Buffer.from(await (await active.match(f)).arrayBuffer()),original);
 await previous.put(f,new Response(original));
 const compact=await run('compact48()');
 assert.equal(compact.duplicates,1);assert.equal(compact.freed,original.length);
 assert.equal(await previous.match(f),undefined);assert.ok(await active.match(f));
 const retired='./bekal23/210.bin',obsolete=new Uint8Array(1234);
 await previous.put(retired,new Response(obsolete));await active.put(retired,new Response(obsolete));
 const unrelated=await caches.open('unrelated-app');await unrelated.put(retired,new Response(obsolete));
 const removal=await run('compactAndRetire50()');
 assert.equal(removal.retiredBytes,2468);assert.equal(removal.retiredCopies,2);
 assert.equal(await previous.match(retired),undefined);assert.equal(await active.match(retired),undefined);
 assert.ok(await unrelated.match(retired));assert.ok(await active.match(f));
 assert.equal(run('ASSETS.every(p=>Number.isInteger(sizes[p])&&sizes[p]>0)'),true);
 await active.delete(f);quota=true;
 assert.equal(await run('repairAsset48("./pack45-item.webp")'),'full');
 assert.equal(await run('local48("./pack45-item.webp")'),undefined);
 assert.equal(await run('repairAsset48("./not-an-app-asset")'),'invalid-path');
 console.log('Worker48 PASS: verified cache and live bytes, safe duplicate compaction, quota and missing-state handling');
})().catch(e=>{console.error(e);process.exitCode=1});
