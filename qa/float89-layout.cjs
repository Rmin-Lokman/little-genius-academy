const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.float89Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of float89Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minOption=Infinity,minListen=Infinity;
  const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const id of ['float'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
   const m=catalog16.find(x=>x.id===id);if(a<m.min)continue;
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.float89);if(!rows.length)continue;if(!all)rows=[rows[0],rows.at(-1)].filter((q,i,arr)=>arr.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,root=ctx9.b.querySelector('.float89stage'),target=root.querySelector('.float89target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.float89answer')],speakers=[...root.querySelectorAll('.float89listen')],right=ctx9.demo()[0],key=identity17(m,q),rect=e=>e.getBoundingClientRect(),mr=rect(meter);
    const min=Math.min(...opts.map(e=>Math.min(rect(e).width,rect(e).height))),hear=Math.min(...speakers.map(e=>Math.min(rect(e).width,rect(e).height)));minOption=Math.min(minOption,min);minListen=Math.min(minListen,hear);
    if([target,...opts,...speakers].some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<72||hear<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([id,a,lang,q.float89.tag,'layout',min,hear,Math.round(rect(target).bottom),innerHeight]);
    for(const el of opts){const label=el.querySelector('b'),r=rect(el),lr=rect(label),sym=el.querySelector('.float89art');if(lr.bottom>r.bottom+1||lr.left<r.left-1||lr.right>r.right+1||(sym&&rect(sym).bottom>lr.top+2))fail.push([id,a,lang,q.float89.tag,'label/graphic',label.textContent])}
    const cue=target.querySelector('.float89art');if(!cue||rect(cue).width<60||rect(cue).height<60||rect(cue).bottom>rect(target).bottom+2)fail.push([id,a,lang,q.float89.tag,'cue',cue?{w:rect(cue).width,h:rect(cue).height,b:rect(cue).bottom,t:rect(target).bottom}:null]);
    if(right.getAttribute('aria-label')!==tx9(q.float89.answer)||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)fail.push([id,a,lang,q.float89.tag,'answer/audio']);
    target.click();if(float89previews[q.float89.tag]&&target.dataset.tested!=='yes')fail.push([id,a,lang,q.float89.tag,'missing test preview']);speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([id,a,lang,q.float89.tag,'listen scored']);
    opts.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([id,a,lang,q.float89.tag,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('float89complete')||!reads20(id).includes(key)||root.querySelector('.float89result').hidden||root.querySelector('.float89result [data-art]')?.dataset.art!==String(q.float89.artRight))fail.push([id,a,lang,q.float89.tag,'finish/history',{passed:g.testPass,at:g.at16,base:g.base17,complete:root.classList.contains('float89complete'),history:reads20(id).includes(key),gameId:g.id,age:age(),wrong:ctx9.miss,busy:busy9,expected:right.dataset.v}]);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minOption,minListen,fail:fail.slice(0,30),failureCount:fail.length,types:Object.fromEntries([...new Set(fail.map(x=>x[4]))].map(k=>[k,{count:fail.filter(x=>x[4]===k).length,examples:fail.filter(x=>x[4]===k).slice(0,3)}]))};
 },all);
 try{
  let r=await test(true);console.log('Float89 full layouts',JSON.stringify(r));assert.equal(r.failureCount,0);assert.equal(r.count,214);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(viewport);r=await test(true);console.log('Float89 compact layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0)}
  for(const [id,a,tag,v] of [['float',5,'clay-boat',{width:390,height:844}],['float',5,'sinker',{width:390,height:844}],['float',8,'orange-peel',{width:820,height:1080}],['float',10,'neutral',{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({id,a,tag})=>{state=defaults();state.lang='ms';p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.float89?.tag===tag);render()},{id,a,tag});
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('FLOAT89_IMAGE '+id+'-'+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(tag==='clay-boat'||tag==='neutral'){const before=await t.evaluate(()=>[game.at16,!!game.testPass,ctx9.miss]);await t.locator('.float89target').tap();await t.waitForFunction(()=>document.querySelector('.float89target')?.dataset.tested==='yes');assert.deepEqual(await t.evaluate(()=>[game.at16,!!game.testPass,ctx9.miss]),before)}
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.float89answer').nth(i),target=t.locator('.float89target');
   if(tag==='sinker'){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Float89 real drag, tap, audio-only controls and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of float89Hidden)e.style.display=v;delete window.float89Hidden;game=null;screen='hub'})}
};
