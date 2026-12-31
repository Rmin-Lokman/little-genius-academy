// Kampung Bijak release 10.1
importScripts("./assets9.js");
const CACHE=OFFLINE_CACHE, ASSETS=OFFLINE_ASSETS;
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);
    for(let i=0;i<ASSETS.length;i+=20)await cache.addAll(ASSETS.slice(i,i+20).map(path=>typeof self.registration==="undefined"?path:new Request(new URL(path,self.registration.scope),{cache:"reload"})));
    const all=await Promise.all(ASSETS.map(a=>cache.match(a)));if(all.some(x=>!x))throw new Error("Incomplete offline cache");await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith("lga-")&&n!==CACHE).map(n=>caches.delete(n)));await self.clients.claim()})())});
async function rangeResponse(response,range){
  const match=/^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if(!match)return response;
  const body=await response.arrayBuffer(),total=body.byteLength;
  let start=match[1]?Number(match[1]):Math.max(0,total-Number(match[2])),end=match[1]?(match[2]?Math.min(total-1,Number(match[2])):total-1):total-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||start>=total||total===0)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+total}});
  const headers=new Headers(response.headers);headers.delete("content-encoding");headers.set("Content-Range","bytes "+start+"-"+end+"/"+total);headers.set("Content-Length",String(end-start+1));headers.set("Accept-Ranges","bytes");
  return new Response(body.slice(start,end+1),{status:206,statusText:"Partial Content",headers});
}
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method==="GET"&&["upload.wikimedia.org","images.pexels.com"].includes(url.hostname))return event.respondWith((async()=>{
    const store=await caches.open("kb-foto"),hit=await store.match(req.url);if(hit)return hit;
    const res=await fetch(req.url,{mode:"cors",credentials:"omit"});if(res.ok)await store.put(req.url,res.clone()).catch(()=>{});return res;
  })());
  if(req.method!=="GET"||url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE),cached=await cache.match(req,{ignoreSearch:false});
    if(cached){const range=req.headers.get("range");return range?rangeResponse(cached,range):cached}
    try{return await fetch(req)}catch(err){if(req.mode==="navigate")return await cache.match("./index.html")||Response.error();return Response.error()}
  })());
});
