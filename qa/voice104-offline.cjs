// Actual origin disconnection, blocked image delivery, correct/wrong history, and local speech synthesis.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/',paths=['animal95-scenes.webp'];
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,503,p);
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const hashes=Object.fromEntries(paths.map(p=>[p,crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')]));
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>win9.toString().includes('game.testPass=true')&&window.realSay56!==say9&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  const found=await t.evaluate(async paths=>{const out={};for(const p of paths){const r=await fetch('./'+p),b=await r.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',b),img=new Image();img.src=URL.createObjectURL(new Blob([b],{type:'image/webp'}));await img.decode();out[p]={hash:[...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join(''),width:img.naturalWidth,height:img.naturalHeight};URL.revokeObjectURL(img.src)}return out},paths);
  for(const p of paths){assert.equal(found[p].hash,hashes[p]);assert.equal(found[p].width,1250);assert.equal(found[p].height,1250)}
  console.log('Animal95 exact artwork verified offline',JSON.stringify(found));
  await require('./animal95-layout.cjs')(t);
  const calls=await t.evaluate(async()=>{
   const A=new AudioContext(),keys=[...new Set([...animal95keys,...flock22.map(x=>x[0])])];let count=0,min=Infinity,max=0;
   try{for(const k of keys){const w=wild22.get(k);let raw;
    if(w){const [part,off,len]=w.range;const pack=await bytes22(part);raw=pack.slice(off,off+len)}else{const r=await fetch(bunyiUrl9(k));if(!r.ok)throw Error('Missing common call '+k);raw=await r.arrayBuffer()}
    const b=await A.decodeAudioData(raw);if(b.duration<.1||!b.getChannelData(0).some(v=>Math.abs(v)>.008))throw Error('Silent call '+k);
    count++;min=Math.min(min,b.duration);max=Math.max(max,b.duration)
   }return {count,min,max}}finally{await A.close()}
  });assert.equal(calls.count,524);console.log('Animal95 actual offline decoded real recordings',JSON.stringify(calls));

  const voices=await t.evaluate(async()=>{
   const A=new AudioContext(),timings={ms:[],en:[]},check=a=>{if(a.duration<.13||!a.getChannelData(0).some(x=>Math.abs(x)>.001))throw Error('Silent audio')};
   let mal,eng,phase='init',phraseNow='';try{
    phase='BM initialize';release27();mal=await yatiKerja9(true);phase='BM speak/decode';for(const phrase of [...new Set(animal95texts().map(x=>x.split('|')[0]))]){phraseNow=phrase;const start=performance.now(),r=await mal.speak(normalizeMalay18(phrase));check(await A.decodeAudioData(await r.blob.arrayBuffer()));timings.ms.push(performance.now()-start)}
    mal.close();mal=null;phase='EN initialize';release27();eng=await englishModel56();phase='EN speak/decode';for(const phrase of animal95English){phraseNow=phrase;const start=performance.now(),r=await eng.speak(phrase);check(await A.decodeAudioData(r.data));timings.en.push(performance.now()-start)}
    return Object.fromEntries(Object.entries(timings).map(([k,v])=>{v.sort((a,b)=>a-b);return [k,{count:v.length,p95:Math.round(v[Math.floor(v.length*.95)])}]}))
   }catch(e){throw Error(phase+' '+phraseNow+': '+String(e)+'; '+JSON.stringify(voice104stats))}finally{mal?.close();eng?.close();release27();await A.close()}
  });
  console.log('Voice104 actual recovery counters',JSON.stringify(await t.evaluate(()=>voice104stats)));assert.equal(voices.ms.count,await t.evaluate(()=>new Set(animal95texts().map(x=>x.split('|')[0])).size));assert.equal(voices.en.count,await t.evaluate(()=>animal95English.size));console.log('Animal95 real offline synthesized and decoded speech',JSON.stringify(voices));
  await t.goto(url);await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.match(await t.locator('.status11').innerText(),new RegExp('sedia di luar talian.*v'+fs.readFileSync('assets9.js','utf8').match(/lga-v11-play(\d+)/)[1]));assert.deepEqual(errors,[]);
  console.log('Animal95 actual offline relaunch and interaction PASS',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
