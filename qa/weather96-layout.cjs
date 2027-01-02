const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.weather96Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of weather96Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minOption=Infinity,minListen=Infinity;
  const overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const id of ['weather10'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
   const m=catalog16.find(x=>x.id===id);if(a<m.min)continue;
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.weather96);if(!rows.length)continue;if(!all)rows=[rows[0],rows.at(-1)].filter((q,i,arr)=>arr.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,root=ctx9.b.querySelector('.weather96stage'),target=root.querySelector('.weather96target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.weather96answer')],speakers=[...root.querySelectorAll('.weather96listen')],right=ctx9.demo()[0],key=identity17(m,q),rect=e=>e.getBoundingClientRect(),mr=rect(meter);
    const min=Math.min(...opts.map(e=>Math.min(rect(e).width,rect(e).height))),hear=Math.min(...speakers.map(e=>Math.min(rect(e).width,rect(e).height)));minOption=Math.min(minOption,min);minListen=Math.min(minListen,hear);
    if([target,...opts,...speakers].some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<72||hear<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([id,a,lang,q.weather96.tag,'layout',min,hear,Math.round(rect(target).bottom),innerHeight]);
    for(const el of opts){const label=el.querySelector('.weather96choice > b'),r=rect(el),lr=rect(label),sym=el.querySelector('.weather96art');if(lr.bottom>r.bottom+1||lr.left<r.left-1||lr.right>r.right+1||(sym&&((sym!==label&&overlap(rect(sym),lr))||Math.min(rect(sym).width,rect(sym).height)<35)))fail.push([id,a,lang,q.weather96.tag,'label/graphic',label.textContent])}
    for(const el of opts){const art=el.querySelector('.weather96optart,.weather96wrongart');if(art){const n=+art.dataset.art%25,cs=getComputedStyle(art);if(cs.backgroundSize!=='600% 600%'||cs.backgroundPosition!==((2+n%5*24)+'% '+(2+Math.floor(n/5)*24)+'%'))fail.push([id,a,lang,q.weather96.tag,'unequal optical crop',cs.backgroundSize,cs.backgroundPosition])}}
    const cue=target.querySelector('.weather96art');if(!cue||rect(cue).width<75||rect(cue).height<75||rect(cue).bottom>rect(target).bottom+2)fail.push([id,a,lang,q.weather96.tag,'cue',cue?{w:rect(cue).width,h:rect(cue).height,b:rect(cue).bottom,t:rect(target).bottom}:null]);
    if(right.getAttribute('aria-label')!==tx9(q.weather96.answer)||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)fail.push([id,a,lang,q.weather96.tag,'answer/audio']);
    target.click();speakers[0].click();if(!target.classList.contains('weather96preview'))fail.push([id,a,lang,q.weather96.tag,'observation animation']);if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([id,a,lang,q.weather96.tag,'listen scored']);
    opts.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([id,a,lang,q.weather96.tag,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('weather96complete')||!reads20(id).includes(key)||root.querySelector('.weather96result').hidden||root.querySelector('.weather96result [data-art]')?.dataset.art!==String(q.weather96.artRight))fail.push([id,a,lang,q.weather96.tag,'finish/history',{passed:g.testPass,at:g.at16,base:g.base17,complete:root.classList.contains('weather96complete'),history:reads20(id).includes(key),gameId:g.id,age:age(),wrong:ctx9.miss,busy:busy9,expected:right.dataset.v}]);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minOption,minListen,fail:fail.slice(0,30),failureCount:fail.length,types:Object.fromEntries([...new Set(fail.map(x=>x[4]))].map(k=>[k,{count:fail.filter(x=>x[4]===k).length,examples:fail.filter(x=>x[4]===k).slice(0,3)}]))};
 },all);
 try{
  let r=await test(true);console.log('Weather96 full layouts',JSON.stringify(r));assert.equal(r.failureCount,0);assert.ok(r.count>=160);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080},{width:1024,height:768},{width:1180,height:820},{width:834,height:1194}]){await t.setViewportSize(viewport);r=await test(true);console.log('Weather96 compact layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0)}
  for(const [id,a,tag,v] of [['weather10',4,'gutter',{width:390,height:844}],['weather10',5,'infiltration',{width:390,height:844}],['weather10',7,'temperature-rise',{width:820,height:1080}],['weather10',9,'wind-origin',{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({id,a,tag})=>{state=defaults();state.lang='ms';p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.weather96?.tag===tag);render()},{id,a,tag});
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('KERJA93_IMAGE '+id+'-'+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.weather96answer').nth(i),target=t.locator('.weather96target');
   if(a===5){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Weather96 real drag, tap, audio-only controls and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of weather96Hidden)e.style.display=v;delete window.weather96Hidden;game=null;screen='hub'})}
};
