// Recover redundant app code already embedded in the active, verified worker.
// Called only by the explicit Retry action; no user profile, score or history storage.
async function pruneEmbedded67(source){
 return compactSerial61(async()=>{
  let freed=0,removed=0;
  if(!await compactClient61(source))return {freed,removed,reason:'other-window'};
  const valid=new Map();
  for(const path of ASSETS){
   const url=new URL(path,self.registration.scope).href;
   const r=builtIn20(url);
   if(!r?.ok||!hashes[path])continue;
   const body=await r.arrayBuffer();
   if(await integrity48(path,body,true))valid.set(url,path)
  }
  for(const name of await caches.keys()){
   if(!/^lga-v(10|11)-/.test(name))continue;
   const cache=await caches.open(name);
   for(const key of await cache.keys()){
    if(!valid.has(key.url))continue;
    if(!await compactClient61(source))return {freed,removed,reason:'other-window'};
    const r=await cache.match(key);if(!r)continue;
    const n=(await r.arrayBuffer()).byteLength;
    if(!await compactClient61(source))return {freed,removed,reason:'other-window'};
    if(await cache.delete(key)){freed+=n;removed++}
   }
   if(name!==CACHE&&!(await cache.keys()).length)await caches.delete(name)
  }
  // mediaOp48 is restricted to the app's own asset-only object store.
  for(const url of valid.keys()){
   if(!await compactClient61(source))return {freed,removed,reason:'other-window'};
   const data=await mediaOp48(url,'get'),body=isPack22(url)?data:data?.bytes;
   if(!body)continue;
   if(!await compactClient61(source))return {freed,removed,reason:'other-window'};
   if(await mediaOp48(url,'delete')){freed+=body.byteLength;removed++}
  }
  return {freed,removed,reason:'verified-embedded'}
 })
}
