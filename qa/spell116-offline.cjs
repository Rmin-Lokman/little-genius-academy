const assert=require('node:assert/strict'),fs=require('node:fs'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/';
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('Page error',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');for(let i=0;i<30;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>win9.toString().includes('game.testPass=true')&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  await t.evaluate(()=>{for(const e of [...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)])e.style.display='none';window.scrollTo(0,0)});
  const all=[];
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await t.evaluate(async()=>{
    let n=0,solved=0,min=Infinity,maxBottom=0,sceneMin=Infinity,fail=[],words=new Set();const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
    const m=catalog16.find(x=>x.id==='eja');
    for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
     state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja',true);
     const bank=book19(m).bank16.filter(q=>q.word20&&!q.eja94);
     for(const q of bank){
      const key=lang+'/'+(a<7?'guided':'independent')+'/'+q.word20;if(words.has(key))continue;words.add(key);
      game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
      const root=ctx9.b.querySelector('.spell116stage');if(!root){fail.push([a,lang,q.word20,'missing legacy board']);continue}
      const scene=root.querySelector('.eja94scene'),speaker=scene.querySelector('.play18'),slots=[...root.querySelectorAll('[data-t]')],keys=[...root.querySelectorAll('[data-v]')],all=[scene,...slots,...keys],errors=[];
      const measurements=all.map(rect),touch=[...slots,...keys,speaker].map(rect);
      min=Math.min(min,...touch.map(x=>Math.min(x.width,x.height)));sceneMin=Math.min(sceneMin,rect(scene).width);maxBottom=Math.max(maxBottom,...measurements.map(x=>x.bottom));
      if(touch.some(x=>Math.min(x.width,x.height)<43.9)||measurements.some(x=>x.bottom>innerHeight+3||x.top<0||x.left<0||x.right>innerWidth+3))errors.push(['clip or tiny',measurements.map(x=>[x.x,x.y,x.width,x.height,x.bottom].map(Math.round)),innerHeight]);
      if(measurements.some((x,i)=>measurements.slice(i+1).some(y=>overlap(x,y))))errors.push('overlap');
      if(slots.length!==q.word20.length||keys.length!==slots.length||document.documentElement.scrollWidth>innerWidth+3)errors.push('length or overflow');
      if(a>=7&&voiceOn9()&&slots.some(e=>e.textContent))errors.push('answer exposed');
      if(innerWidth===667){
       scene.click();if(game.testPass||ctx9.miss)errors.push('hear scores');
       const wrong=keys.find(x=>x.textContent!==q.word20[0].toUpperCase());if(wrong){wrong.click();if(ctx9.miss!==1||game.testPass)errors.push('wrong accepted')}
       for(let i=0;i<q.word20.length;i++){const pair=ctx9.demo();if(!pair?.[0]||pair[0].textContent!==q.word20[i].toUpperCase()){errors.push('wrong demo');break}pair[0].click()}
       if(!game.testPass||game.at16!==game.base17+1||slots.map(x=>x.textContent).join('')!==q.word20.toUpperCase()||!reads20('eja').includes(identity17(m,q)))errors.push('wrong finish/history');solved++;
      }
      if(errors.length)fail.push([a,lang,q.word20,errors]);n++;if(n%35===0)await new Promise(r=>setTimeout(r,0))
     }
    }
    return {n,solved,min,sceneMin,maxBottom,fail}
   });all.push(r);console.log('SPELL116',JSON.stringify({v,n:r.n,solved:r.solved,min:r.min,sceneMin:r.sceneMin,maxBottom:r.maxBottom,failCount:r.fail.length,examples:r.fail.slice(0,8)}));assert.ok(r.n>300);assert.equal(r.fail.length,0);
   if(v.width===320||v.width===667){
    await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=10;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja',true);const q=pool20(catalog16.find(m=>m.id==='eja')).filter(q=>q.word20&&!q.eja94).sort((a,b)=>b.word20.length-a.word20.length)[0];game.bank16[0]=q;game.at16=game.base17;render()});
    const b=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=16000)console.log('SPELL116_IMAGE '+v.width+' '+(i/16000)+' '+b.slice(i,i+16000))
   }
  }
  await t.setViewportSize({width:667,height:375});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=5;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja',true);game.bank16[0]=pool20(catalog16.find(m=>m.id==='eja')).find(q=>q.word20&&!q.eja94);game.at16=game.base17;render()});
  const length=await t.evaluate(()=>game.current17.word20.length);
  for(let i=0;i<length;i++){
   const pair=await t.evaluate(()=>ctx9.demo().map(e=>{let r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
   if(i===0){await t.mouse.move(...pair[0]);await t.mouse.down();await t.mouse.move(...pair[1],{steps:12});await t.mouse.up()}else await t.touchscreen.tap(...pair[0])
  }
  assert.ok(await t.evaluate(()=>game.testPass));assert.deepEqual(errors,[]);console.log('SPELL116 REAL DRAG AND TOUCH OFFLINE PASS',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
