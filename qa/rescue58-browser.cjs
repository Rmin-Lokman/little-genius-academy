
const assert=require('node:assert/strict');
module.exports=async function(t,ctx){
 const seed=await t.evaluate(async()=>{
  const c=await caches.open('lga-v11-play055-rescue-qa'),old=new URL('./voice9-en.bin',location.href).href,wasm=new URL('./yati/ort-wasm-simd-threaded.wasm',location.href).href,keep=new URL('./unrelated-rescue58.bin',location.href).href;
  await c.put(old,new Response(new Uint8Array(2048)));await c.put(wasm,new Response('safe old BM'));await c.put(keep,new Response('safe unrelated'));
  const db=await new Promise((ok,no)=>{const r=indexedDB.open('lga-media22',1);r.onupgradeneeded=()=>r.result.createObjectStore('packs');r.onsuccess=()=>ok(r.result);r.onerror=no});
  await new Promise((ok,no)=>{const tx=db.transaction('packs','readwrite'),st=tx.objectStore('packs');st.put(new Uint8Array(3072),'asset37:'+old);st.put('safe','rescue58-sentinel');tx.oncomplete=ok;tx.onerror=no});db.close();
  localStorage.setItem('rescue58-profile-sentinel','safe');return {old,wasm,keep}
 });
 const other=await ctx.newPage();await other.goto(t.url());
 try{const r=await t.evaluate(()=>probeWorker45(navigator.serviceWorker.controller,{rescueLegacy58:OFFLINE_CACHE},30000));assert.equal(r.reason,'other-window');assert.equal(r.freed,0)}finally{await other.close()}
 await t.waitForFunction(async()=>{const r=await probeWorker45(navigator.serviceWorker.controller,{retireLegacy56:'check'},30000);return r?.reason!=='other-window'},null,{timeout:20000});
 const result=await t.evaluate(()=>probeWorker45(navigator.serviceWorker.controller,{rescueLegacy58:OFFLINE_CACHE},60000));
 assert.equal(result.reason,'reclaimed');assert.equal(result.removed,2);assert.equal(result.freed,5120);
 const checks=await t.evaluate(async seed=>{
  const c=await caches.open('lga-v11-play055-rescue-qa'),db=await new Promise((ok,no)=>{const r=indexedDB.open('lga-media22',1);r.onsuccess=()=>ok(r.result);r.onerror=no});
  const key=await new Promise((ok,no)=>{const tx=db.transaction('packs'),st=tx.objectStore('packs'),r=st.get('asset37:'+seed.old);r.onsuccess=()=>ok(r.result);r.onerror=no});
  const safe=await new Promise((ok,no)=>{const tx=db.transaction('packs'),r=tx.objectStore('packs').get('rescue58-sentinel');r.onsuccess=()=>ok(r.result);r.onerror=no});
  db.close();return [!(await c.match(seed.old)),!!(await c.match(seed.wasm)),!!(await c.match(seed.keep)),!key,safe==='safe',localStorage.getItem('rescue58-profile-sentinel')==='safe',(await unavailable21()).length]
 },seed);
 assert.deepEqual(checks,[true,true,true,true,true,true,0]);console.log('Rescue58: live network proof, other-window guard, recoverable voice bytes, profile and current offline pack preserved PASS');
};
