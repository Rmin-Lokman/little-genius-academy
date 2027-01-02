// Kampung Bijak release 9
importScripts("./assets9.js");
const STOR="jom-fail",kunci=a=>new URL(a+"?h="+OFFLINE_HASH[a],self.registration.scope).href;
const buang=async()=>{for(const n of await caches.keys())if(n.startsWith("jom-v"))await caches.delete(n)};
async function ambil(stor,a){
  const k=kunci(a);if(await stor.match(k))return;
  for(let n=0;;n++)try{
    const r=await fetch(k+(n?"&n="+n:""),{cache:"no-store"});if(!r.ok)throw Error(a+" "+r.status);
    const b=await r.arrayBuffer(),d=[...new Uint8Array(await crypto.subtle.digest("SHA-256",b))].map(x=>x.toString(16).padStart(2,"0")).join("");
    if(a!=="./assets9.js"&&!d.startsWith(OFFLINE_HASH[a]))throw Error("kandungan lama "+a);
    await stor.put(k,new Response(b,{headers:{"Content-Type":r.headers.get("Content-Type")||"application/octet-stream"}}));return
  }catch(e){if(n>2)throw e;await new Promise(r=>setTimeout(r,800*(n+1)))}
}
self.addEventListener("install",event=>{event.waitUntil((async()=>{
  if(!self.registration.active)await buang();
  const stor=await caches.open(STOR);
  for(let i=0;i<OFFLINE_ASSETS.length;i+=8)await Promise.all(OFFLINE_ASSETS.slice(i,i+8).map(a=>ambil(stor,a)));
  await self.skipWaiting();
})())});
self.addEventListener("activate",event=>{event.waitUntil((async()=>{
  await buang();const stor=await caches.open(STOR),guna=new Set(OFFLINE_ASSETS.map(kunci));
  for(const q of await stor.keys())if(!guna.has(q.url))await stor.delete(q);
  await self.clients.claim();
})())});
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
    const store=await caches.open("jom-foto"),hit=await store.match(req.url);if(hit)return hit;
    const res=await fetch(req.url,{mode:"cors",credentials:"omit"});if(res.ok)await store.put(req.url,res.clone()).catch(()=>{});return res;
  })());
  if(req.method!=="GET"||url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cache=await caches.open(STOR),u=url.href.split(/[?#]/)[0],a="./"+u.slice(self.registration.scope.length),cached=u.startsWith(self.registration.scope)&&OFFLINE_HASH[a]?await cache.match(kunci(a)):null;
    if(cached){const range=req.headers.get("range");return range?rangeResponse(cached,range):cached}
    try{return await fetch(req)}catch(err){if(req.mode==="navigate")return await cache.match(kunci("./index.html"))||Response.error();return Response.error()}
  })());
});
