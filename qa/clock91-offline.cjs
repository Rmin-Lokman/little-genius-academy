const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/',paths=['clock91-scenes-a.webp','clock91-scenes-b.webp'];
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,503,p);
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>typeof clock91rows!=='undefined'&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  const art=await t.evaluate(async paths=>{const found={};for(const p of paths){const r=await fetch('./'+p),b=await r.arrayBuffer(),hash=await crypto.subtle.digest('SHA-256',b),img=new Image();img.src=URL.createObjectURL(new Blob([b],{type:'image/webp'}));await img.decode();found[p]={hash:[...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join(''),width:img.naturalWidth,height:img.naturalHeight};URL.revokeObjectURL(img.src)}return found},paths);
  for(const p of paths){assert.equal(art[p].hash,crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'));assert.equal(art[p].width,1248);assert.equal(art[p].height,1248)}
  await require('./clock91-layout.cjs')(t);
  const v=await t.evaluate(async()=>{
   const A=new AudioContext(),check=x=>{if(x.duration<.10||!x.getChannelData(0).some(n=>Math.abs(n)>.001))throw Error('silent audio')};let mal,eng;const counts={ms:0,en:0};
   try{release27();mal=await yatiKerja9(true);for(const phrase of [...new Set(clock91texts().map(s=>s.split('|')[0]).filter(Boolean))]){const r=await mal.speak(normalizeMalay18(phrase));check(await A.decodeAudioData(await r.blob.arrayBuffer()));counts.ms++}
    mal.close();mal=null;release27();eng=await englishModel56();for(const phrase of clock91English){const r=await eng.speak(phrase);check(await A.decodeAudioData(r.data));counts.en++}return counts
   }finally{mal?.close();eng?.close();release27();await A.close()}
  });assert.equal(v.ms,await t.evaluate(()=>new Set(clock91texts().map(s=>s.split('|')[0]).filter(Boolean)).size));assert.equal(v.en,await t.evaluate(()=>clock91English.size));console.log('Clock91 local speech decoded',JSON.stringify(v));
  await t.goto(url);await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});assert.match(await t.locator('.status11').innerText(),new RegExp('sedia di luar talian.*v'+fs.readFileSync('assets9.js','utf8').match(/lga-v11-play(\d+)/)[1]));assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);
  console.log('Clock91 offline relaunch PASS',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
