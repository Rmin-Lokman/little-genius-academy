const engine=process.argv[2],pw=require('playwright'),assert=require('node:assert/strict');
if(engine==='chromium'){require('./numbers25.cjs');require('./visual32.cjs');require('./visual33.cjs');require('./visual34.cjs');require('./answers35.cjs');require('./tumbuh36.cjs')}
(async()=>{
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:engine==="chromium"?{width:820,height:1080}:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage();
  const errors=[];t.on('pageerror',e=>{errors.push(e.message);if(errors.length<5)console.log('page error',e.message,e.stack?.slice(0,340))});
  t.on('console',msg=>{if(['warning','error'].includes(msg.type()))console.log(msg.text().slice(0,165))});
  const url='http://127.0.0.1:8123/';
  await t.addInitScript(()=>{window.seen31=0;navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.pack31)window.seen31=e.data.complete})});
  await t.goto(url+'test22.html');
  await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});
  const reported=await t.evaluate(()=>window.seen31);
  console.log('Offline progress',reported);assert.ok(reported>0);
  const gaps=await t.evaluate(()=>unavailable21());console.log('Missing:',gaps.length,gaps.slice(0,3));assert.equal(gaps.length,0);
  const releaseCheck=await t.evaluate(async()=>{
   const saved=probeWorker45;try{
    probeWorker45=async()=>({release:'lga-v11-play044c',missing:[]});
    const stale=(await unavailable21()).length;
    let attempts=0;
    probeWorker45=async()=>({release:++attempts<3?'lga-v11-play044c':OFFLINE_CACHE});
    await waitForPack31(await navigator.serviceWorker.getRegistration());
    return [stale,OFFLINE_ASSETS.length,attempts]
   }finally{probeWorker45=saved}
  });
  assert.equal(releaseCheck[0],releaseCheck[1]);assert.ok(releaseCheck[2]>=3);
  const updateFlow=await t.evaluate(()=>{
   const was=screen,problem=offlineProblem45,release=updateRelease46;
   try{
    screen='activity';
    const old=newerRelease46('lga-v11-play044c'),same=newerRelease46(OFFLINE_CACHE);
    const next=OFFLINE_CACHE.replace(/play(\d+)[a-z]*$/,(_,n)=>'play'+String(Number(n)+1).padStart(3,'0'));
    const future=announceUpdate46(next);
    return [old,same,future,updateRelease46===next,screen==='activity',offlineProblem45==='new-release']
   }finally{screen=was;offlineProblem45=problem;updateRelease46=release;document.getElementById('toast').style.display='none'}
  });
  assert.deepEqual(updateFlow,[false,false,true,true,true,true]);

  const missingCheck=await t.evaluate(async()=>{
    const cache=await caches.open(OFFLINE_CACHE),f='./pack45-item.webp',saved=await cache.match(f);
    if(!saved)return false;
    try{await cache.delete(f);return (await unavailable21()).includes(f)}
    finally{await cache.put(f,saved)}
  });
  assert.equal(missingCheck,true);assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  console.log('Rejected stale worker; detected and restored missing offline asset');
  await require('./repair48.cjs')(t);
  const fallback=await t.evaluate(async()=>Promise.all(['./deria30.webp','./sahabat36.webp','./daily.bin'].map(async name=>{
   const hit=await caches.match(name),res=await fetch(name,{headers:{'X-Local-Pack':'1'}});
   return !hit&&res.ok&&(await res.arrayBuffer()).byteLength>0
  })));
  assert.deepEqual(fallback,[true,true,true]);
  console.log('Forced CacheStorage quota: three assets recovered from IndexedDB');
  await require('./rescue58-browser.cjs')(t,ctx);
  const server=Number(process.env.TEST_HTTP_PID);assert.ok(server>1);process.kill(server,'SIGTERM');
  for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}
  await assert.rejects(fetch(url));console.log('Offline server disconnected');
  if(engine==='chromium')await ctx.setOffline(true);
  else await ctx.addInitScript(()=>Object.defineProperty(navigator,"onLine",{get:()=>false}));
  await t.click('#run');
  try{await t.waitForFunction(()=>document.querySelector('#result').textContent.includes('END'),null,{timeout:900000})}catch(e){console.log('Audio QA last progress:',(await t.locator('#result').innerText()).slice(-1200));throw e}
  const games=await t.locator('#result').innerText();
  console.log('Game result',games.slice(0,2200));
  await require('./draw63-layout.cjs')(t);
  assert.match(games,/Wide  · Tall *($|\n)/m,'Check the last row of answers');
  assert.ok(!/Wide [^·\n]*ride/.test(games),'Route board overflows horizontally');
  assert.deepEqual(await t.evaluate(()=>[real27.length,little27.length,places28.length,shapes27.length,cycles27.length,odd27.length]),[501,142,40,3600,520,520]);
  assert.deepEqual(await t.evaluate(async()=>Promise.all(['deria','lihat','taste','touch','sound'].map(async k=>{const im=new Image();im.src='./'+k+'30.webp';await im.decode();return im.naturalWidth===im.naturalHeight&&im.naturalWidth>=1000}))),[true,true,true,true,true]);
  assert.equal(await t.evaluate(()=>Object.keys(cue31).length),6);
  const colourArts=await t.evaluate(async()=>Promise.all(atlas32.map(async ([file])=>{const im=new Image();im.src='./'+file+'.webp';await im.decode();return im.naturalWidth===im.naturalHeight&&im.naturalWidth>=1000})));
  assert.equal(colourArts.length,6);assert.ok(colourArts.every(Boolean));
  const lifeArts=await t.evaluate(async()=>Promise.all(atlas33.map(async ([file])=>{const im=new Image();im.src='./'+file+'.webp';await im.decode();return im.naturalWidth===im.naturalHeight&&im.naturalWidth>=1000})));
  assert.equal(lifeArts.length,4);assert.ok(lifeArts.every(Boolean));assert.equal(await t.evaluate(()=>scenes33.size),98);
  const newArts=await t.evaluate(async()=>Promise.all(['kira34',...atlas34.map(x=>x[0]),'sahabat36','adab38','angkasa39','cuaca40-0','cuaca40-1','bentuk41-0','bentuk41-1','bentuk41-2'].map(async file=>{const im=new Image();im.src='./'+file+'.webp';await im.decode();return im.naturalWidth>=1000&&im.naturalWidth===im.naturalHeight})));
  assert.deepEqual(newArts,[true,true,true,true,true,true,true,true,true,true,true]);
  assert.equal(await t.evaluate(()=>scenes38.size),23);
  const manners=await t.evaluate(()=>{
   state=defaults();p().age=6;state.lang='ms';
   const m=catalog16.find(x=>x.id==='world:doa'),q=pool20(m).find(q=>q.fact20==='action:Kongsi pensel warna');
   if(!q||!q.art33)return null;
   game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
   begin17(m.id,true);game.bank16[game.at16-game.base17]=q;game.part16=null;render();
   return [q.art33,document.querySelector('.art33')?.style.backgroundImage.includes('adab38.webp'),option17(q,q.right)[0],!!ctx9.demo()[0]];
  });
  assert.deepEqual(manners,['action:Kongsi pensel warna',true,'Adab baik|Good manners',true]);
  console.log('Offline art colour, real-life and mathematical 3D scenes loaded; school manners question verified');
  // Verify all curated space questions in both languages after severing the server.
  const spaceRender=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en']){
    state=defaults();state.lang=lang;p().age=10;
    for(const m of catalog16.filter(x=>skyGames22.has(x.id))){
     const questions=pool20(m).filter(q=>q.space39);
     game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
     begin17(m.id,true);
     for(const q of questions){
      game.bank16[game.at16-game.base17]=q;game.part16=null;render();
      const c=ctx9.demo()[0],pic=ctx9.b.querySelector('.space39scene .space39art');
      if(!c||!pic||pic.getBoundingClientRect().width<70||!c.textContent.includes(tx9(option17(q,q.right)[0]))||ctx9.b.scrollWidth>ctx9.b.clientWidth+6)invalid.push(m.id+':'+q.space39.key);
      n++;
     }
    }
   }
   return [n,invalid];
  });
  assert.deepEqual(spaceRender,[240,[]]);
  console.log('Offline 240 space question layouts and correct answer buttons verified');
  const weatherRender=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en'])for(const a of [3,10]){
    state=defaults();state.lang=lang;p().age=a;
    const m=catalog16.find(x=>x.id==='weather10'),questions=pool20(m).filter(q=>q.weather40);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
    begin17(m.id,true);
    for(const q of questions){
     game.bank16[game.at16-game.base17]=q;game.part16=null;render();
     const correct=ctx9.demo()[0],pic=ctx9.b.querySelector('.weather40art'),speakers=[...ctx9.b.querySelectorAll('.hear40')];
     const choices=[...ctx9.b.querySelectorAll('.answer16')],prior=game.at16;
     if(!correct||!pic||pic.getBoundingClientRect().width<65||!correct.textContent.includes(tx9(option17(q,q.right)[0]))||speakers.length!==choices.length||speakers.length!==(a<5?2:3)||ctx9.b.scrollWidth>ctx9.b.clientWidth+6)invalid.push(lang+':'+a+':'+q.weather40.key);
     speakers[0]?.click();
     if(game.at16!==prior||ctx9.miss||game.testPass)invalid.push('speaker counted as answer');
     n++;
    }
   }
   return [n,invalid];
  });
  assert.deepEqual(weatherRender,[120,[]]);
  console.log('Offline 120 weather question layouts and non-scoring audio choice controls verified');
  const shapesRendered=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en'])for(const a of [2,10]){
    state=defaults();state.lang=lang;p().age=a;
    for(const m of catalog16.filter(x=>shape41games.has(x.id)&&x.min<=a)){
     const questions=pool20(m).filter(q=>q.shape41);
     game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
     begin17(m.id,true);
     for(const q of questions){
      game.bank16[game.at16-game.base17]=q;game.part16=null;render();
      const correct=ctx9.demo()[0],pic=ctx9.b.querySelector('.space39scene .shape41art'),speakers=[...ctx9.b.querySelectorAll('.hear40')];
      const choices=[...ctx9.b.querySelectorAll('.answer16')],prior=game.at16;
      if(!correct||!pic||pic.getBoundingClientRect().width<80||!correct.textContent.includes(tx9(option17(q,q.right)[0]))||speakers.length!==choices.length||speakers.length!==(a<5?2:3)||ctx9.b.scrollWidth>ctx9.b.clientWidth+6||choices.some(el=>el.getBoundingClientRect().width<44||el.getBoundingClientRect().height<44))invalid.push(lang+':'+a+':'+q.shape41.tag);
      if(a===2&&choices.some(el=>!el.querySelector('.shape41glyph,.shape41art')))invalid.push('missing toddler visual '+q.shape41.tag);
      speakers[0]?.click();
      if(game.at16!==prior||ctx9.miss||game.testPass)invalid.push('speaker counted as answer');
      n++;
     }
    }
   }
   return [n,invalid];
  });
  assert.deepEqual(shapesRendered,[0,[]]);
  console.log('Offline: retired geometry prompts absent; shape72 replacement tested in complete layout suite');
  // Full offline render of all new animal-care situations and curated real bird calls.
  const careRendered=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en'])for(const a of [3,10]){
    state=defaults();state.lang=lang;p().age=a;
    const m=catalog16.find(x=>x.id==='animal14'),questions=pool20(m).filter(q=>q.care42);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
    begin17(m.id,true);
    for(const q of questions){
     game.bank16[game.at16-game.base17]=q;game.part16=null;render();
     const right=ctx9.demo()[0],pic=ctx9.b.querySelector('.care42art'),speakers=[...ctx9.b.querySelectorAll('.hear42')];
     const choices=[...ctx9.b.querySelectorAll('.answer16')],prior=game.at16;
     if(!right||!pic||pic.getBoundingClientRect().width<70||!right.textContent.includes(tx9(option17(q,q.right)[0]))||speakers.length!==choices.length||speakers.length!==(a<5?2:3)||ctx9.b.scrollWidth>ctx9.b.clientWidth+6||choices.some(el=>el.getBoundingClientRect().width<44||el.getBoundingClientRect().height<44))invalid.push(lang+':'+a+':'+q.care42.tag);
     speakers[0]?.click();
     if(game.at16!==prior||ctx9.miss||game.testPass)invalid.push('speaker scored');
     n++;
    }
   }
   return [n,invalid]
  });
  assert.deepEqual(careRendered,[66,[]]);
  const soundRendered=await t.evaluate(async()=>{
   const n=[],invalid=[];
   for(const lang of ['ms','en'])for(const a of [3,7]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);const m=catalog16.find(x=>x.id==='faunaBunyi');keep20(m.id,[]);const questions=book19(m).bank16.filter(q=>bird42.has(q.species22));if(questions.length!==bird42rows.filter(r=>r[1]<=a).length)invalid.push('age gate '+a);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
    for(const q of questions){
     game.bank16[game.at16-game.base17]=q;game.part16=null;render();
     const right=ctx9.demo()[0],choices=[...ctx9.b.querySelectorAll('.answer16')],speakers=[...ctx9.b.querySelectorAll('.hear42')];
     const info=hearing42.get(q.right),prior=game.at16;
     if(!right||right.getAttribute('aria-label')!==tx9(info.label)||speakers.length!==choices.length||ctx9.b.scrollWidth>ctx9.b.clientWidth+6||choices.some(el=>el.getBoundingClientRect().width<44||el.getBoundingClientRect().height<44))invalid.push(lang+':'+a+':'+q.species22);
     for(const img of choices.flatMap(el=>[...el.querySelectorAll('[data-bird]')])){await photo22(img);if(!img.classList.contains('ready22'))invalid.push('missing '+img.dataset.bird)}
     speakers[0]?.click();if(game.at16!==prior||ctx9.miss||game.testPass)invalid.push('speaker scored');
     n.push(q.species22)
    }
   }
   return [n.length,invalid]
  });
  assert.deepEqual(soundRendered,[42,[]]);
  const careAtlas=await t.evaluate(async()=>{const im=new Image();im.src='./haiwan42.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});
  assert.deepEqual(careAtlas,[1250,1250]);
  console.log('Offline 66 animal-care layouts, 42 bird call layouts, photo packs and non-scoring audio controls verified');
  await require('./layout44.cjs')(t);
  await require('./pack45-layout.cjs')(t);
  await require('./quiz46-layout.cjs')(t);
  await require('./share47-layout.cjs')(t);
  await require('./odd49-layout.cjs')(t);
  await require('./mission51-layout.cjs')(t);
  await require('./produce52-layout.cjs')(t);
  await require('./market53-layout.cjs')(t);
  await require('./ride55-layout.cjs')(t);
  await require('./spatial57-layout.cjs')(t);
  await require('./colour58-layout.cjs')(t);
  await require('./pack59-layout.cjs')(t);
  await require('./young60-layout.cjs')(t);
  await require('./foot78-layout.cjs')(t);
  await require('./body75-layout.cjs')(t);
  await require('./sense74-layout.cjs')(t);
  await require('./blocks73-layout.cjs')(t);
  await require('./shape72-layout.cjs')(t);
  await require('./solid71-layout.cjs')(t);
  await require('./memory70-layout.cjs')(t);
  await require('./maze69-layout.cjs')(t);
  await require('./puzzle68-layout.cjs')(t);
  await require('./science65-layout.cjs')(t);
  await require('./body64-layout.cjs')(t);
  await require('./shape62-layout.cjs')(t);
  await require('./colour61-layout.cjs')(t);
  // Explicitly exercise the corrected planting card in both engines without
  // altering actual user profiles. The test page uses isolated state.
  const corrected=await t.evaluate(()=>{
   state=defaults();p().age=6;state.lang='ms';let m=catalog16.find(x=>x.id==='plant14');
   const source=pool20(m).find(potQuestion35);
   game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
   begin17('plant14',true);game.bank16[game.at16-game.base17]=source;game.part16=null;render();
   const el=ctx9.demo()[0],wrong=[...document.querySelectorAll('.answer16')].find(v=>v!==el);
   const label=el.querySelector('.caption17')?.textContent;
   wrong.click();
   return [option17(source,source.right)[0],source.opts.length,label,ctx9.miss,!!game.testPass];
  });
  assert.deepEqual(corrected,['pasu tanaman|pot',3,'pasu tanaman',1,false]);
  const clockAudio=await t.evaluate(()=>{
   state=defaults();p().age=10;state.lang='en';
   const m=catalog16.find(x=>x.id==='jam'),q=pool20(m).find(q=>q.clock91?.kind==='time'&&q.clock91.target===125);
   if(!q)throw new Error('Clock time bank must include 2:05');
   return option17(q,q.right);
  });
  assert.deepEqual(clockAudio,['dua|two','|oh','lima|five']);
  console.log('Corrected planting and clock prompts work offline');

  await t.evaluate(()=>ridesAlbum26());
  await t.waitForFunction(()=>document.querySelector('.photos26 .photo26')?.style.backgroundImage.includes('blob:'));
  await t.click('.photos26 [data-right]');
  await t.waitForFunction(()=>document.querySelector('.photos26 .photo26')?.style.backgroundImage.includes('blob:'));
  await t.click('.photos26 [data-x]');
  console.log('Offline photo album ok');
  await t.click('#testaudio');
  let result='',lastAudio='',audioDeadline=Date.now()+60*60*1000,lastAudioProgress=Date.now();
  while(Date.now()<audioDeadline){
    result=await t.locator('#result').innerText();
    if(result!==lastAudio){console.log('Offline audio progress',result.slice(-320));lastAudio=result;lastAudioProgress=Date.now()}
    if(Date.now()-lastAudioProgress>5*60*1000)throw Error('Offline audio stalled for five minutes: '+result.slice(-1600));
    if(result.includes('END'))break;
    await new Promise(r=>setTimeout(r,10000));
  }
  assert.match(result,/\bEND\b/,'Audio suite did not finish: '+result.slice(-2000));
  console.log(result.slice(0,280),result.slice(-90));
  await t.goto(url,{timeout:60000});
  console.log('Offline state',await t.evaluate(async()=>[!!navigator.serviceWorker.controller,(await unavailable21()).length]));
  await t.waitForFunction(()=>!!document.querySelector('.status11.ok,.status11.failed'),null,{timeout:180000});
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
  assert.match(games,/\b0 errors /);assert.match(result,/English 384 preserved \/ 100 generated/);const bm=result.match(/\bBM (\d+) \/ (\d+)/),spatial=result.match(/Spatial English (\d+) \/ (\d+)/);assert.ok(bm&&+bm[1]===+bm[2]&&+bm[1]>=900);assert.ok(spatial&&+spatial[1]===+spatial[2]&&+spatial[1]===await t.evaluate(()=>spatial57English.size));const colour=result.match(/Colour English (\d+) \/ (\d+)/);assert.ok(colour&&+colour[1]===+colour[2]&&+colour[1]===await t.evaluate(()=>colour58English.size));const pack=result.match(/Pack English (\d+) \/ (\d+)/);assert.ok(pack&&+pack[1]===+pack[2]&&+pack[1]===await t.evaluate(()=>pack59English.size));const young=result.match(/Young English (\d+) \/ (\d+)/);assert.ok(young&&+young[1]===+young[2]&&+young[1]===await t.evaluate(()=>young60English.size));const colour61=result.match(/Daily colour English (\d+) \/ (\d+)/);assert.ok(colour61&&+colour61[1]===+colour61[2]&&+colour61[1]===await t.evaluate(()=>colour61English.size));const sh=result.match(/Shape English (\d+) \/ (\d+)/);assert.ok(sh&&+sh[1]===+sh[2]&&+sh[1]===await t.evaluate(()=>shape62English.size));const bodyMatch=result.match(/Body English (\d+) \/ (\d+)/);assert.ok(bodyMatch&&+bodyMatch[1]===+bodyMatch[2]&&+bodyMatch[1]===await t.evaluate(()=>body64English.size));const scienceMatch=result.match(/Science English (\d+) \/ (\d+)/);assert.ok(scienceMatch&&+scienceMatch[1]===+scienceMatch[2]&&+scienceMatch[1]===await t.evaluate(()=>science65English.size));const dr=result.match(/Draw English (\d+) \/ (\d+)/);assert.ok(dr&&+dr[1]===+dr[2]&&+dr[1]===await t.evaluate(()=>draw63English.size));const puzzleMatch=result.match(/Puzzle English (\d+) \/ (\d+)/);assert.ok(puzzleMatch&&+puzzleMatch[1]===+puzzleMatch[2]&&+puzzleMatch[1]===await t.evaluate(()=>puzzle68English.size));const mazeMatch=result.match(/Maze English (\d+) \/ (\d+)/);assert.ok(mazeMatch&&+mazeMatch[1]===+mazeMatch[2]&&+mazeMatch[1]===await t.evaluate(()=>maze69English.size));const memoryMatch=result.match(/Memory English (\d+) \/ (\d+)/);assert.ok(memoryMatch&&+memoryMatch[1]===+memoryMatch[2]&&+memoryMatch[1]===await t.evaluate(()=>memory70English.size));const solidMatch=result.match(/Solid English (\d+) \/ (\d+)/);assert.ok(solidMatch&&+solidMatch[1]===+solidMatch[2]&&+solidMatch[1]===await t.evaluate(()=>solid71English.size));const geo72Match=result.match(/Geometry72 English (\d+) \/ (\d+)/);assert.ok(geo72Match&&+geo72Match[1]===+geo72Match[2]&&+geo72Match[1]===await t.evaluate(()=>shape72English.size));const block73Match=result.match(/Blocks73 English (\d+) \/ (\d+)/);assert.ok(block73Match&&+block73Match[1]===+block73Match[2]&&+block73Match[1]===await t.evaluate(()=>blocks73English.size));const sense74Match=result.match(/Sense74 English (\d+) \/ (\d+)/);assert.ok(sense74Match&&+sense74Match[1]===+sense74Match[2]&&+sense74Match[1]===await t.evaluate(()=>sense74English.size));const body75Match=result.match(/Body75 English (\d+) \/ (\d+)/);assert.ok(body75Match&&+body75Match[1]===+body75Match[2]&&+body75Match[1]===await t.evaluate(()=>body75English.size));const jar76Match=result.match(/Jar76 English (\d+) \/ (\d+)/);assert.ok(jar76Match&&+jar76Match[1]===+jar76Match[2]&&+jar76Match[1]===await t.evaluate(()=>jar76English.size));const wau77Match=result.match(/Wau77 English (\d+) \/ (\d+)/);assert.ok(wau77Match&&+wau77Match[1]===+wau77Match[2]&&+wau77Match[1]===await t.evaluate(()=>wau77English.size));const foot78Match=result.match(/Foot78 English (\d+) \/ (\d+)/);assert.ok(foot78Match&&+foot78Match[1]===+foot78Match[2]&&+foot78Match[1]===await t.evaluate(()=>foot78English.size));const paint79Match=result.match(/Paint79 English (\d+) \/ (\d+)/);assert.ok(paint79Match&&+paint79Match[1]===+paint79Match[2]&&+paint79Match[1]===await t.evaluate(()=>paint79English.size));const pop80Match=result.match(/Pop80 English (\d+) \/ (\d+)/);assert.ok(pop80Match&&+pop80Match[1]===+pop80Match[2]&&+pop80Match[1]===await t.evaluate(()=>pop80English.size));const science83Match=result.match(/Science83 English (\d+) \/ (\d+)/);assert.ok(science83Match&&+science83Match[1]===+science83Match[2]&&+science83Match[1]===await t.evaluate(()=>science83English.size));const pack84Match=result.match(/Pack84 English (\d+) \/ (\d+)/);assert.ok(pack84Match&&+pack84Match[1]===+pack84Match[2]&&+pack84Match[1]===await t.evaluate(()=>pack84English.size));const shape85Match=result.match(/Shape85 English (\d+) \/ (\d+)/);assert.ok(shape85Match&&+shape85Match[1]===+shape85Match[2]&&+shape85Match[1]===await t.evaluate(()=>shape85English.size));const sense86Match=result.match(/Sense86 English (\d+) \/ (\d+)/);assert.ok(sense86Match&&+sense86Match[1]===+sense86Match[2]&&+sense86Match[1]===await t.evaluate(()=>sense86English.size));const float89Match=result.match(/Float89 English (\d+) \/ (\d+)/);assert.ok(float89Match&&+float89Match[1]===+float89Match[2]&&+float89Match[1]===await t.evaluate(()=>float89English.size));const clock91Match=result.match(/Clock91 English (\d+) \/ (\d+)/);assert.ok(clock91Match&&+clock91Match[1]===+clock91Match[2]&&+clock91Match[1]===await t.evaluate(()=>clock91English.size));const kerja93Match=result.match(/Kerja93 English (\d+) \/ (\d+)/);assert.ok(kerja93Match&&+kerja93Match[1]===+kerja93Match[2]&&+kerja93Match[1]===await t.evaluate(()=>kerja93English.size));const eja94Match=result.match(/Eja94 English (\d+) \/ (\d+)/);assert.ok(eja94Match&&+eja94Match[1]===+eja94Match[2]&&+eja94Match[1]===await t.evaluate(()=>eja94English.size));const animal95Match=result.match(/Animal95 English (\d+) \/ (\d+)/);assert.ok(animal95Match&&+animal95Match[1]===+animal95Match[2]&&+animal95Match[1]===await t.evaluate(()=>animal95English.size));const weather96Match=result.match(/Weather96 English (\d+) \/ (\d+)/);assert.ok(weather96Match&&+weather96Match[1]===+weather96Match[2]&&+weather96Match[1]===await t.evaluate(()=>weather96English.size));const count97Match=result.match(/Count97 English (\d+) \/ (\d+)/);assert.ok(count97Match&&+count97Match[1]===+count97Match[2]&&+count97Match[1]===await t.evaluate(()=>count97English.size));const box98Match=result.match(/Box98 English (\d+) \/ (\d+)/);assert.ok(box98Match&&+box98Match[1]===+box98Match[2]&&+box98Match[1]===await t.evaluate(()=>box98English.size));const pair99Match=result.match(/Pair99 English (\d+) \/ (\d+)/);assert.ok(pair99Match&&+pair99Match[1]===+pair99Match[2]&&+pair99Match[1]===await t.evaluate(()=>pair99English.size));const listen100Match=result.match(/Listen100 English (\d+) \/ (\d+)/);assert.ok(listen100Match&&+listen100Match[1]===+listen100Match[2]&&+listen100Match[1]===await t.evaluate(()=>listen100English.size));const pay101Match=result.match(/Pay101 English (\d+) \/ (\d+)/);assert.ok(pay101Match&&+pay101Match[1]===+pay101Match[2]&&+pay101Match[1]===await t.evaluate(()=>pay101English.size));const train102Match=result.match(/Train102 English (\d+) \/ (\d+)/);assert.ok(train102Match&&+train102Match[1]===+train102Match[2]&&+train102Match[1]===await t.evaluate(()=>train102English.size));const help105Match=result.match(/Help105 English (\d+) \/ (\d+)/);assert.ok(help105Match&&+help105Match[1]===+help105Match[2]&&+help105Match[1]===await t.evaluate(()=>help105English.size));const missing107Match=result.match(/Missing107 English (\d+) \/ (\d+)/);assert.ok(missing107Match&&+missing107Match[1]===+missing107Match[2]&&+missing107Match[1]===await t.evaluate(()=>missing107English.size));const twin108Match=result.match(/Twin108 English (\d+) \/ (\d+)/);assert.ok(twin108Match&&+twin108Match[1]===+twin108Match[2]&&+twin108Match[1]===await t.evaluate(()=>twin108English.size));const shadow109Match=result.match(/Shadow109 English (\d+) \/ (\d+)/);assert.ok(shadow109Match&&+shadow109Match[1]===+shadow109Match[2]&&+shadow109Match[1]===await t.evaluate(()=>shadow109English.size));const odd110Match=result.match(/Odd110 English (\d+) \/ (\d+)/);assert.ok(odd110Match&&+odd110Match[1]===+odd110Match[2]&&+odd110Match[1]===await t.evaluate(()=>odd110English.size));const plant111Match=result.match(/Plant111 English (\d+) \/ (\d+)/);assert.ok(plant111Match&&+plant111Match[1]===+plant111Match[2]&&+plant111Match[1]===await t.evaluate(()=>plant111English.size));const ride114Match=result.match(/Ride114 English (\d+) \/ (\d+)/);assert.ok(ride114Match&&+ride114Match[1]===+ride114Match[2]&&+ride114Match[1]===await t.evaluate(()=>ride114English.size));const pattern117Match=result.match(/Pattern117 English (\d+) \/ (\d+)/);assert.ok(pattern117Match&&+pattern117Match[1]===+pattern117Match[2]&&+pattern117Match[1]===await t.evaluate(()=>pattern117English.size));const route119Match=result.match(/Route119 English (\d+) \/ (\d+)/);assert.ok(route119Match&&+route119Match[1]===+route119Match[2]&&+route119Match[1]===await t.evaluate(()=>route119English.size));const work121Match=result.match(/Work121 English (\d+) \/ (\d+)/);assert.ok(work121Match&&+work121Match[1]===+work121Match[2]&&+work121Match[1]===await t.evaluate(()=>work121English.size));const kitchen122Match=result.match(/Kitchen122 English (\d+) \/ (\d+)/);assert.ok(kitchen122Match&&+kitchen122Match[1]===+kitchen122Match[2]&&+kitchen122Match[1]===await t.evaluate(()=>kitchen122English.size));const save123Match=result.match(/Save123 English (\d+) \/ (\d+)/);assert.ok(save123Match&&+save123Match[1]===+save123Match[2]&&+save123Match[1]===await t.evaluate(()=>save123English.size));const sense124Match=result.match(/Sense124 English (\d+) \/ (\d+)/);assert.ok(sense124Match&&+sense124Match[1]===+sense124Match[2]&&+sense124Match[1]===await t.evaluate(()=>sense124English.size));const lantern127Match=result.match(/Lantern127 English (\d+) \/ (\d+)/);assert.ok(lantern127Match&&+lantern127Match[1]===+lantern127Match[2]&&+lantern127Match[1]===await t.evaluate(()=>lantern127English.size));const match128Match=result.match(/Match128 English (\d+) \/ (\d+)/);assert.ok(match128Match&&+match128Match[1]===+match128Match[2]&&+match128Match[1]===await t.evaluate(()=>match128English.size));const body131Match=result.match(/Body131 English (\d+) \/ (\d+)/);assert.ok(body131Match&&+body131Match[1]===+body131Match[2]&&+body131Match[1]===await t.evaluate(()=>body131English.size));const crayon132Match=result.match(/Crayon132 English (\d+) \/ (\d+)/);assert.ok(crayon132Match&&+crayon132Match[1]===+crayon132Match[2]&&+crayon132Match[1]===await t.evaluate(()=>crayon132English.size));assert.match(result,/vehicles 500/);assert.match(result,/photos 500/);assert.doesNotMatch(result,/Error|error |errors \["/);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
