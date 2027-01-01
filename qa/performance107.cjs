const assert=require('node:assert/strict'),fs=require('node:fs'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/';
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message.slice(0,200));console.log('Page error',e.message.slice(0,200))});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);assert.ok(pid>1);process.kill(pid,'SIGTERM');for(let i=0;i<30;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>win9.toString().includes('game.testPass=true')&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  await t.evaluate(()=>{for(const e of [...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)])e.style.display='none';window.scrollTo(0,0)});
  const all=[];
  for(const v of [{width:390,height:844},{width:320,height:568},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const rows=await t.evaluate(async()=>{
    const results=[],R=el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height,r.bottom,r.right].map(x=>Math.round(x*10)/10)};
    for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
     state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);store17('enrich36.'+active,false);
     for(const m of catalog16.filter(m=>m.min<=a)){
      keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;const row={id:m.id,age:a,lang};
      try{
       const start=performance.now();begin17(m.id,true);
       const b=ctx9?.b;if(!game||!b)throw Error('no game or board');
       const demo=ctx9.demo?.()||[],controls=demo.filter(e=>e?.isConnected&&typeof e.getBoundingClientRect==='function');
       const boxes=controls.map(R);const board=R(b),rendered=performance.now()-start;row.ms=Math.round(rendered*10)/10;row.kind=game.current17?.type||game.eng||'';row.total=game.total17;row.boxes=boxes;row.board=board;row.scrollWidth=document.documentElement.scrollWidth;row.demoCount=controls.length;
       row.flags=[];if(!controls.length)row.flags.push('no-demo-element');if(boxes.some(r=>r[2]<1||r[3]<1))row.flags.push('invisible');if(boxes.some(r=>r[2]>0&&r[3]>0&&Math.min(r[2],r[3])<44))row.flags.push('small-first-action');if(boxes.some(r=>r[0]<-2||r[1]<-2||r[4]>innerHeight+4||r[5]>innerWidth+3))row.flags.push('outside-first-action');if(row.scrollWidth>innerWidth+3)row.flags.push('horizontal-overflow');if(row.ms>250)row.flags.push('over-250ms');
      }catch(e){row.error=e.message.slice(0,200);row.flags=['startup-error']}
      results.push(row);
      if(results.length%25===0)await new Promise(r=>setTimeout(r,0))
     }
    }return results
   });assert.equal(rows.length,1534);all.push({viewport:v,rows});const counts={};for(const r of rows)for(const f of r.flags)counts[f]=(counts[f]||0)+1;const times=rows.filter(r=>Number.isFinite(r.ms)).map(r=>r.ms).sort((a,b)=>a-b);console.log('AUDIT PERFORMANCE',JSON.stringify({engine,viewport:v,banks:rows.length,concepts:new Set(rows.map(r=>r.id)).size,flags:counts,p50:times[Math.floor(times.length*.5)],p95:times[Math.floor(times.length*.95)],max:times.at(-1),slowest:rows.filter(r=>r.ms!==undefined).sort((a,b)=>b.ms-a.ms).slice(0,8).map(({id,age,lang,ms,kind})=>({id,age,lang,ms,kind})),examples:rows.filter(r=>r.flags.some(f=>f!=='over-250ms')).slice(0,10).map(({id,age,lang,flags,boxes,error})=>({id,age,lang,flags,boxes,error}))}))
  }
  fs.writeFileSync('clone/performance107-'+engine+'.json',JSON.stringify({release:'lga-v11-play107',engine,notes:'First-action geometry and synchronous render including bank preparation, in headless mobile-shaped browser after origin shutdown. This is diagnostic screening; not a physical iPhone/iPad benchmark, frame-rate test, or exhaustive layout/correctness certification. Small SVG internals may be intentional; each flagged game needs review.',pageErrors:errors,all}));
  console.log('AUDIT COMPLETE',engine,all.length*1534,'first-action cases')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
