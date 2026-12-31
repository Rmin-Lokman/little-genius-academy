// Kampung Bijak release 20
const OFFLINE_CACHE="lga-v11-play020";
const OFFLINE_ASSETS=["./bank20.js", "./single20.js", "./single20.css","./sesi19.js", "./sesi19.css","./garden18.js", "./style18.css", "./worlds18.webp", "./kampung18.webp", "./guru18.bin", "./voice18-0.bin", "./voice18-1.bin","./club17.js", "./style17.css", "./friends17.webp", "./items17.webp", "./voice17-0.bin", "./voice17-1.bin", "./voice17-2.bin", "./voice17-3.bin", "./voice17-4.bin","./mission16.js", "./style16.css", "./ms16.webp", "./voice16-0.bin", "./voice16-1.bin","./words15.js", "./variety15.js", "./style15.css", "./voice15-0.bin", "./voice15-1.bin", "./word0v15.webp", "./word1v15.webp", "./word2v15.webp", "./word3v15.webp","./game14.js", "./game14.css", "./items14.webp", "./scenes14.webp", "./people14.webp", "./play0.bin", "./play1.bin", "./play2.bin","./reader13.js", "./reader13.css", "./shelf0.webp", "./shelf1.webp", "./read0.bin", "./read1.bin", "./read2.bin", "./read3.bin", "./read4.bin", "./read5.bin", "./read6.bin", "./read7.bin", "./read8.bin", "./read9.bin", "./read10.bin", "./read11.bin", "./read12.bin", "./read13.bin", "./read14.bin", "./read15.bin", "./read16.bin", "./read17.bin","./stall12.webp","./market12.js","./market12.css","./friends11.webp","./sound11.js","./yati/ort-wasm-simd-threaded.wasm","./daily.js","./daily.css","./daily.webp","./daily.bin","./market.webp","./","./index.html","./art0.webp","./art1.webp","./art2.webp","./art3.webp","./art4.webp","./art5.webp","./art6.webp","./art7.webp","./praise4.mp3","./praise5.mp3","./praise6.mp3","./praise7.mp3","./garden.webp","./play8.css","./app8.js","./data8.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./world-art.webp","./audio/abc-0.mp3","./audio/abc-1.mp3","./audio/abc-10.mp3","./audio/abc-11.mp3","./audio/abc-12.mp3","./audio/abc-13.mp3","./audio/abc-14.mp3","./audio/abc-15.mp3","./audio/abc-16.mp3","./audio/abc-17.mp3","./audio/abc-18.mp3","./audio/abc-19.mp3","./audio/abc-2.mp3","./audio/abc-20.mp3","./audio/abc-21.mp3","./audio/abc-22.mp3","./audio/abc-23.mp3","./audio/abc-24.mp3","./audio/abc-25.mp3","./audio/abc-3.mp3","./audio/abc-4.mp3","./audio/abc-5.mp3","./audio/abc-6.mp3","./audio/abc-7.mp3","./audio/abc-8.mp3","./audio/abc-9.mp3","./audio/animals-0.mp3","./audio/animals-1.mp3","./audio/animals-10.mp3","./audio/animals-11.mp3","./audio/animals-12.mp3","./audio/animals-13.mp3","./audio/animals-2.mp3","./audio/animals-3.mp3","./audio/animals-4.mp3","./audio/animals-5.mp3","./audio/animals-6.mp3","./audio/animals-7.mp3","./audio/animals-8.mp3","./audio/animals-9.mp3","./audio/colors-0.mp3","./audio/colors-1.mp3","./audio/colors-10.mp3","./audio/colors-11.mp3","./audio/colors-12.mp3","./audio/colors-2.mp3","./audio/colors-3.mp3","./audio/colors-4.mp3","./audio/colors-5.mp3","./audio/colors-6.mp3","./audio/colors-7.mp3","./audio/colors-8.mp3","./audio/colors-9.mp3","./audio/doa-0.mp3","./audio/doa-1.mp3","./audio/doa-2.mp3","./audio/doa-3.mp3","./audio/doa-4.mp3","./audio/jawi-0.mp3","./audio/jawi-1.mp3","./audio/jawi-10.mp3","./audio/jawi-11.mp3","./audio/jawi-12.mp3","./audio/jawi-13.mp3","./audio/jawi-14.mp3","./audio/jawi-15.mp3","./audio/jawi-2.mp3","./audio/jawi-3.mp3","./audio/jawi-4.mp3","./audio/jawi-5.mp3","./audio/jawi-6.mp3","./audio/jawi-7.mp3","./audio/jawi-8.mp3","./audio/jawi-9.mp3","./audio/numbers-0.mp3","./audio/numbers-1.mp3","./audio/numbers-10.mp3","./audio/numbers-11.mp3","./audio/numbers-12.mp3","./audio/numbers-13.mp3","./audio/numbers-14.mp3","./audio/numbers-15.mp3","./audio/numbers-16.mp3","./audio/numbers-17.mp3","./audio/numbers-18.mp3","./audio/numbers-19.mp3","./audio/numbers-2.mp3","./audio/numbers-3.mp3","./audio/numbers-4.mp3","./audio/numbers-5.mp3","./audio/numbers-6.mp3","./audio/numbers-7.mp3","./audio/numbers-8.mp3","./audio/numbers-9.mp3","./audio/story-0-0.mp3","./audio/story-0-1.mp3","./audio/story-0-2.mp3","./audio/story-0-3.mp3","./audio/story-1-0.mp3","./audio/story-1-1.mp3","./audio/story-1-2.mp3","./audio/story-1-3.mp3","./audio/story-2-0.mp3","./audio/story-2-1.mp3","./audio/story-2-2.mp3","./audio/story-2-3.mp3","./audio/syllables-0.mp3","./audio/syllables-1.mp3","./audio/syllables-10.mp3","./audio/syllables-2.mp3","./audio/syllables-3.mp3","./audio/syllables-4.mp3","./audio/syllables-5.mp3","./audio/syllables-6.mp3","./audio/syllables-7.mp3","./audio/syllables-8.mp3","./audio/syllables-9.mp3","./foto9.js","./kredit.html","./yati/yati.js","./yati/kerja.js","./yati/ort-wasm-simd-threaded.mjs","./yati/index.js","./yati/ms_g2p.js","./yati/ms_norm.js","./yati/data.js","./yati/ort.wasm.bundle.min.mjs","./bunyi/anjing.mp3","./bunyi/ayam_betina.mp3","./bunyi/ayam_jantan.mp3","./bunyi/biri.mp3","./bunyi/burung.mp3","./bunyi/cengkerik.mp3","./bunyi/kucing.mp3","./bunyi/lembu.mp3","./adventure9.js","./assets9.js","./data9.js","./clips9.js","./kid9.js","./kid9.css","./music9.mp3","./voice9-en.bin","./bg9-abc.svg","./bg9-angkasa.svg","./bg9-badan.svg","./bg9-bentuk.svg","./bg9-cerita.svg","./bg9-duit.svg","./bg9-fauna.svg","./bg9-home.svg","./bg9-jawi.svg","./bg9-kerja.svg","./bg9-lagi.svg","./bg9-makan.svg","./bg9-num.svg","./bg9-puzzle.svg","./bg9-ride.svg","./bg9-sos.svg","./bg9-suku.svg","./bg9-warna.svg","./bg9-warnai.svg","./p0.webp","./p1.webp","./p2.webp","./p3.webp","./p4.webp","./p5.webp","./p6.webp","./p8.webp","./p9.webp","./p10.webp","./p11.webp","./p12.webp","./p13.webp","./p14.webp","./p15.webp"];

const CACHE=OFFLINE_CACHE, ASSETS=OFFLINE_ASSETS;
async function progress(value){for(let c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(c.url.endsWith('/validate11.html')||c.url.endsWith('/verify11.html')||c.url.endsWith('/test20.html'))c.postMessage({install11:value})}
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{await progress('start');
    const cache=await caches.open(CACHE);
    try{
    for(let k of ['lga-v11-family3','lga-v10-daily2','lga-v11-audio1','lga-v11-family2']){
     if(!(await caches.keys()).includes(k))continue;
     let c=await caches.open(k);
     if((await c.keys()).length<(k==='lga-v11-family3'?207:204))await caches.delete(k)
    }
    await progress('ready');
    const names=(await caches.keys()).filter(n=>/^lga-v(10|11)-/.test(n)&&n!==CACHE);
    const previous=await Promise.all(names.map(n=>caches.open(n)));
    const sizes={'./app8.js': 30908, './daily.css': 9942, './sound11.js': 6294, './yati/yati.js': 2887, './': 2019, './index.html': 2019, './kid9.js': 108267, './assets9.js': 5392, './daily.js': 8783, './daily.bin': 342300, './market12.css': 5041, './market12.js': 5821, './reader13.js': 79516, './reader13.css': 2914, './shelf0.webp': 280652, './shelf1.webp': 279792, './read0.bin': 285000, './read1.bin': 285000, './read2.bin': 285000, './read3.bin': 285000, './read4.bin': 285000, './read5.bin': 285000, './read6.bin': 285000, './read7.bin': 285000, './read8.bin': 285000, './read9.bin': 285000, './read10.bin': 285000, './read11.bin': 285000, './read12.bin': 285000, './read13.bin': 285000, './read14.bin': 285000, './read15.bin': 285000, './read16.bin': 285000, './read17.bin': 2446, './game14.js': 18025, './game14.css': 4650, './items14.webp': 90432, './scenes14.webp': 261164, './people14.webp': 131676, './play0.bin': 285000, './play1.bin': 285000, './play2.bin': 204581, './words15.js': 1504, './variety15.js': 9162, './style15.css': 2407, './voice15-0.bin': 249569, './voice15-1.bin': 51613, './word0v15.webp': 96158, './word1v15.webp': 87294, './word2v15.webp': 155204, './word3v15.webp': 102712, './mission16.js': 17818, './style16.css': 4548, './ms16.webp': 273096, './voice16-0.bin': 285000, './voice16-1.bin': 138290, './club17.js': 90944, './style17.css': 8643, './friends17.webp': 185294, './items17.webp': 99992, './voice17-0.bin': 235000, './voice17-1.bin': 235000, './voice17-2.bin': 235000, './voice17-3.bin': 235000, './voice17-4.bin': 68531, './garden18.js': 23384, './style18.css': 23127, './worlds18.webp': 143048, './kampung18.webp': 93084, './guru18.bin': 198308, './voice18-0.bin': 235000, './voice18-1.bin': 36898, './sesi19.js': 13309, './sesi19.css': 5122, './bank20.js': 16242, './single20.js': 11718, './single20.css': 2186};
    const hashes={"./app8.js": "605667d2846970e0b8d75929c2860ff5848e463a28d99fc653566e22fd23abde", "./daily.css": "0f5e8346397480b501253def045156760fbd86c9ed5810b7bb2ba387de33f72a", "./sound11.js": "c8475d93bf4c1ad5b529f3d2e3ac68fe199819e54dd8b0b5256e70a9017c0496", "./yati/yati.js": "23772d18d427f3d72ed92b06067127daf507b70f6870dd8623ad1a19c7e2c25f", "./": "db61ffbaea5368b1fcc432ac61d7777efb0dc5cbd548d3d48c8f56d9408d9886", "./index.html": "db61ffbaea5368b1fcc432ac61d7777efb0dc5cbd548d3d48c8f56d9408d9886", "./kid9.js": "98bc43c6bbdcb0ec9cbca1eccba2ac34794e709b8fbcfd1a84a266c0f55090e5", "./assets9.js": "1909f7c4b6b9ca3ab64cdd3573304d34b2637f4cd26b371735669a79b5d42d61", "./daily.js": "a01b49be5dc8293d96bfa97188fc3a7a359e1c03deed586b9212ee990627731c", "./market12.css": "18390842245dbac67626d7425be8606de43492a903194d0c3fdd532f86a7acd4", "./market12.js": "a88998f8f96c28b3b97da5641d419b75b22994386d55e60bf8c89fcaa1bbf5b1", "./reader13.js": "a46510a25245bc7558d3b477c157c104b143173f32ccf899a8b748c857a9efa1", "./reader13.css": "c0b323a976c9936cf069921a99b9f761e35bc58e22865a5a436d254126ce1333", "./game14.js": "ad4a2bfbdb787c65dd43f094865728c4e44ebebb4c1db5185ece736d0ec4a3a0", "./game14.css": "f5302a9fcd4f25d4666ff7359d43aa71408e78b8c2eb510dbe347bbd9b5d7a33", "./words15.js": "25acad35ec8ce510a5062bcf4ca269236528b42c86a02dc945d4f4510a18412e", "./variety15.js": "c62386c0811686945b07c16bd878ce902ffee3212743f7b57980156182553cab", "./style15.css": "1d9c75aba9f4788bed6f474f1480e688892637b1e0a55f0d3db39ab4a27ce322", "./mission16.js": "851db7272831798c1a7876f283cb5ac564e5cc0ed786ee6e1760e71bbb31dc6c", "./style16.css": "069a940f7ac8fa07a4c4b27176a0249b3808d674fc061496c82b97ce5e2958f4", "./club17.js": "cc8db594bd6824b42a789ed5ede84e6c4f2a12442f30f842d233610b4b82886f", "./style17.css": "b7b04fe3d6f278108ea3e593527da730d5eef230c9125c58a510278666749eee", "./garden18.js": "2ba9db7939f7914a739772fa42933eb9ef115b2908118deee16e2c5f6ad8e6fa", "./style18.css": "2a2c262df63a937d491b68e4bcc34529b10e68c6982774d37753d5957497c266", "./sesi19.js": "9fb460d3759363be74e0904a55c9fa443af7f953ac4e23616eba7eb5cd7d9c66", "./sesi19.css": "94c9f352a63c19e2c62eaffc217af502a797810fe340b44bec75cb6a270ffe26", "./bank20.js": "5a219eccc74f92ebe752327b1e53341875b9fdc7f363d77968e9b47f5cba65c8", "./single20.js": "e8a9332f143d0980ab9fb4c86f0e34a6167d256b9d18bc7cfd868bf86b316975", "./single20.css": "8a5f501e67adae6debb2cec715720e6f45f92865fc4e3f359ae0cf062a689aed"};
    // Verify before reusing scripts from earlier local releases. Only the first cache hit
    // may be reused, as that is also the one the offline fetch handler will serve.
    async function reusable(path,key){
     if(!hashes[path]||typeof crypto==='undefined'||!crypto.subtle)return false;
     for(const old of previous){
      const hit=await old.match(key);
      if(!hit)continue;
      if(hit.status!==200)return false;
      const bytes=await hit.arrayBuffer();
      if(bytes.byteLength!==sizes[path])return false;
      const digest=await crypto.subtle.digest('SHA-256',bytes);
      return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')===hashes[path]
     }
     return false
    }
    if(previous.length)for(const p of Object.keys(hashes)){
     let k=new URL(p,self.registration.scope);
     if(await cache.match(k)&&await reusable(p,k))await cache.delete(k)
    }
    async function load(path){
      const key=new URL(path,self.registration.scope);
      if(sizes[path] && /\.(bin|webp)$/.test(path)){
        for(const other of previous){
         const prior=await other.match(key);
         if(prior?.status===200&&(await prior.arrayBuffer()).byteLength===sizes[path]){
           if(await cache.match(key))await cache.delete(key);
           return
         }
        }
      }
      if(await cache.match(key)||await reusable(path,key))return;
      if(!sizes[path])for(let source of previous){
        const hit=await source.match(key);
        if(hit&&hit.status===200)return
      }
      if(path.endsWith('.wasm')){
        const old=await(await caches.open('kb-suara')).match(key);
        if(old&&old.ok)return
      }
      const target=new URL(path==='./'?'./index.html':path,self.registration.scope);
      for(let n=0;n<4;n++){
        try{
          target.search=n%2?'?build=play020':'';
          const res=await fetch(target,{cache:'no-store'});
          if(res.status!==200)throw Error(path+' '+res.status);
          if(sizes[path]&&(await res.clone().arrayBuffer()).byteLength!==sizes[path])throw Error('old content '+path);
          await cache.put(key,res);return
        }catch(e){
         await progress(path+' '+String(e).slice(0,120));if(n===3){await cache.put(new URL('./last-install-error',self.registration.scope),new Response(path+' '+String(e).slice(0,150)));throw e}
         await new Promise(r=>setTimeout(r,1000*(n+1)))
        }
      }
    }
    for(let i=0;i<ASSETS.length;i+=6)await Promise.all(ASSETS.slice(i,i+6).map(load));
    await cache.delete('./last-install-error');
    const all=await Promise.all(ASSETS.map(a=>caches.match(a)));if(all.some(x=>!x))throw new Error("Incomplete offline cache");await progress("done");await self.skipWaiting();
    }catch(e){await progress(String(e));await cache.put(new URL('./last-install-error',self.registration.scope),new Response('Error '+String(e).slice(0,140)));throw e}
  })());
});
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  const current=await caches.open(CACHE);
  for(let n of await caches.keys()){
    if(!/^lga-v(10|11)-/.test(n)||n===CACHE)continue;
    let old=await caches.open(n);
    for(let key of await old.keys())if(await current.match(key))await old.delete(key);
    if(!(await old.keys()).length)await caches.delete(n)
  }
  await self.clients.claim();
})()));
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
    const cache=await caches.open(CACHE),cached=await cache.match(req,{ignoreSearch:false})||await caches.match(req);
    if(cached){const range=req.headers.get("range");return range?rangeResponse(cached,range):cached}
    try{return await fetch(req)}catch(err){if(req.mode==="navigate")return await cache.match("./index.html")||await caches.match("./index.html")||Response.error();return Response.error()}
  })());
});
