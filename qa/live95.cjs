const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),crypto=require('node:crypto');
(async()=>{
 const url='https://rmin-lokman.github.io/little-genius-academy/',engine=process.argv[2],expected='lga-v11-play095';
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
  await ctx.route('**/*',r=>new URL(r.request().url()).origin===new URL(url).origin?r.continue():r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('Page error',e.message)});
  const response=await t.goto(url,{waitUntil:'domcontentloaded'});assert.ok(response.ok(),response.status());
  await t.waitForFunction(()=>typeof OFFLINE_CACHE!=='undefined'&&!!document.querySelector('.status11'),null,{timeout:120000});
  const rel=await t.evaluate(()=>OFFLINE_CACHE);assert.equal(rel,expected,'live deploy did not match candidate');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  await t.waitForFunction(async()=>!(await unavailable21()).length,null,{timeout:180000});
  const inventory=await t.evaluate(()=>({release:OFFLINE_CACHE,count:OFFLINE_ASSETS.length,controller:!!navigator.serviceWorker.controller}));
  console.log('PUBLIC ONLINE AND CACHE READY',JSON.stringify(inventory));assert.ok(inventory.count>=700);
  const files=['index.html','assets9.js','sw.js','animal95-scenes.webp','eja94-scene.webp','kerja93-scene.webp'];
  for(const f of files){const actual=await (await fetch(url+f+'?verify95='+Date.now(),{cache:'no-store'})).arrayBuffer();const sha=crypto.createHash('sha256').update(Buffer.from(actual)).digest('hex');assert.equal(sha,crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),f)}
  console.log('PUBLIC six exact published files match candidate');
  // Block network in the isolated test browser. The cache continues to serve the HTTPS origin.
  await ctx.setOffline(true);
  await t.goto(url+'test22.html',{waitUntil:'domcontentloaded'});await t.waitForFunction(()=>typeof win9==='function'&&win9.toString().includes('game.testPass=true')&&!!navigator.serviceWorker.controller,null,{timeout:90000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  await t.evaluate(()=>{for(const el of [...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x)).filter(Boolean)])el.style.display='none'});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=2;keep20('faunaBunyi',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('faunaBunyi');game.bank16[0]=pool20(catalog16.find(x=>x.id==='faunaBunyi')).find(q=>q.voice[0]==='♪kucing');render()});
  const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.animal95answer').nth(i).tap();assert.equal(await t.evaluate(()=>game.testPass),true);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=8;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja');game.bank16[0]=pool20(catalog16.find(x=>x.id==='eja')).find(q=>q.word20==='rainbow');render()});
  for(let k=0;k<7;k++){const id=await t.evaluate(()=>ctx9.demo()[0].dataset.v);await t.locator('.eja94keys [data-v="'+id+'"]').tap()}
  assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE two real touch games passed',engine);
  await t.goto(url,{waitUntil:'domcontentloaded'});await t.waitForFunction(()=>!!document.querySelector('.status11.ok'),null,{timeout:120000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);
  console.log('PUBLIC OFFLINE relaunch verified',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
