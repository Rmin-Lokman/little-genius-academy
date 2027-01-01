const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/';
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 assert.equal((await fetch(url+'guru90.bin')).status,503);
 const browser=await pw[engine].launch({headless:true});
 try {
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url+'test22.html');await p.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await p.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await p.goto(url+'test22.html');await p.waitForFunction(()=>typeof guru90Index==='object'&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  const decoded=await p.evaluate(async()=>{
   const r=await fetch('./guru90.bin'),buf=await r.arrayBuffer(),hash=await crypto.subtle.digest('SHA-256',buf),A=new AudioContext(),clips=[];
   try {for(const [phrase,[at,n,ms]] of Object.entries(guru90Index)){const a=await A.decodeAudioData(buf.slice(at,at+n)),v=a.getChannelData(0);let peak=0,total=0;for(const x of v){peak=Math.max(peak,Math.abs(x));total+=x*x}clips.push({phrase,ms:Math.round(a.duration*1000),declared:ms,peak,rms:Math.sqrt(total/v.length)})}}
   finally{await A.close()}
   return {mime:r.headers.get('content-type'),bytes:buf.byteLength,hash:[...new Uint8Array(hash)].map(n=>n.toString(16).padStart(2,'0')).join(''),clips}
  });
  assert.equal(decoded.hash,crypto.createHash('sha256').update(fs.readFileSync('guru90.bin')).digest('hex'));
  assert.equal(decoded.bytes,fs.statSync('guru90.bin').size);assert.match(decoded.mime,/application\/octet-stream/);assert.equal(decoded.clips.length,7);
  for(const a of decoded.clips){assert.ok(Math.abs(a.ms-a.declared)<150,a.phrase);assert.ok(a.peak>.18&&a.peak<.99&&a.rms>.035,a.phrase)}
  const routes=await p.evaluate(async()=>{
   const play=playBuffer11,oldTok=voiceTok9;let calls=[];
   playBuffer11=async(data,type,ms,opt,tok)=>{calls.push({n:data.byteLength,type,ms,tok});return true};
   try{
    const phrases=Object.keys(guru90Index);for(const phrase of phrases)assertResult(await sayYati9(phrase,{},voiceTok9));function assertResult(x){if(x!==true)throw Error('clip did not handle')}
    // This must route to the recorded cue even if the native Malaysian phone
    // voice is selected. The dummy voice must never be passed to native TTS.
    assertResult(await tts9('ms',phrases[1],{},{}));
    voiceTok9++;assertResult(await sayYati9(phrases[0],{},oldTok));return {calls,expected:phrases.map(k=>guru90Index[k]),praise:[...PRAISE9],retry:[...RETRY9],finish:[...FIN9]};
   }finally{playBuffer11=play}
  });
  assert.equal(routes.calls.length,8);
  for(let i=0;i<7;i++){assert.equal(routes.calls[i].n,routes.expected[i][1]);assert.equal(routes.calls[i].ms,routes.expected[i][2]);assert.equal(routes.calls[i].type,'audio/mpeg')}
  assert.equal(routes.calls[7].n,routes.expected[1][1]);assert.ok(routes.praise.some(x=>x.startsWith('Tahniah, anda bijak.')));assert.ok(routes.retry.some(x=>x.startsWith('Hampir betul! Cuba lagi.')));assert.ok(routes.finish[0].startsWith('Tahniah! Awak sudah berjaya!'));
  console.log('Teacher bytes and routes',JSON.stringify({bytes:decoded.bytes,clips:decoded.clips.length,actualRouteCalls:routes.calls.length}));
  // Actual browser playback from a real user gesture, offline, including a
  // pre-existing English counterpart. No mock is active in this phase.
  await p.evaluate(()=>{
   const b=document.createElement('button');b.id='guru90-real';b.textContent='Play recorded praise';b.style.cssText='position:fixed;bottom:0;left:0;z-index:99999';document.body.append(b);
   b.onclick=async()=>{
    window.guru90Playback={starts:[],results:[]};state=defaults();localStorage.setItem('voice9','1');localStorage.setItem('vsrc9','yati');state.lang='ms';
    try{for(const phrase of Object.keys(guru90Index)){const info={phrase};const result=await window.realSay56([phrase],{start:ms=>window.guru90Playback.starts.push({phrase,ms})});window.guru90Playback.results.push({phrase,result})}
     state.lang='en';const line=FIN9[0];const result=await window.realSay56([line],{start:ms=>window.guru90Playback.starts.push({phrase:'en',ms})});window.guru90Playback.results.push({phrase:'en',result});
    }catch(e){window.guru90Playback.error=String(e)}finally{window.guru90Playback.done=true}
   }
  });
  await p.locator('#guru90-real').click();await p.waitForFunction(()=>window.guru90Playback?.done,null,{timeout:120000});
  const actual=await p.evaluate(()=>window.guru90Playback);assert.ok(!actual.error,actual.error);assert.equal(actual.results.length,8);assert.ok(actual.results.every(x=>x.result===true));
  for(const phrase of [...decoded.clips.map(c=>c.phrase),'en'])assert.ok(actual.starts.some(x=>x.phrase===phrase&&x.ms>0),'no playback '+phrase);
  assert.deepEqual(errors,[]);console.log('Guru90 audible playback channel completed offline',JSON.stringify(actual));
  await p.goto(url);await p.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});assert.match(await p.locator('.status11').innerText(),/sedia di luar talian.*v090/);assert.equal((await p.evaluate(()=>unavailable21())).length,0);
  console.log('Offline relaunch teacher pack PASS',engine);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
