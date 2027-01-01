// Run with all seven artwork URLs deliberately unavailable even on first installation.
const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),pw=require('playwright');
(async()=>{
 const url='http://127.0.0.1:8123/',paths=['foot78-scene.webp','foot78-correct.webp','foot78-wrong.webp','pop80-scene.webp','science83-scene.webp','science83-correct.webp','science83-wrong.webp'];
 for(let n=0;n<100;n++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 for(const p of paths)assert.equal((await fetch(url+p)).status,503,p);
 const browser=await pw[process.argv[2]].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>errors.push(e.message));
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);console.log('All',await t.evaluate(()=>OFFLINE_ASSETS.length),'assets ready despite blocked artwork');
  const hashes=Object.fromEntries(paths.map(p=>[p,crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')]));
  const server=Number(process.env.TEST_HTTP_PID);assert.ok(server>1);process.kill(server,'SIGTERM');for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  const got=await t.evaluate(async paths=>{const out={};for(const p of paths){const r=await fetch('./'+p),b=await r.arrayBuffer(),digest=await crypto.subtle.digest('SHA-256',b),img=new Image();img.src=URL.createObjectURL(new Blob([b],{type:'image/webp'}));await img.decode();out[p]={hash:[...new Uint8Array(digest)].map(n=>n.toString(16).padStart(2,'0')).join(''),width:img.naturalWidth,height:img.naturalHeight,type:r.headers.get('Content-Type')};URL.revokeObjectURL(img.src)}return out},paths);
  for(const p of paths){assert.equal(got[p].hash,hashes[p]);assert.ok(got[p].width>=1000&&got[p].height>=1000);assert.equal(got[p].type,'image/webp')}console.log('Exact fallback image bytes decoded offline',JSON.stringify(got));
  await t.goto(url,{timeout:60000});await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});const status=await t.locator('.status11').innerText();assert.match(status,new RegExp('sedia di luar talian.*v'+fs.readFileSync('assets9.js','utf8').match(/lga-v11-play(\d+)/)[1]));assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);console.log('Offline relaunch',status,'PASS')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
