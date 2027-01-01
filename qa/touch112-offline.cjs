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
   await t.setViewportSize(v);const result=await t.evaluate(async()=>{
    let n=0,fail=[],minTouch=Infinity,minBoard=Infinity,maxBottom=0;const rect=e=>e.getBoundingClientRect(),form=r=>[r.x,r.y,r.width,r.height,r.bottom].map(x=>Math.round(x*10)/10);
    for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
     state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);store17('enrich36.'+active,false);const id='badanSentuh',m=catalog16.find(m=>m.id===id);keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
     const qs=book19(m).bank16.filter(q=>q.hot44);
     for(const q of qs){
      game.bank16[0]=q;game.at16=game.base17;game.i=0;game.testPass=false;game.part16=null;render();const root=ctx9.b.querySelector('.hot44stage'),board=root?.querySelector('.hot44board'),buttons=[...(root?.querySelectorAll('.hot44point')||[])],right=ctx9.demo()?.[0],errs=[];
      if(!board||!right||!buttons.includes(right)||right.getAttribute('aria-label')!==tx9(option17(q,q.right)[0]))errs.push('board or answer');
      if(board){const r=rect(board);minBoard=Math.min(minBoard,r.width,r.height);if(Math.min(r.width,r.height)<191)errs.push('small board');}
      for(const b of buttons){const r=rect(b);minTouch=Math.min(minTouch,r.width,r.height);maxBottom=Math.max(r.bottom,maxBottom);if(Math.min(r.width,r.height)<44-.1||r.left<0||r.top<0||r.right>innerWidth+3||r.bottom>innerHeight+3)errs.push('size/bounds:'+form(r))}
      for(let i=0;i<buttons.length;i++)for(let j=i+1;j<buttons.length;j++){const x=rect(buttons[i]),y=rect(buttons[j]);if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)errs.push('overlap')}
      if(errs.length)fail.push({a,lang,id:q.fact20,errs,board:board&&form(rect(board)),stage:root&&form(rect(root)),prompt:tx9(q.voice[0])});n++;
      if(n%60===0)await new Promise(r=>setTimeout(r,0));
     }
    }return {n,fail,minTouch,minBoard,maxBottom}
   });console.log('TOUCH112',JSON.stringify({v,n:result.n,minTouch:result.minTouch,minBoard:result.minBoard,maxBottom:result.maxBottom,failCount:result.fail.length,examples:result.fail.slice(0,10)}));all.push(result);
   // save actual small screen image in chunks for review
   if(v.width===320||v.width===667){await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('badanSentuh',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('badanSentuh',true)});const b=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=16000)console.log('TOUCH112_IMAGE '+v.width+' '+(i/16000)+' '+b.slice(i,i+16000))}
  }
  assert.ok(all.every(r=>r.n>100));assert.deepEqual(all.map(r=>r.fail.length),[0,0,0,0,0]);
  // Real user touch, not merely element.click(), and persistent history.
  await t.setViewportSize({width:320,height:568});
  for(const lang of ['ms','en']){
   const q=await t.evaluate(lang=>{state=defaults();state.lang=lang;p().age=3;keep20('badanSentuh',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('badanSentuh',true);const q=game.current17;return {key:identity17(catalog16.find(m=>m.id==='badanSentuh'),q),right:ctx9.demo()[0].getAttribute('data-v'),at:game.at16}},lang);
   const bad=t.locator('.hot44point').filter({hasNot:t.locator('[data-v="'+q.right+'"]')});const opts=await t.locator('.hot44point').count();assert.ok(opts>=2);await t.locator('.hot44point:not([data-v="'+q.right+'"])').first().tap();assert.equal(await t.evaluate(()=>ctx9.miss),1);assert.equal(await t.evaluate(()=>game.at16),q.at);
   await t.locator('.hot44point[data-v="'+q.right+'"]').tap();assert.equal(await t.evaluate(()=>game.at16),q.at+1);assert.ok(await t.evaluate(key=>reads20('badanSentuh').includes(key),q.key));
  }
  console.log('TOUCH112 realistic offline touch and history PASS',engine);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
