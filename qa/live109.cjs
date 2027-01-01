const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),crypto=require('node:crypto'),http=require('node:http'),net=require('node:net');
async function gateway(){let blocked=false;const sockets=new Set();const proxy=http.createServer((q,r)=>{r.writeHead(503);r.end()});proxy.on('connect',(req,client,head)=>{if(blocked||req.url.toLowerCase()!=='rmin-lokman.github.io:443'){client.end('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');return}const remote=net.connect(443,'rmin-lokman.github.io');sockets.add(client);sockets.add(remote);const clear=()=>{sockets.delete(client);sockets.delete(remote)};client.on('close',()=>{remote.destroy();clear()});remote.on('close',()=>{client.destroy();clear()});client.on('error',()=>remote.destroy());remote.on('error',()=>client.destroy());remote.on('connect',()=>{client.write('HTTP/1.1 200 Connection Established\r\n\r\n');if(head.length)remote.write(head);client.pipe(remote);remote.pipe(client)})});await new Promise(r=>proxy.listen(0,'127.0.0.1',r));const port=proxy.address().port;return {url:'http://127.0.0.1:'+port,async disconnect(){blocked=true;for(const s of sockets)s.destroy();const result=await new Promise((resolve,reject)=>{const c=net.connect(port,'127.0.0.1',()=>c.write('CONNECT rmin-lokman.github.io:443 HTTP/1.1\r\nHost: rmin-lokman.github.io:443\r\n\r\n'));c.on('data',b=>{resolve(String(b));c.destroy()});c.on('error',reject)});assert.match(result,/503 Service Unavailable/);console.log('Actual TLS proxy tunnel disconnected; new connections rejected')},close(){for(const s of sockets)s.destroy();proxy.close()}}}
(async()=>{
 const url='https://rmin-lokman.github.io/little-genius-academy/',engine=process.argv[2],expected='lga-v11-play109';
 const gate=engine==='webkit'?await gateway():null;
 const browser=await pw[engine].launch({headless:true,...(gate?{proxy:{server:gate.url}}:{})});
 try{
  const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
  let blockedSync=0;
  await ctx.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.hostname==='lga-stars-sync.info399405.chatgpt.site'){blockedSync++;return r.fulfill({status:503,headers:{'access-control-allow-origin':'*','content-type':'application/json','cache-control':'no-store'},body:'{"error":"simulated offline-sync outage"}'})}
   return u.origin===new URL(url).origin?r.continue():r.abort('internetdisconnected')
  });
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('Page error',e.message)});
  const response=await t.goto(url,{waitUntil:'domcontentloaded'});assert.ok(response.ok(),response.status());
  await t.waitForFunction(()=>typeof OFFLINE_CACHE!=='undefined'&&!!document.querySelector('.status11'),null,{timeout:120000});
  const rel=await t.evaluate(()=>OFFLINE_CACHE);assert.equal(rel,expected,'live deploy did not match candidate');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  await t.waitForFunction(async()=>!(await unavailable21()).length,null,{timeout:180000});
  const inventory=await t.evaluate(()=>({release:OFFLINE_CACHE,count:OFFLINE_ASSETS.length,controller:!!navigator.serviceWorker.controller}));
  console.log('PUBLIC ONLINE AND CACHE READY',JSON.stringify(inventory));assert.ok(inventory.count>=700);
  await t.waitForFunction(()=>phase8==='retry',null,{timeout:30000});assert.ok(blockedSync>0);assert.deepEqual(await t.evaluate(()=>sync8.mine),[0,0,0]);console.log('PUBLIC sync outage handled without changing locally stored stars');
  const files=['index.html','assets9.js','sw.js','weather96-scene.webp','weather96-correct.webp','count97-atlas.webp','box98-atlas.webp','pair99-atlas.webp','listen100-atlas.webp','pay101-atlas.webp','train102-atlas.webp','train102.js','puzzle103-home.webp','puzzle103-routines.webp','voice104.js','help105-scenes.webp','help105-roles.webp','missing107.js','missing107.css','pay101.js','pay101.css','twin108-a.webp','twin108-b.webp','twin108-data.js','twin108.js','twin108.css','shadow109-a.webp','shadow109-b.webp','shadow109-data.js','shadow109.js','shadow109.css'];
  for(const f of files){const actual=await (await fetch(url+f+'?verify109='+Date.now(),{cache:'no-store'})).arrayBuffer();const sha=crypto.createHash('sha256').update(Buffer.from(actual)).digest('hex');assert.equal(sha,crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),f)}
  console.log('PUBLIC thirty-one exact published files match candidate');
  // Block network in the isolated test browser. The cache continues to serve the HTTPS origin.
  if(gate){await gate.disconnect();await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));}else await ctx.setOffline(true);
  await t.goto(url+'test22.html',{waitUntil:'domcontentloaded'});await t.waitForFunction(()=>typeof win9==='function'&&win9.toString().includes('game.testPass=true')&&!!navigator.serviceWorker.controller,null,{timeout:90000});
  assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  await t.evaluate(()=>{for(const el of [...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x)).filter(Boolean)])el.style.display='none'});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=6;keep20('weather10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('weather10');game.bank16[0]=pool20(catalog16.find(x=>x.id==='weather10')).find(q=>q.weather96);render()});
  const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.weather96answer').nth(i).tap();assert.equal(await t.evaluate(()=>game.testPass),true);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=8;keep20('numKira',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numKira');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numKira')).find(q=>q.fact20==='quantity:698');render()});
  for(const el of await t.locator('.count97stage [data-count-value]').all())await el.tap();
  assert.equal(await t.locator('.count97tally').innerText(),'698');
  const k=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.count97answer').nth(k).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE two real touch games passed',engine);

  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('box14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('box14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='box14')).find(q=>q.box98?.tag==='apple-each');render()});
  const src=t.locator('.box98source');await src.tap();await src.tap();
  assert.equal(await t.locator('.box98stage').getAttribute('data-ready'),'true');
  const answer=await t.evaluate(()=>game.lastChoices17.indexOf(game.current17.right));await t.locator('.box98answer').nth(answer).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE practical lunch packing passed',engine);

  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=8;keep20('numPair12',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numPair12');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numPair12')).find(q=>q.fact20==='quantity:698');render()});
  const choice=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.pair99answer').nth(choice).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE exact numeral-to-quantity matching passed',engine);
  for(const lang of ['ms','en']){
   await t.evaluate(lang=>{state=defaults();state.lang=lang;p().age=2;keep20('listen15',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('listen15');game.bank16[0]=pool20(catalog16.find(x=>x.id==='listen15')).find(q=>q.listen100?.tag==='cup');render()},lang);
   assert.equal(await t.locator('.listen100answer').count(),2);
   const correct=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.listen100answer').nth(correct).tap();assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  const voices=await t.evaluate(async()=>{
   const A=new AudioContext(),line=listen100rows.find(r=>r[1]==='cup')[3].split('|');let bm,en;
   try{release27();bm=await yatiKerja9(true);const b=await bm.speak(normalizeMalay18(line[0])),ba=await A.decodeAudioData(await b.blob.arrayBuffer());bm.close();bm=null;release27();en=await englishModel56();const e=await en.speak(line[1]),ea=await A.decodeAudioData(e.data);return [ba,ea].map(a=>({time:a.duration,audible:a.getChannelData(0).some(x=>Math.abs(x)>.001)}))}finally{bm?.close();en?.close();release27();await A.close()}
  });assert.ok(voices.every(v=>v.time>.13&&v.audible));console.log('PUBLIC OFFLINE contextual listening and actual decoded BM/EN speech passed',engine,JSON.stringify(voices));
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=7;keep20('duitBayar',[]);store17('enrich36.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('duitBayar');game.bank16[0]=pool20(catalog16.find(x=>x.id==='duitBayar')).find(q=>q.pay101.tag==='glue-with-pencil');render()});
  assert.deepEqual(await t.evaluate(()=>[...document.querySelectorAll('.pay101art')].map(e=>+e.dataset.art)),await t.evaluate(()=>pay106items(game.current17.pay101)));console.log('PUBLIC exact visible multi-item quantities match price');
  for(let j=0;j<24&&!await t.evaluate(()=>game.testPass);j++){const next=await t.evaluate(()=>ctx9.demo()[0].classList.contains('pay101submit')?'submit':ctx9.demo()[0].dataset.v);await (next==='submit'?t.locator('.pay101submit'):t.locator('.pay101unit[data-v="'+next+'"]')).tap()}
  assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE exact Malaysian cash payment passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=5;keep20('numTren',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numTren');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numTren')).at(-1);render()});
  const train=await t.evaluate(()=>game.current17.train102.order);for(const n of train)await t.locator('.train102choice[data-v="'+n+'"]').tap();
  assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE real tactile number train passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=3;keep20('jig',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('jig');game.bank16[0]=pool20(catalog16.find(x=>x.id==='jig')).filter(q=>q.puzzle68.i>=25).at(-1);render()});
  const pieces=await t.locator('.puz68slot').count();for(let n=0;n<pieces;n++){const slot=await t.evaluate(()=>+document.querySelector('.puz68piece').dataset.piece);await t.locator('.puz68slot').nth(slot).tap()}
  assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE practical picture puzzle passed',engine,pieces);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('sos',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('sos');game.bank16[0]=pool20(catalog16.find(x=>x.id==='sos')).find(q=>q.help105);render()});
  assert.equal(+(await t.locator('.help105target [data-art]').getAttribute('data-art')),await t.evaluate(()=>game.current17.help105.i));const helper=await t.evaluate(()=>+ctx9.demo()[0].dataset.v);await t.locator('.help105answer').nth(helper).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE practical community help passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=8;keep20('number15',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('number15');render()});
  const mid=await t.evaluate(()=>game.current17.missing107.mid);await t.locator('.missing107answer').filter({hasText:new RegExp('^'+mid+'$')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await t.locator('.missing107gap').innerText()),mid);console.log('PUBLIC OFFLINE actual missing-number placement passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=2;keep20('same',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('same');game.bank16[0]=pool20(catalog16.find(x=>x.id==='same')).find(q=>q.twin108);render()});
  const twin=await t.evaluate(()=>game.current17.twin108.i);await t.locator('.twin108answer').filter({has:t.locator('[data-object="'+twin+'"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await t.locator('.twin108target [data-object]').getAttribute('data-object')),twin);console.log('PUBLIC OFFLINE real image twin matching passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=4;keep20('bayang',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('bayang');game.bank16[0]=pool20(catalog16.find(x=>x.id==='bayang')).find(q=>q.shadow109);render()});
  const shadow=await t.evaluate(()=>game.current17.shadow109.i);assert.equal(await t.locator('.shadow109target .shadow109silhouette').count(),1);await t.locator('.shadow109answer').filter({has:t.locator('[data-object="'+shadow+'"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(await t.locator('.shadow109target .shadow109silhouette').count(),0);console.log('PUBLIC OFFLINE actual silhouette recognition passed',engine);
  console.log('PUBLIC voice recovery counters',JSON.stringify(await t.evaluate(()=>voice104stats)));
  await t.goto(url,{waitUntil:'domcontentloaded'});await t.waitForFunction(()=>!!document.querySelector('.status11.ok'),null,{timeout:120000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);
  console.log('PUBLIC OFFLINE relaunch verified',engine)
 }finally{await browser.close();gate?.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
