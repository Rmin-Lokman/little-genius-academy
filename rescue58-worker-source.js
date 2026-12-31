
/* Recovery for a version-56 deadlock: a quota failure prevented installation of
   new voices, so the normal all-replacements-ready retirement could not run.
   This path is invoked only by the explicit offline Repair workflow after
   consecutive quota failures. It can remove only recoverable, retired EN
   assets, never current media, BM WASM, profile/history or arbitrary keys. */
let rescue58Busy=false;
async function rescueLegacy58(source,release){
 if(release!==CACHE||!source?.id||!source.url?.startsWith(self.registration.scope))return {reason:'client',removed:0,freed:0};
 if(rescue58Busy)return {reason:'busy',removed:0,freed:0};
 rescue58Busy=true;
 const scope=self.registration.scope;
 const other=async()=> (await self.clients.matchAll({type:'window',includeUncontrolled:true})).some(c=>c.url.startsWith(scope)&&c.id!==source.id);
 const obsolete=p=>retired56Paths.has(p)&&!ASSETS.includes(p)&&p!=='./yati/ort-wasm-simd-threaded.wasm';
 const allowedURL=u=>u.startsWith(scope)&&obsolete('./'+u.slice(scope.length));
 const allowedID=k=>typeof k==='string'&&allowedURL(k.startsWith('asset37:')?k.slice(8):k);
 const budget=32*1024*1024;let freed=0,removed=0;
 try{
  if(await other())return {reason:'other-window',removed,freed};
  const {found,db,keys}=await candidates56();
  const old=found.filter(([,r])=>allowedURL(r.url)),idb=keys.filter(allowedID);
  if(!old.length&&!idb.length)return {reason:'none',removed,freed};
  // Network proof: fetch an exact current-release executable, no HTTP cache.
  // A failed/foreign/modified response leaves the old assets untouched.
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000);
  try{
   const url=new URL('./english56-client.js',scope);url.search='?repair='+encodeURIComponent(CACHE);
   const r=await fetch(url,{cache:'no-store',signal:ctl.signal});
   if(r.status!==200||!await integrity48('./english56-client.js',await r.arrayBuffer(),true))return {reason:'network-proof',removed,freed}
  }catch{return {reason:'network-proof',removed,freed}}finally{clearTimeout(timer)}
  if(await other())return {reason:'other-window',removed,freed};
  for(const [c,key] of old){
   if(freed>=budget)break;
   if(await other())return {reason:'other-window',removed,freed};
   const r=await c.match(key);if(!r?.ok)continue;const n=(await r.arrayBuffer()).byteLength;
   if(await c.delete(key)){removed++;freed+=n}
  }
  for(const key of idb){
   if(!db||freed>=budget)break;
   if(await other())return {reason:'other-window',removed,freed};
   // Byte counts and deletion in the same asset-only transaction; no other
   // IndexedDB database or object store can be reached from this block.
   const n=await new Promise((resolve,reject)=>{
    const tx=db.transaction('packs','readwrite'),st=tx.objectStore('packs'),get=st.get(key);let size=0;
    get.onsuccess=()=>{const v=get.result,b=v?.bytes??v;size=b?.byteLength??0;if(size>0)st.delete(key)};
    tx.oncomplete=()=>resolve(size);tx.onabort=tx.onerror=reject
   });
   if(n>0){freed+=n;removed++}
  }
  return {reason:'reclaimed',removed,freed}
 }catch{return {reason:'storage',removed,freed}}finally{rescue58Busy=false}
}
self.addEventListener('message',event=>{
 if(!event.ports[0]||!event.data?.rescueLegacy58)return;
 event.waitUntil(rescueLegacy58(event.source,event.data.rescueLegacy58).then(r=>event.ports[0].postMessage({release:CACHE,...r})))
});
