// Actual origin disconnection, blocked image delivery, correct/wrong history, and local speech synthesis.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/',paths=['legacy125.css'];
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,200,p);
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
  const found=await t.evaluate(async p=>{const r=await fetch('./'+p),b=await r.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',b);return [...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join('')},paths[0]);
  assert.equal(found,hashes[paths[0]]);console.log('Legacy layout exact cached stylesheet verified',found);
  await require('./layout125-layout.cjs')(t);
  assert.deepEqual(errors,[]);

 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});