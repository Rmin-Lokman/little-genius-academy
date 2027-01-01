// Verify the exact candidate already tested in Chromium; WebKit audio previously exceeded an eight minute test deadline.
const assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const browser=await pw.webkit.launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR:',e.message)});
  const url='http://127.0.0.1:8123/';
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  const gaps=await t.evaluate(()=>unavailable21());assert.equal(gaps.length,0);console.log('WebKit candidate assets',await t.evaluate(()=>OFFLINE_ASSETS.length),'missing',gaps.length);
  const server=Number(process.env.TEST_HTTP_PID);assert.ok(server>1);process.kill(server,'SIGTERM');for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}
  await assert.rejects(fetch(url));await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));console.log('Origin server disconnected before audio');
  await t.click('#testaudio');let result='',last='';const deadline=Date.now()+24*60*1000;
  while(Date.now()<deadline){
   result=await t.locator('#result').innerText();if(result!==last){console.log('Audio progress:',result.slice(-300));last=result}
   if(result.includes('END'))break;
   await new Promise(r=>setTimeout(r,10000))
  }
  console.log('Audio final:',result.slice(-1500));assert.match(result,/\bEND\b/,'All audio must finish');assert.doesNotMatch(result,/Error|error |errors \["/);
  assert.match(result,/English 384 preserved \/ 100 generated/);assert.match(result,/vehicles 500/);assert.match(result,/photos 500/);
  const bm=result.match(/\bBM (\d+) \/ (\d+)/);assert.ok(bm&&+bm[1]===+bm[2]&&+bm[1]>=900);
  const expected=await t.evaluate(()=>({
   'Spatial English':spatial57English.size,'Colour English':colour58English.size,'Pack English':pack59English.size,'Young English':young60English.size,
   'Daily colour English':colour61English.size,'Shape English':shape62English.size,'Body English':body64English.size,'Science English':science65English.size,
   'Draw English':draw63English.size,'Puzzle English':puzzle68English.size,'Maze English':maze69English.size,'Memory English':memory70English.size,
   'Solid English':solid71English.size,'Geometry72 English':shape72English.size,'Blocks73 English':blocks73English.size,'Sense74 English':sense74English.size,'Body75 English':body75English.size
  }));
  for(const [name,count] of Object.entries(expected)){const m=result.match(new RegExp(name+' (\\d+) / (\\d+)'));assert.ok(m&&+m[1]===count&&+m[2]===count,name+' '+count)}
  await t.goto(url,{timeout:60000});
  await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});
  const status=await t.locator('.status11').innerText();assert.match(status,/sedia di luar talian/);console.log('Offline launch',status);
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  await t.getByRole('button',{name:/Anak 2/}).click();
  await t.getByRole('button',{name:'Haiwan',exact:true}).click();
  await t.getByRole('button',{name:/Album bunyi/}).click();
  await t.getByRole('button',{name:'Sebelum',exact:true}).click();await t.waitForSelector('.album22 .ready22');
  await t.getByRole('button',{name:'Jom teka'}).click();await t.waitForSelector('.answer16');assert.deepEqual(errors,[]);
  console.log('WebKit complete audio, offline relaunch and animal quiz PASS');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
