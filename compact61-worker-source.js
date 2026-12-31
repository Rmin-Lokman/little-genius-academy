/* Explicit repair path for compacted media. Never touches profile storage,
   generated voice caches, unrelated URLs, or other open versions. The build
   injects the exact allowlist of files whose encoding was changed. */
let compactQueue61=Promise.resolve();
function compactSerial61(fn){const task=compactQueue61.then(fn,fn);compactQueue61=task.catch(()=>{});return task}
async function compactClient61(source){
 const scope=self.registration.scope;
 if(!source?.id||typeof source.url!=='string'||!source.url.startsWith(scope))return false;
 const windows=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(scope));
 return !windows.some(c=>c.id!==source.id)
}
async function staleCopies61(path){
 const key=new URL(path,self.registration.scope).href,found=[];
 for(const name of await caches.keys()){
  if(!/^lga-v(10|11)-/.test(name)||name===CACHE)continue;
  const store=await caches.open(name),r=await store.match(key);
  if(r?.ok&&!await integrity48(path,await r.clone().arrayBuffer(),true))found.push({store,key,response:r})
 }
 const pack=isPack22(key),data=await mediaOp48(key,'get'),body=pack?data:data?.bytes;
 const idb=body&&!await integrity48(path,body,true)?{key,data}:null;
 return {key,found,idb}
}
async function removeStale61(copies){
 const removed={cache:[],idb:null};let freed=0;
 for(const r of copies.found){
  const bytes=(await r.response.clone().arrayBuffer()).byteLength;
  if(await r.store.delete(r.key)){freed+=bytes;removed.cache.push(r)}
 }
 if(copies.idb){
  const r=copies.idb,body=isPack22(r.key)?r.data:r.data?.bytes;
  if(await mediaOp48(r.key,'delete')){freed+=body.byteLength;removed.idb=r;trusted48.delete(r.key+'|pack')}
 }
 return {freed,removed}
}
async function restoreStale61(removed){
 for(const r of removed.cache)try{await r.store.put(r.key,r.response.clone())}catch{}
 if(removed.idb)try{await mediaOp48(removed.idb.key,'put',removed.idb.data)}catch{}
}
async function replaceCompact61(path,response,source){
 if(!compactPaths61.has(path)||!ASSETS.includes(path)||response?.status!==200)return 'full';
 const bytes=await response.clone().arrayBuffer();
 if(!hashes[path]||!await integrity48(path,bytes,true))return 'invalid';
 return compactSerial61(async()=>{
  if(!await compactClient61(source))return 'full';
  // Current correct bytes may already have been saved by another request.
  if((await local48(path))?.ok){
   const old=await staleCopies61(path);
   if(await compactClient61(source))await removeStale61(old);
   return 'local'
  }
  const old=await staleCopies61(path);
  if(!old.found.length&&!old.idb)return 'full';
  if(!await compactClient61(source))return 'full';
  // The current network response is still held and verified. Only recoverable
  // older byte encodings of this exact asset are removed to make room.
  const removed=await removeStale61(old);
  try{
   const result=await storeAsset48(path,response.clone());
   if(result==='saved')return result;
   await restoreStale61(removed.removed);return result
  }catch(e){await restoreStale61(removed.removed);return 'storage'}
 })
}
async function pruneCovered61(source){
 return compactSerial61(async()=>{
  if(!await compactClient61(source))return {freed:0,removed:0};
  let freed=0,removed=0;
  for(const path of compactPaths61){
   if(!ASSETS.includes(path)||!hashes[path])continue;
   const hit=await local48(path);if(!hit?.ok||!await integrity48(path,await hit.arrayBuffer(),true))continue;
   const old=await staleCopies61(path);
   if(!old.found.length&&!old.idb)continue;
   if(!await compactClient61(source))break;
   const result=await removeStale61(old);freed+=result.freed;removed+=result.removed.cache.length+Number(!!result.removed.idb)
  }
  return {freed,removed}
 })
}
