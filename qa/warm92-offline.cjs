const assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/';
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>errors.push(e.message));await t.goto(url);
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller&&!!document.querySelector('.status11.ok'),null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url);await t.waitForFunction(()=>!!navigator.serviceWorker.controller&&!!document.querySelector('.status11.ok'),null,{timeout:180000});
  await t.evaluate(()=>{state=defaults();p().age=8;screen='hub';menu16=true;render();stopAudio();nav17('daily')});
  const sample=async(id,cat)=>{if(cat)await t.evaluate(c=>nav17(c),cat);const before=Date.now();await t.waitForFunction(id=>warm92Current===id&&warm92Images.length>0&&warm92Images.every(img=>img.complete&&img.naturalWidth>0),id,{timeout:15000});const result=await t.evaluate(async()=>{await Promise.all(warm92Images.map(img=>img.decode()));return {id:warm92Current,count:warm92Images.length,urls:warm92Images.map(img=>img.getAttribute('src'))}});assert.equal(result.id,id);assert.ok(result.count<=3);assert.ok(result.urls.every(s=>s.startsWith('./')));return {...result,elapsedMs:Date.now()-before}};
  const a=await sample('pack10'),b=await sample('sense14','badan'),c=await sample('bentukCari','bentuk');
  if(await t.evaluate(()=>OFFLINE_ASSETS.includes('./clock91-scenes-a.webp')))await sample('jam','num');
  await t.evaluate(()=>{stopAudio();begin17('bentukCari')});await t.waitForFunction(()=>!!document.querySelector('.shape85stage,.main126 iframe,iframe[src*="jom/"]'),null,{timeout:10000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);console.log('Warm92 real offline local decode, bounded retention and game launch',JSON.stringify([a,b,c]));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
