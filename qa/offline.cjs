const engine=process.argv[2],pw=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==="chromium"?{width:820,height:1080}:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage();
  const errors=[];t.on('pageerror',e=>{errors.push(e.message);if(errors.length<5)console.log('page error',e.message,e.stack?.slice(0,340))});
  t.on('console',msg=>{if(['warning','error'].includes(msg.type()))console.log(msg.text().slice(0,165))});
  const url='http://127.0.0.1:8123/';
  await t.goto(url+'test22.html');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  const gaps=await t.evaluate(()=>unavailable21());console.log('Missing:',gaps.length,gaps.slice(0,3));assert.equal(gaps.length,0);
  const server=Number(process.env.TEST_HTTP_PID);assert.ok(server>1);process.kill(server,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}
  await assert.rejects(fetch(url));console.log('Offline server disconnected');
  if(engine==='chromium')await ctx.setOffline(true);
  else await ctx.addInitScript(()=>Object.defineProperty(navigator,"onLine",{get:()=>false}));
  await t.click('#run');
  await t.waitForFunction(()=>document.querySelector('#result').textContent.includes('END'),null,{timeout:480000});
  const games=await t.locator('#result').innerText();
  console.log('Game result',games.slice(0,1400));
  await t.click('#testaudio');
  await t.waitForFunction(()=>document.querySelector('#result').textContent.includes('END'),null,{timeout:480000});
  const result=await t.locator('#result').innerText();
  console.log(result.slice(0,280),result.slice(-90));
  await t.goto(url,{timeout:60000});
  console.log('Offline state',await t.evaluate(async()=>[!!navigator.serviceWorker.controller,(await unavailable21()).length]));
  await t.waitForFunction(()=>document.body.innerText.includes('sedia di luar talian')||document.body.innerText.includes('Audio belum lengkap'),null,{timeout:180000});
  console.log('Offline launch',await t.locator('.status11').innerText());
  assert.ok((await t.locator('.status11').innerText()).includes('sedia di luar talian'));
  await t.getByRole('button',{name:/Anak 2/}).click();
  await t.getByRole('button',{name:'Haiwan',exact:true}).click();
  await t.getByRole('button',{name:/Album bunyi/}).click();
  await t.getByRole('button',{name:'Sebelum',exact:true}).click();
  await t.waitForSelector('.album22 .ready22');
  await t.getByRole('button',{name:'Jom teka'}).click();
  await t.waitForSelector('.answer16');
  console.log('Offline touch album and quiz ok',errors.length,'page errors');assert.equal(errors.length,0);
  assert.match(games,/\b0 errors /);assert.match(result,/vehicles 500/);assert.match(result,/photos 500/);assert.doesNotMatch(result,/Error|error |errors \["/);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
// Storage estimates are optional on mobile WebKit.
