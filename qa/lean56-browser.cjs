const pw=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const engine=process.argv[2];
(async()=>{
 const b=await pw[engine].launch({headless:true});
 try{
  const ctx=await b.newContext({isMobile:true,hasTouch:true,viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080}});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>errors.push(e.message)); t.on('requestfailed',r=>{if(r.url().includes('/english56/'))console.log('Voice fetch failure',r.url(),r.failure())}); t.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('browser',m.text().slice(0,240))});
  await t.goto('http://127.0.0.1:8256/test22.html');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:240000});
  const gaps=await t.evaluate(()=>unavailable21());console.log('Lean manifest gaps',gaps.length,gaps.slice(0,5));assert.equal(gaps.length,0);
  const status=await t.evaluate(()=>offlineReport50);assert.equal(status.missingFiles,0);assert.ok(status.totalBytes<79*1024*1024);console.log('Lean package',JSON.stringify(status));

  // Seed a retired voice in old CacheStorage and the asset-only IndexedDB.
  // Retain an unrelated record, a vehicle asset, and a local profile sentinel.
  const migrationSeed=await t.evaluate(async()=>{
   const legacy=await caches.open('lga-v11-play055-retirement-qa'),u=new URL('./voice9-en.bin',location.href).href;
   const packed='./bekal23/'+Object.values(bundle23)[0][0]+'.bin',p=new URL(packed,location.href).href;
   await legacy.put(u,new Response('old voice'));await legacy.put('./bekal23/210.bin',new Response('keep vehicle'));
   const db=await new Promise((yes,no)=>{const r=indexedDB.open('lga-media22',1);r.onupgradeneeded=()=>r.result.createObjectStore('packs');r.onsuccess=()=>yes(r.result);r.onerror=no});
   await new Promise((yes,no)=>{const tx=db.transaction('packs','readwrite'),s=tx.objectStore('packs');s.put(new Uint8Array([1,2]),'asset37:'+u);s.put(new Uint8Array([3,4]),p);s.put('keep','qa-unrelated');tx.oncomplete=yes;tx.onerror=no});
   db.close();localStorage.setItem('qa-retire-profile','keep');return {u,p}
  });
  const other=await ctx.newPage();await other.goto('http://127.0.0.1:8256/test22.html');
  const guarded=await t.evaluate(()=>probeWorker45(navigator.serviceWorker.controller,{retireLegacy56:'check'},30000));
  assert.equal(guarded.reason,'other-window');await other.close();
  await t.waitForFunction(async()=>{const r=await probeWorker45(navigator.serviceWorker.controller,{retireLegacy56:'check'},30000);return r?.reason!=='other-window'},null,{timeout:15000});
  const noReplacement=await t.evaluate(async()=>{
   const cache=await caches.open(OFFLINE_CACHE),p='./english56/model/00.bin',hit=await cache.match(p);
   if(!hit)throw Error('expected model in CacheStorage');
   await cache.delete(p);
   try{return await probeWorker45(navigator.serviceWorker.controller,{retireLegacy56:'check'},30000)}
   finally{await cache.put(p,hit)}
  });
  assert.equal(noReplacement.reason,'replacement-missing');

  const server=Number(process.env.TEST_HTTP_PID);assert.ok(server>1);process.kill(server,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch('http://127.0.0.1:8256/');await new Promise(r=>setTimeout(r,100))}catch{break}}
  await assert.rejects(fetch('http://127.0.0.1:8256/'));if(engine==='chromium')await ctx.setOffline(true); // WebKit: server killed and external routes blocked; no live source.
  // The speech engine has not been launched until after disconnecting.
  const result=await t.evaluate(async()=>{
   let elapsed=performance.now();const m=await englishModel56(),init=Math.round(performance.now()-elapsed);
   const A=new AudioContext(),decoded=[],fail=[];
   const all=[...new Set([...Object.keys(CLIPS9.en),...Object.keys(readingMap13),...Object.keys(bundle23)])].filter(x=>!retained56[x]&&!dailyClips[x]&&!voiceMap22[x]);
   const sample=Array.from({length:100},(_,i)=>all[Math.floor(i*all.length/100)]);
   for(const phrase of sample){
    try{let r=await m.speak(phrase),a=await A.decodeAudioData(r.data.slice(0));if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent');decoded.push(phrase)}
    catch(e){fail.push([phrase,e.message])}
   }
   let preserved=0;
   for(const [phrase,[part,o,n]] of Object.entries(retained56)){
    try{const raw=await retainedBytes56(part);const buf=await A.decodeAudioData(raw.slice(o,o+n));if(!buf.duration||!buf.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent');preserved++}catch(e){fail.push([phrase,e.message])}
   }
   await A.close();englishAudio56.clear();return {init,dynamic:decoded.length,preserved,fail}
  });
  console.log('Lean offline voice decoding',JSON.stringify(result));assert.equal(result.dynamic,100);assert.equal(result.preserved,384);assert.deepEqual(result.fail,[]);
  // User-like click unlocks playback. This is only an isolated diagnostic page.
  await t.evaluate(()=>{
   state=defaults();state.lang='en';localStorage.setItem('voice9','1');window.lean56Play={done:false,started:[],returned:false,fail:[]};
   const button=document.createElement('button');button.id='play56';button.textContent='Play offline audio test';document.body.insertBefore(button,document.body.firstChild);
   button.onclick=async()=>{
    openSound11();const t=window.lean56Play;
    const list=['|'+Object.keys(retained56).find(x=>x.startsWith('Good')||x.startsWith('Well done')),'|Choose a small blue toy and put it in the basket.'];
    try{t.returned=await window.realSay56(list,{start:ms=>t.started.push(ms)})}catch(e){t.fail.push(e.message)}finally{t.missed=list.filter(x=>missed9.has('en:'+x.slice(1)));t.done=true}
   }
  });
  await t.click('#play56');await t.waitForFunction(()=>window.lean56Play.done,null,{timeout:30000});
  const playback=await t.evaluate(()=>window.lean56Play);
  console.log('Playback',JSON.stringify(playback));assert.equal(playback.returned,true);assert.equal(playback.started.length,2);assert.deepEqual(playback.fail,[]);assert.deepEqual(playback.missed,[]);
  const fresh=await t.evaluate(async()=>{const m=await englishModel56();m.close();const next=await englishModel56();const r=await next.speak('Welcome back.');next.close();return r.ms});
  assert.ok(fresh>100);
  const bm=await t.evaluate(async()=>{const v=await yatiKerja9(true);try{const x=await v.speak('Selamat pagi.');const a=new AudioContext();try{let b=await a.decodeAudioData(await x.blob.arrayBuffer());return b.duration>0.17&&b.getChannelData(0).some(x=>Math.abs(x)>.001)}finally{await a.close()}}finally{v.close()}});assert.equal(bm,true);console.log('Compressed BM runtime actual offline synthesis PASS');

  // The server remains physically terminated; restore the online flag for
  // the online-only migration guard. Both voice engines have proven local.
  if(engine==='chromium')await ctx.setOffline(false);
  await assert.rejects(fetch('http://127.0.0.1:8256/'));
  const proof=await t.evaluate(async({u,p})=>{
   screen='profiles';
   const result=await retireAudio56(true);
   const legacy=await caches.open('lga-v11-play055-retirement-qa');
   const db=await new Promise((yes,no)=>{const r=indexedDB.open('lga-media22',1);r.onsuccess=()=>yes(r.result);r.onerror=no});
   const vals=await new Promise((yes,no)=>{const tx=db.transaction('packs','readonly'),s=tx.objectStore('packs'),queries=['asset37:'+u,p,'qa-unrelated'].map(k=>s.get(k));tx.oncomplete=()=>yes(queries.map(q=>q.result));tx.onerror=no});
   db.close();return {result,retired:!await legacy.match(u)&&vals[0]===undefined&&vals[1]===undefined,vehicle:!!await legacy.match('./bekal23/210.bin'),unrelated:vals[2],profile:localStorage.getItem('qa-retire-profile'),gaps:(await unavailable21()).length}
  },migrationSeed);
  console.log('Legacy migration proof',JSON.stringify(proof));assert.equal(proof.result.ready,true);assert.equal(proof.result.removed,3);assert.ok(proof.retired&&proof.vehicle);assert.equal(proof.unrelated,'keep');assert.equal(proof.profile,'keep');assert.equal(proof.gaps,0);

  console.log('Lean direct audio, actual playback, session restart: PASS; page errors',errors.slice(0,3));assert.equal(errors.length,0)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
