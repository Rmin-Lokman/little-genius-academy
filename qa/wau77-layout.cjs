const assert=require('node:assert/strict');
module.exports=async t=>{
 const orig=t.viewportSize();
 await t.evaluate(()=>{window.wau77Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of wau77Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minOption=Infinity,minListen=Infinity;
  const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const m=catalog16.find(x=>x.id==='wau'),id=m.id;
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.wau77);
   if(!all||a!==10){const groups={};for(const q of rows){const r=q.wau77,key=String(r.step)+'-'+String(r.down);const group=groups[key]??=[];group.push(q)}rows=Object.values(groups).flatMap(group=>[group[0],group[Math.floor(group.length/2)],group.at(-1)].filter((q,i,arr)=>arr.indexOf(q)===i))}
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.wau77,root=ctx9.b.querySelector('.wau77stage'),target=root.querySelector('.wau77target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.wau77answer')],speakers=[...root.querySelectorAll('.wau77hear')],right=ctx9.demo()[0],key=identity17(m,q),rect=e=>e.getBoundingClientRect(),mr=rect(meter);
    const min=Math.min(...opts.map(e=>Math.min(rect(e).width,rect(e).height))),hear=Math.min(...speakers.map(e=>Math.min(rect(e).width,rect(e).height)));minOption=Math.min(minOption,min);minListen=Math.min(minListen,hear);
    if([target,...opts,...speakers].some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<72||hear<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,wau77id(r),'layout',min,hear,Math.round(rect(target).bottom),innerHeight]);
    for(const el of opts){const label=el.querySelector('b'),v=el.querySelector('.wau77cloth'),or=rect(el),lr=rect(label);if(lr.bottom>or.bottom+1||lr.left<or.left-1||lr.right>or.right+1||rect(v).height<45)fail.push([a,lang,wau77id(r),'label/graphic',label.textContent,rect(v).height])}
    const jars=[...target.querySelectorAll('.wau77cloth')];if(jars.length!==4||jars.some(v=>rect(v).width<35||rect(v).height<60||rect(v).bottom>rect(target).bottom+2))fail.push([a,lang,wau77id(r),'cue',jars.map(v=>[rect(v).width,rect(v).height])]);
    if(+right.querySelector('.wau77piece').dataset.kite!==r.answer||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)fail.push([a,lang,wau77id(r),'answer/audio']);
    target.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,wau77id(r),'listen scored']);
    opts.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,wau77id(r),'wrong accepted']);
    right.click();
    if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('wau77complete')||!reads20(id).includes(key)||target.querySelector('.wau77gap')||target.querySelectorAll('.wau77cloth b')[r.gap].textContent!==String(r.answer))fail.push([a,lang,wau77id(r),'finish/history/water']);
    count++;if(count%50===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minOption,minListen,fail:fail.slice(0,30),failureCount:fail.length};
 },all);
 try{
  let r=await test(true);console.log('Wau77 full layouts',JSON.stringify(r));assert.equal(r.failureCount,0);assert.ok(r.count>2500);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(viewport);r=await test(false);console.log('Wau77 compact layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0)}
  for(const [a,start,step,v] of [[4,2,1,{width:390,height:844}],[5,4,2,{width:390,height:844}],[7,54,7,{width:820,height:1080}],[9,100,10,{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({a,start,step})=>{state=defaults();state.lang='ms';p().age=a;keep20('wau',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('wau');game.bank16[0]=pool20(catalog16.find(x=>x.id==='wau')).find(q=>q.wau77?.start===start&&q.wau77.step===step);render()},{a,start,step});
   await t.waitForTimeout(150);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('WAU77_IMAGE '+start+'-'+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const idx=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.wau77answer').nth(idx),target=t.locator('.wau77target');
   if(a===5){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:12});await t.mouse.up()}else await source.tap();assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Wau77 real kite placement, tap, drag, history and sequence PASS');
 }finally{await t.setViewportSize(orig);await t.evaluate(()=>{for(const [e,v] of wau77Hidden)e.style.display=v;delete window.wau77Hidden;game=null;screen='hub'})}
};
