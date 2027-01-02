const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/',m=JSON.parse(fs.readFileSync('qa/worker130-moved.json')),paths=m.shards.flatMap(x=>x.keys);
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,503,p);
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>typeof OFFLINE_CACHE!=='undefined'&&!!navigator.serviceWorker.controller,null,{timeout:90000});
  const found=await t.evaluate(async paths=>{const out={};for(const p of paths){const r=await fetch('./'+p),b=await r.arrayBuffer(),d=await crypto.subtle.digest('SHA-256',b);out[p]=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('')}return out},paths);
  for(const p of paths)assert.equal(found[p],crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'),p);
  await t.goto(url);await t.waitForFunction(()=>!!document.querySelector('.status11.ok'),null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.match(await t.locator('.status11').innerText(),/luar talian.*v130/);
  assert.deepEqual(errors,[]);console.log('Worker130 exact blocked artwork reconstruction, fresh default context, offline relaunch PASS',engine,paths.length);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
