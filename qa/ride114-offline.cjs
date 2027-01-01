// Actual origin disconnection, blocked image delivery, correct/wrong history, and local speech synthesis.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/',paths=['ride114-vehicles.webp','ride114-destinations.webp','ride114-rail.webp'];
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,503,p);
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('console',m=>{if(['warning','error'].includes(m.type()))console.log('Browser '+m.type()+': '+m.text())});t.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const hashes=Object.fromEntries(paths.map(p=>[p,crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')]));
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>win9.toString().includes('game.testPass=true')&&window.realSay56!==say9&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  const found=await t.evaluate(async paths=>{const out={};for(const p of paths){const r=await fetch('./'+p),b=await r.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',b),img=new Image();img.src=URL.createObjectURL(new Blob([b],{type:'image/webp'}));await img.decode();out[p]={hash:[...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join(''),width:img.naturalWidth,height:img.naturalHeight};URL.revokeObjectURL(img.src)}return out},paths);
  for(const p of paths){assert.equal(found[p].hash,hashes[p]);const size={'ride114-vehicles.webp':1250,'ride114-destinations.webp':900,'ride114-rail.webp':350}[p];assert.equal(found[p].width,size);assert.equal(found[p].height,size)}
  console.log('Ride114 exact artwork verified offline',JSON.stringify(found));
  await require('./ride114-layout.cjs')(t);
  const voices=await t.evaluate(async()=>{
   const A=new AudioContext(),timings={ms:[],en:[]},check=a=>{if(a.duration<.13||!a.getChannelData(0).some(x=>Math.abs(x)>.001))throw Error('Silent audio')};
   let mal,eng;try{
    release27();mal=await yatiKerja9(true);for(const phrase of [...new Set(ride114texts().map(x=>x.split('|')[0]))]){const start=performance.now(),r=await mal.speak(normalizeMalay18(phrase));check(await A.decodeAudioData(await r.blob.arrayBuffer()));timings.ms.push(performance.now()-start)}
    mal.close();mal=null;release27();eng=await englishModel56();for(const phrase of ride114English){const start=performance.now(),r=await eng.speak(phrase);check(await A.decodeAudioData(r.data));timings.en.push(performance.now()-start)}
    return Object.fromEntries(Object.entries(timings).map(([k,v])=>{v.sort((a,b)=>a-b);return [k,{count:v.length,p95:Math.round(v[Math.floor(v.length*.95)])}]}))
   }finally{mal?.close();eng?.close();release27();await A.close()}
  });
  assert.equal(voices.ms.count,await t.evaluate(()=>new Set(ride114texts().map(x=>x.split('|')[0])).size));assert.equal(voices.en.count,await t.evaluate(()=>ride114English.size));console.log('Ride114 real offline synthesized and decoded speech',JSON.stringify(voices));
  await t.goto(url);await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);console.log('Ride114 readiness state',JSON.stringify(await t.evaluate(()=>({check11,offlineProblem45,voice104stats,yatiOk9}))));assert.match(await t.locator('.status11').innerText(),new RegExp('sedia di luar talian.*v'+fs.readFileSync('assets9.js','utf8').match(/lga-v11-play(\d+)/)[1]));assert.deepEqual(errors,[]);
  console.log('Ride114 actual offline relaunch and interaction PASS',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
