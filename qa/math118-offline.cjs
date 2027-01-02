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
  const moved=await t.evaluate(()=>typeof save123limited==='function'&&save123limited('save14'));
  const legacyIds=['numKenal','tambah','tolak','tambahBaris','bus14','lazim+','change12','calc','times','division',...(!moved?['save14']:[])].sort();
  const all=[];
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await t.evaluate(async()=>{
    let n=0,solved=0,skip=0,min=Infinity,maxBottom=0,fail=[],ids={};const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>2,number=v=>Number(String(v).replace(/^RM\s*/,'')),numeric=q=>q.opts?.every(v=>/^(?:RM\s*)?\d+(?:\.\d+)?$/.test(String(v)));
    for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
     for(const m of catalog16.filter(m=>math118ids.has(m.id)&&m.min<=a)){
      state=defaults();state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);store17('enrich36.'+active,false);keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
      const bank=book19(m).bank16.filter(numeric);
      const ordered=bank.slice().sort((x,y)=>{const mag=q=>Math.max(...(String(q.fact20).match(/\d+/g)||[]).map(Number),number(q.right),0);return mag(x)-mag(y)});
      const picks=new Map();for(const kind of new Set(ordered.map(q=>q.type))){const group=ordered.filter(q=>q.type===kind);for(let k=0;k<=10;k++){const q=group[Math.floor((group.length-1)*k/10)];if(q)picks.set(identity17(m,q),q)}}
      for(const q of picks.values()){
       game.at16=game.base17;game.testPass=false;game.i=0;game.part16=null;game.bank16[0]=q;render();
       const root=ctx9.b.querySelector('.math118stage');if(!root){skip++;continue}
       const cue=root.querySelector('.cue16'),buttons=[...root.querySelectorAll('.answer16')],demo=ctx9.demo?.()?.[0],meter=root.querySelector('.meter16'),errs=[];
       if(!cue||buttons.length<2||!demo||!buttons.includes(demo))errs.push('missing cue or answer');
       else {
        const boxes=[cue,meter,...buttons].map(rect),controls=[cue,...buttons].map(rect);
        min=Math.min(min,...controls.map(x=>Math.min(x.width,x.height)));maxBottom=Math.max(maxBottom,...boxes.map(x=>x.bottom));
        if(controls.some(x=>Math.min(x.width,x.height)<43.9)||boxes.some(x=>x.bottom>innerHeight+3||x.top<0||x.left<0||x.right>innerWidth+3))errs.push(['clip or tiny',boxes.map(x=>[x.x,x.y,x.width,x.height,x.bottom].map(Math.round)),innerHeight]);
        if(boxes.some((x,i)=>boxes.slice(i+1).some(y=>overlap(x,y))))errs.push('overlap');
        if(document.documentElement.scrollWidth>innerWidth+3||cue.scrollWidth>cue.clientWidth+5)errs.push('overflow');
        if(number(game.lastChoices17[+demo.dataset.v])!==number(q.right))errs.push('demo mismatch');
        const model=mat34(m,q);
        if(model){let expected=null;const {kind,a,b,n}=model;if(kind==='add')expected=a+b;else if(kind==='sub')expected=a-b;else if(kind==='product17')expected=a*b;else if(kind==='share')expected=a/b;else if(kind==='bus')expected=a-b+n;else if(kind==='missing')expected=b-a;else if(kind==='quantity')expected=n;
         if(expected!==null&&expected!==number(q.right))errs.push(['numeric answer mismatch',expected,q.right]);if(!cue.querySelector('.mathCue34'))errs.push('model missing');
         const parts=[...cue.querySelectorAll('.amount34,.equation34,.stop34,.block34,.item34')].filter(e=>e.getBoundingClientRect().width>0);
         const cr=rect(cue);if(parts.some(e=>{let x=rect(e);return x.bottom>cr.bottom+2||x.right>cr.right+2||x.left<cr.left-2||x.top<cr.top-2}))errs.push('math illustration clipped');
        }
        if(innerWidth===667){const at=game.at16,key=identity17(m,q);buttons.find(e=>e!==demo)?.click();if(ctx9.miss!==1||game.at16!==at||game.testPass)errs.push('wrong scored');demo.click();if(game.at16!==at+1||!game.testPass||!reads20(m.id).includes(key))errs.push('correct/history');solved++}
       }
       if(errs.length)fail.push([m.id,a,lang,q.fact20,q.type,errs]);n++;ids[m.id]=(ids[m.id]||0)+1;if(n%36===0)await new Promise(r=>setTimeout(r,0))
      }
     }
    }
    return {n,solved,skip,min,maxBottom,ids,fail}
   });all.push(r);console.log('MATH118',JSON.stringify({v,n:r.n,solved:r.solved,skip:r.skip,min:r.min,maxBottom:r.maxBottom,ids:r.ids,failCount:r.fail.length,examples:r.fail.slice(0,16)}));assert.ok(r.n>=300);
   if([320,667].includes(v.width)){
    await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=6;keep20('bus14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('bus14',true);const m=catalog16.find(m=>m.id==='bus14');game.bank16[0]=pool20(m).find(q=>q.type==='q18n16'&&q.fact20==='bus:9.4.2')||book19(m).bank16.find(q=>q.type==='q18n16');game.at16=game.base17;game.part16=null;render()});
    const b=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=16000)console.log('MATH118_IMAGE '+v.width+' '+(i/16000)+' '+b.slice(i,i+16000))
   }
  }
  assert.deepEqual(all.map(r=>r.fail.length),[0,0,0,0,0]);for(const r of all)assert.deepEqual(Object.keys(r.ids).sort(),legacyIds);
  await t.setViewportSize({width:667,height:375});
  for(const id of ['tambah','bus14','save14','numKenal','change12']){
   await t.evaluate(({id,moved})=>{state=defaults();state.lang='ms';const m=catalog16.find(m=>m.id===id);p().age=id==='save14'&&moved?7:Math.max(6,m.min);keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
    if(id==='save14'&&moved){const q=pool20(m).find(q=>q.save123?.tag==='g90-h30');if(!q)throw Error('Missing migrated savings challenge');game.bank16[0]=q;game.at16=game.base17;game.part16=null;render()}
   },{id,moved});
   const d=await t.evaluate(()=>ctx9.demo()[0].dataset.v);
   if(id==='save14'&&moved){
    const nums=await t.evaluate(()=>{const r=game.current17.save123;return [r.goal,r.have,r.amount]});assert.equal(nums[0]-nums[1],nums[2]);assert.equal(+(await t.locator('.save123progress').getAttribute('aria-valuenow')),nums[1]);
    await t.locator('.save123answer[data-v="'+d+'"]').tap();assert.equal(+(await t.locator('.save123progress').getAttribute('aria-valuenow')),nums[0]);console.log('MATH118 migrated savings goal explicitly verified',nums);
   }else await t.locator('.math118stage .answer16[data-v="'+d+'"]').tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  assert.deepEqual(errors,[]);console.log('MATH118 REAL TOUCH OFFLINE PASS',engine)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
