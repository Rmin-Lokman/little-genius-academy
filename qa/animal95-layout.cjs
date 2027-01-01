const assert=require('node:assert/strict');
module.exports=async t=>{
 const natural=t.viewportSize();
 await t.evaluate(()=>{localStorage.setItem('voice9','1');window.animal95Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of animal95Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minTouch=Infinity,minPic=Infinity,minRadio=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='faunaBunyi');
  for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   let rows=book19(m).bank16;
   if(!all&&a>=8)rows=rows.filter(q=>animal95index.has(q.voice[0].slice(1))||bird42.has(q.species22)).concat(rows.filter(q=>!animal95index.has(q.voice[0].slice(1))).sort((a,b)=>tx9(hearing42.get(b.right).label).length-tx9(hearing42.get(a.right).label).length).slice(0,25)).filter((q,i,arr)=>arr.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const root=ctx9.b.querySelector('.animal95stage'),radio=root.querySelector('.animal95radio'),options=[...root.querySelectorAll('.animal95answer')],speakers=[...root.querySelectorAll('.animal95listen')],right=ctx9.demo()[0],key=identity17(m,q),g=game;
    const min=Math.min(...options.concat(speakers).map(e=>Math.min(rect(e).width,rect(e).height))),pics=options.map(x=>x.querySelector('.animal95picture'));minTouch=Math.min(minTouch,min);minPic=Math.min(minPic,...pics.map(x=>Math.min(rect(x).width,rect(x).height)));minRadio=Math.min(minRadio,rect(radio).width);
    const play=radio.querySelector('.animal95play'),playStyle=getComputedStyle(play,'::before');if(parseFloat(playStyle.borderLeftWidth)<15||rect(play).width<35)fail.push([a,lang,q.voice[0],'missing visible play marker']);const clipped=[radio,...options,...speakers].filter(e=>rect(e).bottom>innerHeight+3||rect(e).right>innerWidth+3||rect(e).left<0);
    if(clipped.length||min<44||rect(radio).width<75||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,q.voice[0],'layout',min,Math.round(rect(radio).width),Math.max(...clipped.map(e=>Math.round(rect(e).bottom))),innerHeight]);
    for(const el of options){const r=rect(el),lr=rect(el.querySelector('.name42')),pr=rect(el.querySelector('.animal95picture'));const overlap=Math.min(pr.right,lr.right)-Math.max(pr.left,lr.left)>2&&Math.min(pr.bottom,lr.bottom)-Math.max(pr.top,lr.top)>2;if(lr.top<r.top-1||lr.bottom>r.bottom+1||lr.left<r.left-1||lr.right>r.right+1||pr.top<r.top-1||pr.bottom>r.bottom+1||pr.left<r.left-1||pr.right>r.right+1||overlap||Math.min(pr.width,pr.height)<45)fail.push([a,lang,q.voice[0],'label/picture',el.textContent,Math.round(pr.width),Math.round(pr.height),Math.round(lr.bottom-r.bottom),Math.round(pr.bottom-lr.top),{cardW:Math.round(r.width),cardH:Math.round(r.height),labelW:Math.round(lr.width),labelH:Math.round(lr.height),font:getComputedStyle(el.querySelector('.name42')).fontSize}])}
    const correct=hearing42.get(q.right),cell=animal95index.get(correct.k);
    if(right.getAttribute('aria-label')!==tx9(correct.label)||cell!==undefined&&right.querySelector('[data-art]')?.dataset.art!==String(cell)||speakers.length!==options.length)fail.push([a,lang,q.voice[0],'answer/art']);
    radio.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,q.voice[0],'listen scored']);
    options.find(x=>x!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,q.voice[0],'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('animal95complete'))fail.push([a,lang,q.voice[0],'finish/history',g.testPass,g.at16,g.base17]);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minPic,minRadio,failureCount:fail.length,fail:fail.slice(0,25)}
 },all);
 try{
  for(const [viewport,all] of [[{width:390,height:844},true],[{width:320,height:568},true],[{width:375,height:667},false],[{width:667,height:375},false],[{width:820,height:1080},false]]){
   await t.setViewportSize(viewport);const r=await test(all);console.log('Animal95 layouts',JSON.stringify({viewport,all,...r}));assert.ok(r.count>=450);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,key,v] of [['ms',2,'kucing',{width:390,height:844}],['en',4,'katak',{width:320,height:568}],['ms',8,'Q26537',{width:667,height:375}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,key})=>{state=defaults();state.lang=lang;p().age=a;keep20('faunaBunyi',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('faunaBunyi');game.bank16[0]=pool20(catalog16.find(x=>x.id==='faunaBunyi')).find(q=>q.voice[0]==='♪'+key);render()},{lang,a,key});
   await t.evaluate(async()=>{for(const img of ctx9.b.querySelectorAll('[data-bird]')){await photo22(img);if(!img.classList.contains('ready22'))throw Error('Bird image not ready '+img.dataset.bird)}});
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('ANIMAL95_IMAGE '+key+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.animal95answer').nth(i),target=t.locator('.animal95radio');
   if(a===4){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Animal95 real drag, tap, matched name and actual photograph PASS')
 }finally{await t.setViewportSize(natural);await t.evaluate(()=>{for(const [e,v] of animal95Hidden)e.style.display=v;delete window.animal95Hidden;game=null;screen='hub'})}
};
