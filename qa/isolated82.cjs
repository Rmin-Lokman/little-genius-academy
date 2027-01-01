const pw=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const [engine,suite]=process.argv.slice(2);assert.ok(['jar76','wau77','paint79','pop80','science83'].includes(suite));
 const url='http://127.0.0.1:8123/';
 for(let n=0;n<100;n++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==='chromium'?{width:820,height:1080}:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>errors.push(e.message));
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}
  await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  // New document after origin loss; all scripts and assets must load from the service worker.
  await t.goto(url+'test22.html');await t.waitForFunction(()=>typeof ctx9!=='undefined'&&!!navigator.serviceWorker.controller&&typeof win9==='function'&&win9.toString().includes('game.testPass=true'),null,{timeout:60000});
  assert.ok(await t.evaluate(()=>window.realSay56!==say9&&win9.toString().includes('game.testPass=true')),'offline diagnostic overrides loaded');
  await require('./'+suite+'-layout.cjs')(t);
  assert.deepEqual(errors,[]);assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  console.log('Isolated offline exhaustive layout',suite,engine,'PASS');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
