const assert=require('node:assert/strict');
module.exports=async function(t){
 const result=await t.evaluate(async()=>{
  const f='./pack45-item.webp',url=new URL(f,location.href).href,current=await caches.open(OFFLINE_CACHE);
  const saved=await current.match(f);if(!saved)return {error:'test asset absent'};
  const bytes=await saved.arrayBuffer(),expected=bytes.byteLength;
  const oldName='lga-v11-play000-qa48',old=await caches.open(oldName);
  const prior=localStorage.getItem('qa48-preserve');
  localStorage.setItem('qa48-preserve','history-preserved');
  const id='asset37:'+url;
  const db=await new Promise((yes,no)=>{const req=indexedDB.open('lga-media22',1);req.onsuccess=()=>yes(req.result);req.onerror=no;req.onupgradeneeded=()=>req.result.createObjectStore('packs')});
  const op=(kind,value,key=id)=>new Promise((yes,no)=>{const x=db.transaction('packs',kind==='get'?'readonly':'readwrite'),s=x.objectStore('packs'),r=kind==='put'?s.put(value,key):kind==='delete'?s.delete(key):s.get(key);x.oncomplete=()=>yes(r.result);x.onerror=no});
  try{
   // Incorrect old-release content must never be presented as a complete cache.
   await old.put(f,new Response('stale incorrect file'));await current.delete(f);
   const rejected=(await unavailable21()).includes(f);
   const repaired=await probeWorker45(navigator.serviceWorker.controller,{repairOffline48:[f,'./not-an-asset.qa48']},60000);
   const first=await current.match(f);
   const correct=!!first&&((await first.clone().arrayBuffer()).byteLength===expected);
   // Duplicate bytes in CacheStorage and the fallback store must be removed
   // while one valid copy and unrelated application state are preserved.
   await old.put(f,new Response(bytes));await op('put',{version:'lga-v11-play000',bytes});
   
   const compact=await probeWorker45(navigator.serviceWorker.controller,{repairOffline48:[],compact:true},120000);
   const duplicatesGone=!await old.match(f)&&!await op('get');
   const noMissing=!(await unavailable21()).includes(f);
   return {rejected,repair:repaired?.results,correct,duplicatesGone,noMissing,report:offlineReport50,freed:compact?.compacted?.freed||0,expected,
    statePreserved:localStorage.getItem('qa48-preserve')==='history-preserved'};
  }finally{
   await current.put(f,new Response(bytes,{headers:saved.headers}));await caches.delete(oldName);await op('delete');db.close();
   if(prior===null)localStorage.removeItem('qa48-preserve');else localStorage.setItem('qa48-preserve',prior);
  }
 });
 console.log('Offline repair and storage compaction',JSON.stringify(result));
 assert.equal(result.rejected,true);assert.deepEqual(result.repair,[['./pack45-item.webp','saved']]);
 assert.equal(result.correct,true);assert.equal(result.duplicatesGone,true);assert.equal(result.noMissing,true);
 assert.ok(result.freed>=2*result.expected);
 assert.equal(result.report.missingFiles,0);assert.equal(result.report.missingBytes,0);assert.ok(result.report.totalBytes>0&&result.report.totalFiles>0);
 assert.equal(result.statePreserved,true);
}
