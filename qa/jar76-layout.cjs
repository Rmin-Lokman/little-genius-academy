const assert=require('node:assert/strict');
module.exports=async t=>{
 const orig=t.viewportSize();
 await t.evaluate(()=>{window.jar76Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of jar76Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minOption=Infinity,minListen=Infinity;
  const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const m=catalog16.find(x=>x.id==='balang'),id=m.id;
  for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.jar76);
   if(!all||a!==10){const groups={};for(const q of rows){const r=q.jar76,key=r.op+'-'+r.unit;const group=groups[key]??=[];group.push(q)}rows=Object.values(groups).flatMap(group=>[group[0],group[Math.floor(group.length/2)],group.at(-1)].filter((q,i,arr)=>arr.indexOf(q)===i))}
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.jar76,root=ctx9.b.querySelector('.jar76stage'),target=root.querySelector('.jar76target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.jar76answer')],speakers=[...root.querySelectorAll('.jar76hear')],right=ctx9.demo()[0],key=identity17(m,q),rect=e=>e.getBoundingClientRect(),mr=rect(meter);
    const min=Math.min(...opts.map(e=>Math.min(rect(e).width,rect(e).height))),hear=Math.min(...speakers.map(e=>Math.min(rect(e).width,rect(e).height)));minOption=Math.min(minOption,min);minListen=Math.min(minListen,hear);
    if([target,...opts,...speakers].some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<72||hear<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,jar76id(r),'layout',min,hear,Math.round(rect(target).bottom),innerHeight]);
    for(const el of opts){const label=el.querySelector('b'),v=el.querySelector('.jar76measure'),or=rect(el),lr=rect(label);if(lr.bottom>or.bottom+1||lr.left<or.left-1||lr.right>or.right+1||rect(v).bottom>lr.top+2||rect(v).height<28)fail.push([a,lang,jar76id(r),'label/graphic',label.textContent,rect(v).height])}
    const jars=[...target.querySelectorAll('.jar76measure')];if(jars.length!==(r.op==='total'?2:1)||jars.some(v=>rect(v).width<35||rect(v).height<60||rect(v).bottom>rect(target).bottom+2))fail.push([a,lang,jar76id(r),'cue',jars.map(v=>[rect(v).width,rect(v).height])]);
    if(+right.querySelector('.jar76choice').dataset.volume!==r.answer||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)fail.push([a,lang,jar76id(r),'answer/audio']);
    target.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,jar76id(r),'listen scored']);
    opts.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,jar76id(r),'wrong accepted']);
    right.click();const goal=r.op==='total'?r.answer:r.y;
    if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('jar76complete')||!reads20(id).includes(key)||jars[0].style.getPropertyValue('--level')!==jar76pct(goal,r.cap)+'%'||r.op==='total'&&jars[1].style.getPropertyValue('--level')!=='0%')fail.push([a,lang,jar76id(r),'finish/history/water']);
    count++;if(count%50===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minOption,minListen,fail:fail.slice(0,30),failureCount:fail.length};
 },all);
 try{
  let r=await test(true);console.log('Jar76 full layouts',JSON.stringify(r));assert.equal(r.failureCount,0);assert.ok(r.count>3400);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(viewport);r=await test(false);console.log('Jar76 compact layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0)}
  for(const [a,op,x,y,u,v] of [[3,'fill',1,3,'cup',{width:390,height:844}],[5,'remove',7,3,'cup',{width:390,height:844}],[6,'total',8,12,'cup',{width:820,height:1080}],[9,'fill',30,80,'ml',{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({a,op,x,y,u})=>{state=defaults();state.lang='ms';p().age=a;keep20('balang',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('balang');game.bank16[0]=pool20(catalog16.find(x=>x.id==='balang')).find(q=>q.jar76?.op===op&&q.jar76.x===x&&q.jar76.y===y&&q.jar76.unit===u);render()},{a,op,x,y,u});
   await t.waitForTimeout(150);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('JAR76_IMAGE '+op+'-'+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const idx=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.jar76answer').nth(idx),target=t.locator('.jar76target');
   if(a===5){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:12});await t.mouse.up()}else await source.tap();assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Jar76 real pour, tap, drag, history and volume conservation PASS');
 }finally{await t.setViewportSize(orig);await t.evaluate(()=>{for(const [e,v] of jar76Hidden)e.style.display=v;delete window.jar76Hidden;game=null;screen='hub'})}
};
