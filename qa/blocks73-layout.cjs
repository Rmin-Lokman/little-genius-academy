const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.blocks73Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of blocks73Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minOption=Infinity,minListen=Infinity;
  const id='blocks14',m=catalog16.find(x=>x.id===id),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const [a,lang] of [[3,'ms'],[4,'en'],[5,'ms'],[6,'en'],[8,'ms']]){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.blocks73?.min===a);if(!all)rows=[rows[0],rows[Math.floor(rows.length/2)],rows.at(-1)].filter((q,i,ar)=>ar.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,root=ctx9.b.querySelector('.blocks73stage'),target=root.querySelector('.blocks73target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.blocks73answer')],speakers=[...root.querySelectorAll('.blocks73listen')],right=ctx9.demo()[0],key=identity17(m,q),rect=e=>e.getBoundingClientRect(),mr=rect(meter);
    const min=Math.min(...opts.map(e=>Math.min(rect(e).width,rect(e).height))),hear=Math.min(...speakers.map(e=>Math.min(rect(e).width,rect(e).height)));minOption=Math.min(minOption,min);minListen=Math.min(minListen,hear);
    if([target,...opts,...speakers].some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<72||hear<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,q.blocks73.i,'layout',min,hear,Math.round(rect(target).bottom),innerHeight]);
    for(const el of [target,...opts]){const art=el.querySelector('.blocks73art'),s=art.dataset.model,p=blocks73cells(s),cells=[...art.querySelectorAll('.blocks73cell')],r=rect(art);
     if(cells.length!==p.length||cells.some(x=>rect(x).top<r.top-1||rect(x).bottom>r.bottom+2||rect(x).left<r.left-1||rect(x).right>r.right+2||Math.abs(rect(x).width-rect(x).height)>3))fail.push([a,q.blocks73.i,'geometry/clipping',s,Math.round(r.width),Math.round(r.height),cells.map(x=>[Math.round(rect(x).width),Math.round(rect(x).height)])]);
    }
    if(right.querySelector('.blocks73art').dataset.model!==q.blocks73.s||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)fail.push([a,q.blocks73.i,'answer/audio']);
    target.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,q.blocks73.i,'listen scored']);
    opts.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,q.blocks73.i,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('blocks73complete')||!reads20(id).includes(key))fail.push([a,q.blocks73.i,'finish/history']);
    count++;if(count%30===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minOption,minListen,fail:fail.slice(0,30),failureCount:fail.length};
 },all);
 try{
  let r=await test(true);console.log('Blocks73 full layouts',JSON.stringify(r));assert.equal(r.failureCount,0);assert.equal(r.count,1662);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(viewport);r=await test(false);console.log('Blocks73 compact layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0)}
  for(const [a,idx,v] of [[3,0,{width:390,height:844}],[6,50,{width:390,height:844}],[8,1200,{width:820,height:1080}],[8,1500,{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({a,idx})=>{state=defaults();state.lang='ms';p().age=a;keep20('blocks14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('blocks14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='blocks14')).find(q=>q.blocks73?.i===idx);render()},{a,idx});
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('BLOCKS73_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.blocks73answer').nth(i),target=t.locator('.blocks73target');
   if(a===6){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Blocks73 real drag, tap, audio-only controls and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of blocks73Hidden)e.style.display=v;delete window.blocks73Hidden;game=null;screen='hub'})}
};
