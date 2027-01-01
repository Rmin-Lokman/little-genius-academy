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
    let n=0,moves=0,wrong=0,fail=[],minTouch=Infinity,minArt=Infinity,maxBottom=0;const rect=e=>e.getBoundingClientRect(),form=r=>[r.x,r.y,r.width,r.height,r.bottom].map(x=>Math.round(x*10)/10),overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2;
    for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
     state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);store17('enrich36.'+active,false);const id='share10',m=catalog16.find(m=>m.id===id);keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
     const qs=book19(m).bank16.filter(q=>q.share47);
     for(const q of qs){
      game.bank16[0]=q;game.at16=game.base17;game.i=0;game.testPass=false;game.part16=null;render();const root=ctx9.b.querySelector('.share47stage'),plates=[...root.querySelectorAll('.share47plate')],reserve=root.querySelector('.share47reserve'),scene=root.querySelector('.share47-scene'),cue=root.querySelector('.share47cue'),read=()=>[+reserve.querySelector('.share47number').textContent,...plates.map(el=>+el.querySelector('.share47number').textContent)],errs=[],initial=read(),total=initial.reduce((a,b)=>a+b,0),goal=q.share47.size,orig=game.at16;
      const geometry=()=>{
       const ars=rect(scene);minArt=Math.min(ars.width,ars.height,minArt);if(Math.min(ars.width,ars.height)<69.9)errs.push('scene small:'+form(ars));
       const visible=[cue,...plates,...root.querySelectorAll('.share47take:not([hidden])')];
       for(const b of visible){const r=rect(b);minTouch=Math.min(r.width,r.height,minTouch);maxBottom=Math.max(r.bottom,maxBottom);if(Math.min(r.width,r.height)<43.99||r.top<0||r.left<0||r.bottom>innerHeight+4||r.right>innerWidth+3)errs.push('small or off-screen:'+b.className+':'+form(r));if(b.classList.contains('share47plate')&&(b.scrollHeight>b.clientHeight+3||b.scrollWidth>b.clientWidth+3))errs.push('plate clipping')}
       if(innerHeight<=620)for(let i=0;i<visible.length;i++)for(let j=i+1;j<visible.length;j++)if(overlap(rect(visible[i]),rect(visible[j])))errs.push('overlap:'+visible[i].className+':'+visible[j].className)
      };geometry();
      if(JSON.stringify(initial)!==JSON.stringify([q.share47.reserve,...q.share47.counts]))errs.push('initial count');
      const [source]=ctx9.demo(),bad=plates.find((el,i)=>i!==Number(source.dataset.v)&&initial[i+1]>=goal);
      if(bad){source.click();bad.click();wrong++;if(ctx9.miss!==1||game.testPass||game.at16!==orig||JSON.stringify(read())!==JSON.stringify(initial))errs.push('wrong transfer')}
      let k=0;while(!game.testPass&&k<12){
       const [src,dest]=ctx9.demo();if(!src||!dest||src.hidden){errs.push('no source');break}const before=read(),p=src.dataset.v==='reserve'?0:Number(src.dataset.v)+1,d=Number(dest.dataset.t)+1,expected=before.slice();expected[p]--;expected[d]++;src.click();if(game.testPass||game.at16!==orig||JSON.stringify(read())!==JSON.stringify(before))errs.push('early score');dest.click();const after=read();if(JSON.stringify(after)!==JSON.stringify(expected)||after.reduce((a,b)=>a+b,0)!==total)errs.push('wrong count');if(!game.testPass){if(game.at16!==orig)errs.push('early mark');geometry()}moves++;k++
      }
      if(!game.testPass||game.at16!==orig+1||read()[0]!==0||read().slice(1).some(x=>x!==goal))errs.push('incorrect finish');
      if(errs.length)fail.push({a,lang,id:q.fact20,errs:[...new Set(errs)].slice(0,8)});n++;if(n%40===0)await new Promise(r=>setTimeout(r,0))
     }
    }return {n,moves,wrong,fail,minTouch,minArt,maxBottom}
   });console.log('SHARE115',JSON.stringify({v,n:result.n,moves:result.moves,wrong:result.wrong,minTouch:result.minTouch,minArt:result.minArt,maxBottom:result.maxBottom,failCount:result.fail.length,examples:result.fail.slice(0,10)}));all.push(result);
   if(v.width===320||v.width===667){await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=6;keep20('share10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('share10',true);game.bank16[0]=pool20(catalog16.find(m=>m.id==='share10')).find(q=>q.share47?.i===24);game.at16=game.base17;render()});const b=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=16000)console.log('SHARE115_IMAGE '+v.width+' '+(i/16000)+' '+b.slice(i,i+16000))}
  }
  assert.ok(all.every(r=>r.n===326&&r.moves>r.n&&r.wrong>0));assert.deepEqual(all.map(r=>r.fail.length),[0,0,0,0,0]);
  await t.setViewportSize({width:667,height:375});
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('share10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('share10',true);const q=pool20(catalog16.find(x=>x.id==='share10')).find(q=>q.share47?.i===0);game.bank16[0]=q;game.at16=game.base17;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(el=>{let r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.share47done')));
  console.log('SHARE115 realistic offline item transfer and persistent history PASS',engine);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
