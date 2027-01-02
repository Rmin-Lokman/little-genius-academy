const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),crypto=require('node:crypto'),http=require('node:http'),net=require('node:net');
async function gateway(){let blocked=false;const sockets=new Set();const proxy=http.createServer((q,r)=>{r.writeHead(503);r.end()});proxy.on('connect',(req,client,head)=>{if(blocked||req.url.toLowerCase()!=='rmin-lokman.github.io:443'){client.end('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');return}const remote=net.connect(443,'rmin-lokman.github.io');sockets.add(client);sockets.add(remote);const clear=()=>{sockets.delete(client);sockets.delete(remote)};client.on('close',()=>{remote.destroy();clear()});remote.on('close',()=>{client.destroy();clear()});client.on('error',()=>remote.destroy());remote.on('error',()=>client.destroy());remote.on('connect',()=>{client.write('HTTP/1.1 200 Connection Established\r\n\r\n');if(head.length)remote.write(head);client.pipe(remote);remote.pipe(client)})});await new Promise(r=>proxy.listen(0,'127.0.0.1',r));const port=proxy.address().port;return {url:'http://127.0.0.1:'+port,async disconnect(){blocked=true;for(const s of sockets)s.destroy();const result=await new Promise((resolve,reject)=>{const c=net.connect(port,'127.0.0.1',()=>c.write('CONNECT rmin-lokman.github.io:443 HTTP/1.1\r\nHost: rmin-lokman.github.io:443\r\n\r\n'));c.on('data',b=>{resolve(String(b));c.destroy()});c.on('error',reject)});assert.match(result,/503 Service Unavailable/);console.log('Actual TLS proxy tunnel disconnected; new connections rejected')},close(){for(const s of sockets)s.destroy();proxy.close()}}}
(async()=>{
 const url='https://rmin-lokman.github.io/little-genius-academy/',engine=process.argv[2],expected='lga-v11-play125';
 const gate=engine==='webkit'?await gateway():null;
 const browser=await pw[engine].launch({headless:true,...(gate?{proxy:{server:gate.url}}:{})});
 try{
  const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
  // A controlled service-unavailable response injected at the page's fetch boundary
  // tests the application retry/ledger path without browser-specific proxy CORS errors.
  // Real score API transport has a separate two-device roundtrip test.
  await ctx.addInitScript(()=>{
   window.__scoreProbeCount=0;const original=window.fetch.bind(window);
   window.fetch=(input,init)=>{
    const u=new URL(typeof input==='string'||input instanceof URL?String(input):input.url,location.href);
    if(u.hostname==='lga-stars-sync.info399405.chatgpt.site'){
     window.__scoreProbeCount++;return Promise.resolve(new Response('{"error":"simulated offline-sync outage"}',{status:503,headers:{'content-type':'application/json'}}))
    }
    return original(input,init)
   }
  });
  await ctx.route('**/*',r=>{
   const u=new URL(r.request().url());return u.origin===new URL(url).origin?r.continue():r.abort('internetdisconnected')
  });
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('Page error',e.message)});
  const response=await t.goto(url,{waitUntil:'domcontentloaded'});assert.ok(response.ok(),response.status());
  await t.waitForFunction(()=>typeof OFFLINE_CACHE!=='undefined'&&!!document.querySelector('.status11'),null,{timeout:120000});
  const rel=await t.evaluate(()=>OFFLINE_CACHE);assert.equal(rel,expected,'live deploy did not match candidate');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  await t.waitForFunction(async()=>!(await unavailable21()).length,null,{timeout:180000});
  const inventory=await t.evaluate(()=>({release:OFFLINE_CACHE,count:OFFLINE_ASSETS.length,controller:!!navigator.serviceWorker.controller}));
  console.log('PUBLIC ONLINE AND CACHE READY',JSON.stringify(inventory));assert.equal(inventory.count,869);
  await t.waitForFunction(()=>phase8==='retry',null,{timeout:30000});assert.ok(await t.evaluate(()=>window.__scoreProbeCount>0));assert.deepEqual(await t.evaluate(()=>sync8.mine),[0,0,0]);console.log('PUBLIC sync outage handled without changing locally stored stars');
  const files=['index.html','assets9.js','sw.js','weather96-scene.webp','weather96-correct.webp','count97-atlas.webp','box98-atlas.webp','pair99-atlas.webp','listen100-atlas.webp','pay101-atlas.webp','train102-atlas.webp','train102.js','puzzle103-home.webp','puzzle103-routines.webp','voice104.js','help105-scenes.webp','help105-roles.webp','missing107.js','missing107.css','pay101.js','pay101.css','twin108-a.webp','twin108-b.webp','twin108-data.js','twin108.js','twin108.css','shadow109-a.webp','shadow109-b.webp','shadow109-data.js','shadow109.js','shadow109.css','odd110-a.webp','odd110-b.webp','odd110-c.webp','odd110-data.js','odd110-goat.webp','odd110.css','odd110.js','plant111-data.js','plant111-right.webp','plant111-scene.webp','plant111-wrong.webp','plant111.css','plant111.js','ride114-data.js','ride114-destinations.webp','ride114-rail.webp','ride114-vehicles.webp','ride114.css','ride114.js','share115.css','share115.js','touch112.css','touch112.js','layout113.css','layout113.js','worker-media110.js','worker-media111.js','worker-media114.js','spell116.css','spell116.js','pattern117-data.js','pattern117.js','pattern117.css','pattern117-scenes.webp','pattern117-tokens.webp','pattern117-count.webp','worker-media117.js','math118.css','math118.js','route119-data.js','route119.js','route119.css','route119-scenes.webp','route119-extra.webp','worker-media119.js','draw120.css','work121-data.js','work121.js','work121.css','work121-cue.webp','work121-right.webp','work121-wrong.webp','worker-media121.js','kitchen122-data.js','kitchen122.js','kitchen122.css','kitchen122-cue.webp','kitchen122-right.webp','kitchen122-wrong.webp','kitchen122-extra.webp','kitchen122-plate.webp','worker-media122.js','save123-data.js','save123.js','save123.css','save123-cue.webp','save123-right.webp','save123-wrong.webp','save123-jar.webp','save123-rate.webp','worker-media123.js','sense124-data.js','sense124.js','sense124.css','sense124-cue.webp','sense124-right.webp','sense124-wrong.webp','sense124-correction.webp','worker-media124.js','legacy125.css'];
  for(const f of files){const actual=await (await fetch(url+f+'?verify125='+Date.now(),{cache:'no-store'})).arrayBuffer();const sha=crypto.createHash('sha256').update(Buffer.from(actual)).digest('hex');assert.equal(sha,crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),f)}
  console.log('PUBLIC '+files.length+' exact published files match candidate');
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

  await t.setViewportSize({width:320,height:568});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('odd',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('odd');game.bank16[0]=pool20(catalog16.find(x=>x.id==='odd')).find(q=>q.odd110);render()});
  await t.locator('.odd110answer').filter({has:t.locator('[data-odd-choice="0"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE meaningfully different property decision passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=4;keep20('plant14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('plant14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='plant14')).find(q=>q.plant111?.tag==='unknown-berry-safety');render()});
  await t.locator('.plant111answer').filter({has:t.locator('[data-plant-kind="right"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE plant-use practical safety passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('badanSentuh',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('badanSentuh',true)});
  const body=await t.evaluate(()=>({right:ctx9.demo()[0].dataset.v,min:Math.min(...[...document.querySelectorAll('.hot44point')].map(e=>Math.min(e.getBoundingClientRect().width,e.getBoundingClientRect().height)))}));assert.ok(body.min>=44);await t.locator('.hot44point[data-v="'+body.right+'"]').tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE full-size anatomy touch passed',engine);
  for(const [id,flag] of [['planetKuiz','quiz46'],['land14','mission51']]){
   await t.evaluate(id=>{state=defaults();state.lang='en';p().age=7;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true)},id);
   await t.locator('.'+flag+'observe').tap();assert.ok(await t.locator('.'+flag+'zoom').isVisible());await t.locator('.'+flag+'close').tap();const d=await t.evaluate(()=>ctx9.demo()[0].dataset.v);await t.locator('.'+flag+'stage .answer16[data-v="'+d+'"]').tap();assert.equal(await t.evaluate(()=>game.testPass),true)
  }console.log('PUBLIC OFFLINE space observation plus zoom and mission passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('rideAsing',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideAsing');game.bank16[0]=pool20(catalog16.find(x=>x.id==='rideAsing')).find(q=>q.ride114?.tag==='commuter-train');render()});
  const ride=await t.evaluate(()=>ctx9.demo()[0].dataset.t);await t.locator('.ride114answer[data-t="'+ride+'"]').tap();assert.equal(await t.evaluate(()=>game.testPass),true);assert.ok(await t.locator('.ride114answer[data-t="'+ride+'"] .ride114arrival').isVisible());console.log('PUBLIC OFFLINE realistic vehicle sorting passed',engine);
  await t.setViewportSize({width:667,height:375});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('share10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('share10',true);game.bank16[0]=pool20(catalog16.find(x=>x.id==='share10')).find(q=>q.share47?.i===0);game.at16=game.base17;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(el=>{let r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height]}));assert.ok(points.every(p=>p[2]>=44&&p[3]>=44));await t.mouse.move(points[0][0],points[0][1]);await t.mouse.down();await t.mouse.move(points[1][0],points[1][1],{steps:12});await t.mouse.up();assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.share47done')));console.log('PUBLIC OFFLINE fair-sharing actual transfer passed',engine);

  await t.setViewportSize({width:320,height:568});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=5;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja',true);game.bank16[0]=pool20(catalog16.find(x=>x.id==='eja')).find(q=>q.word20&&!q.eja94);game.at16=game.base17;render()});
  const len=await t.evaluate(()=>game.current17.word20.length);
  for(let i=0;i<len;i++){const d=await t.evaluate(()=>ctx9.demo().map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width,r.height]}));assert.ok(d.every(x=>x[2]>=44&&x[3]>=44));await t.touchscreen.tap(d[0][0],d[0][1])}
  assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE full-size legacy spelling passed',engine);
  await t.setViewportSize({width:667,height:375});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=6;keep20('pattern',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('pattern');game.bank16[0]=pool20(catalog16.find(x=>x.id==='pattern')).find(q=>q.pattern117?.tag==='two-more');render()});
  let value=await t.evaluate(()=>game.current17.pattern117.choices[0]);await t.locator('.pattern117answer').filter({has:t.locator('[data-value="'+value+'"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE exact tactile pattern rule passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=6;keep20('bus14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('bus14',true)});
  const num=await t.evaluate(()=>{const e=ctx9.demo()[0],r=e.getBoundingClientRect();return {v:e.dataset.v,w:r.width,h:r.height}});assert.ok(num.w>=44&&num.h>=44);await t.locator('.math118stage .answer16[data-v="'+num.v+'"]').tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE numeric target geometry passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=7;keep20('rideTeka',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideTeka');game.bank16[0]=pool20(catalog16.find(x=>x.id==='rideTeka')).find(q=>q.route119?.tag==='fewest-equal-segments');render()});
  value=await t.evaluate(()=>game.current17.route119.choices[0].code);await t.locator('.route119answer').filter({has:t.locator('[data-code="'+value+'"]')}).tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE exact route choice passed',engine);
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=6;keep20('bentukLukis',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('bentukLukis',true);game.bank16[0]=pool20(catalog16.find(x=>x.id==='bentukLukis')).find(q=>q.draw63?.tag==='star-outline');render()});
  const strokes=await t.evaluate(()=>{const svg=ctx9.b.querySelector('.draw63svg'),r=svg.getBoundingClientRect();return [...svg.querySelectorAll('.draw63guide')].map(path=>{const l=path.getTotalLength(),n=Math.max(12,Math.ceil(l/2));return Array.from({length:n+1},(_,j)=>{const p=path.getPointAtLength(l*j/n);return [r.left+r.width*p.x/100,r.top+r.height*p.y/100]})})});for(const coords of strokes){await t.mouse.move(...coords[0]);await t.mouse.down();for(const xy of coords.slice(1))await t.mouse.move(...xy);await t.mouse.up()}assert.ok(await t.evaluate(()=>game.testPass));console.log('PUBLIC OFFLINE real finger tracing passed',engine);
  await t.setViewportSize({width:390,height:844});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('shift14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('shift14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='shift14')).find(q=>q.work121?.tag==='classroom');render()});
  const workplace=await t.evaluate(()=>ctx9.demo()[0].dataset.v);await t.locator('.work121answer[data-v="'+workplace+'"]').tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('PUBLIC OFFLINE original workplace picture matching passed',engine);

  await t.setViewportSize({width:320,height:568});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('recipe14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('recipe14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='recipe14')).find(q=>q.kitchen122?.tag==='hand-wash');render()});
  assert.equal(await t.evaluate(()=>game.current17.kitchen122.steps.length),2);
  assert.ok(await t.locator('.kitchen122submit').isDisabled());
  for(let j=0;j<2;j++){const source=t.locator('.kitchen122answer[data-v="correct"]'),target=t.locator('.kitchen122tray');if(j===0){const p=await source.boundingBox(),q=await target.boundingBox();assert.ok(Math.min(p.width,p.height,q.width,q.height)>=44);await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();assert.equal(await t.locator('.kitchen122stage').getAttribute('data-step'),String(j+1));assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17),false)}
  await t.locator('.kitchen122submit').tap();assert.equal(await t.evaluate(()=>game.testPass),true);
  console.log('PUBLIC OFFLINE kitchen multi-item order with explicit submission passed',engine);
  await t.setViewportSize({width:667,height:375});
  await t.evaluate(()=>{state=defaults();state.lang='en';p().age=7;keep20('save14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('save14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='save14')).find(q=>q.save123?.tag==='g90-h30');render()});
  const saved=await t.evaluate(()=>{const r=game.current17.save123;return {goal:r.goal,have:r.have,amount:r.amount,i:+ctx9.demo()[0].dataset.v}});assert.equal(saved.goal-saved.have,saved.amount);
  const saveSource=t.locator('.save123answer').nth(saved.i),saveTarget=t.locator('.save123target');await t.locator('.save123hear').first().tap();assert.equal(await t.evaluate(()=>!!game.testPass),false);await saveSource.dragTo(saveTarget);assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await t.locator('.save123progress').getAttribute('aria-valuenow')),saved.goal);
  console.log('PUBLIC OFFLINE realistic savings goal and exact progress passed',engine);
  const newVoices=await t.evaluate(async()=>{
   const A=new AudioContext(),lines=[kitchen122rows.find(r=>r.tag==='hand-wash').prompt,save123rows.find(r=>r.tag==='school-need').prompt,sense124rows.find(r=>r.tag==='count-knocks').prompt].map(x=>x.split('|'));let bm,en;const out={ms:[],en:[]};
   try{release27();bm=await yatiKerja9(true);for(const line of lines){const x=await bm.speak(normalizeMalay18(line[0])),a=await A.decodeAudioData(await x.blob.arrayBuffer());out.ms.push({time:a.duration,audible:a.getChannelData(0).some(x=>Math.abs(x)>.001)})}bm.close();bm=null;release27();en=await englishModel56();for(const line of lines){const x=await en.speak(line[1]),a=await A.decodeAudioData(x.data);out.en.push({time:a.duration,audible:a.getChannelData(0).some(x=>Math.abs(x)>.001)})}return out}finally{bm?.close();en?.close();release27();await A.close()}
  });assert.ok(Object.values(newVoices).flat().every(v=>v.time>.13&&v.audible));console.log('PUBLIC OFFLINE new kitchen, savings and sensory decoded BM/EN voices',engine,JSON.stringify(newVoices));

  // Exercise every age/language appearance of newly published sensory and compact legacy games.
  await require('./sense124-layout.cjs')(t);
  await require('./layout125-layout.cjs')(t);
  const wave=await t.evaluate(async()=>{const rate=48000,ac=new OfflineAudioContext(1,rate*2,rate);sense124schedule(ac,'knocks',.05);const z=(await ac.startRendering()).getChannelData(0);let count=0,active=false;for(let i=0;i<z.length;i+=480){let s=0;for(let j=i;j<Math.min(z.length,i+480);j++)s+=z[j]*z[j];const now=Math.sqrt(s/480)>.0015;if(now&&!active)count++;active=now}return count});
  assert.equal(wave,3,'three audible knock pulses on published offline origin');
  console.log('PUBLIC OFFLINE sensory example waveform and legacy control geometry passed',engine);
  console.log('PUBLIC voice recovery counters',JSON.stringify(await t.evaluate(()=>voice104stats)));
  await t.goto(url,{waitUntil:'domcontentloaded'});await t.waitForFunction(()=>!!document.querySelector('.status11.ok'),null,{timeout:120000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);assert.deepEqual(errors,[]);
  console.log('PUBLIC OFFLINE relaunch verified',engine)
 }finally{await browser.close();gate?.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
