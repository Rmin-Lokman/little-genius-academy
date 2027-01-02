const assert=require('node:assert/strict'),pw=require('playwright');
(async()=>{
 const engine=process.argv[2],url='http://127.0.0.1:8123/';
 for(let i=0;i<100;i++){try{await fetch(url);break}catch{await new Promise(r=>setTimeout(r,100))}}
 const browser=await pw[engine].launch({headless:true});
 try{
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));
  const t=await ctx.newPage(),errors=[];t.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
  await t.goto(url+'test22.html');await t.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready});
  await t.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:180000});assert.equal((await t.evaluate(()=>unavailable21())).length,0);
  const pid=Number(process.env.TEST_HTTP_PID);process.kill(pid,'SIGTERM');for(let i=0;i<20;i++){try{await fetch(url);await new Promise(r=>setTimeout(r,100))}catch{break}}await assert.rejects(fetch(url));
  if(engine==='chromium')await ctx.setOffline(true);else await ctx.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>false}));
  await t.goto(url+'test22.html');await t.waitForFunction(()=>win9.toString().includes('game.testPass=true')&&window.realSay56!==say9&&!!navigator.serviceWorker.controller,null,{timeout:60000});
  const result=await t.evaluate(async()=>{
   const clean=s=>String(s||'').normalize('NFKC').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
   const token=(v,lang)=>{if(typeof v!=='string'||!v)return null;if(v.startsWith('♪'))return {kind:'recording',value:v.slice(1)};const bm=lang==='ms'||v.startsWith('~')||v.endsWith('|');const text=v.startsWith('~')?v.slice(1):(v.split('|')[bm?0:1]||'');return clean(text)?{kind:bm?'ms':'en',value:text}:null};
   const known=new Set([...Object.keys(BUNYI9),...local22.map(x=>x[0]),...flock22.map(x=>x[0])]),out={},fail=[],examples={};
   for(const id of ['faunaCari','faunaBunyi','faunaPadan','animal14','blocks'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
    const m=catalog16.find(x=>x.id===id);if(a<m.min)continue;
    state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
    const bank=book19(m).bank16,rows=bank.filter(q=>!((clean(prompt30(m,q))+'|'+(q.voice||[]).map(tx9).map(clean).join('/')).replace(/[|/]/g,'')));
    const summary=out[id]??={reportedEmpty:0,hasActualRuntimeAudio:0,actualRecordingTokens:0,textTokens:0,missing:0,bankCount:0};summary.bankCount++;
    for(const q of rows){
     game.at16=game.base17;game.testPass=false;game.i=0;game.part16=null;game.bank16[0]=q;render();summary.reportedEmpty++;
     const raw=ctx9.voice||[],actual=raw.map(v=>token(v,lang)).filter(Boolean),recordings=actual.filter(v=>v.kind==='recording'),texts=actual.filter(v=>v.kind!=='recording');
     const invalid=recordings.filter(v=>!known.has(v.value));if(!actual.length||invalid.length){summary.missing++;if(fail.length<50)fail.push({id,lang,a,type:q.type,fact:q.fact20,raw,invalid})}else summary.hasActualRuntimeAudio++;
     summary.actualRecordingTokens+=recordings.length;summary.textTokens+=texts.length;
     const k=id+'|'+lang+'|'+q.type;if(!examples[k])examples[k]={id,lang,a,type:q.type,fact:q.fact20,raw,actual};
     if(summary.reportedEmpty%100===0)await new Promise(r=>setTimeout(r,0))
    }
   }
   return {out,fail,examples};
  });
  console.log('Runtime speech audit previously empty banks',JSON.stringify(result));assert.deepEqual(result.fail,[]);assert.ok(Object.values(result.out).every(x=>x.reportedEmpty===x.hasActualRuntimeAudio));assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});