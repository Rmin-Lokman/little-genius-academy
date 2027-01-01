const assert=require('node:assert/strict');
module.exports=async t=>{
 const natural=t.viewportSize();
 await t.evaluate(()=>{window.eja94Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of eja94Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minScene=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='eja');
  for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja');
   const rows=book19(m).bank16.filter(q=>q.eja94);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const root=ctx9.b.querySelector('.eja94stage'),scene=root.querySelector('.eja94scene'),slots=[...root.querySelectorAll('[data-t]')],keys=[...root.querySelectorAll('[data-v]')],key=identity17(m,q),g=game;
    const min=Math.min(...keys.concat(slots).map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);minScene=Math.min(minScene,rect(scene).width);
    const clipped=[scene,...slots,...keys].filter(e=>rect(e).bottom>innerHeight+3||rect(e).right>innerWidth+3||rect(e).left<0);
    if(clipped.length||min<44||rect(scene).width<75||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,q.word20,'layout',min,Math.round(rect(scene).width),Math.max(...clipped.map(e=>Math.round(rect(e).bottom))),innerHeight,Array.from((function*(e){while(e){yield [e.className,getComputedStyle(e).zoom,getComputedStyle(e).transform,e.clientHeight];e=e.parentElement}})(keys[0])).slice(0,9)]);
    if(q.eja94.art!==null&&scene.querySelector('[data-art]')?.dataset.art!==String(q.eja94.art))fail.push([a,lang,q.word20,'art']);
    if(a>=7&&voiceOn9()&&slots.some(x=>x.textContent))fail.push([a,lang,q.word20,'answer revealed']);
    scene.click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,q.word20,'listen scored']);
    const wrong=keys.find(x=>x.textContent!==q.word20[0].toUpperCase());if(wrong){wrong.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,q.word20,'wrong accepted'])}
    for(let i=0;i<q.word20.length;i++){const pair=ctx9.demo();if(!pair||!pair[0]||pair[0].textContent!==q.word20[i].toUpperCase()){fail.push([a,lang,q.word20,'demo',i]);break}pair[0].click()}
    if(!g.testPass||g.at16!==g.base17+1||slots.map(x=>x.textContent).join('')!==q.word20.toUpperCase()||!reads20('eja').includes(key)||!root.classList.contains('eja94complete'))fail.push([a,lang,q.word20,'finish/history',g.testPass,g.at16,g.base17,slots.map(x=>x.textContent).join('')]);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minScene,failureCount:fail.length,fail:fail.slice(0,30)}
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Eja94 layouts',JSON.stringify({viewport,...r}));assert.ok(r.count>=900);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,word,v] of [['ms',5,'bola',{width:390,height:844}],['en',8,'rainbow',{width:667,height:375}],['ms',8,'matahari',{width:320,height:568}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,word})=>{state=defaults();state.lang=lang;p().age=a;keep20('eja',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('eja');game.bank16[0]=pool20(catalog16.find(x=>x.id==='eja')).find(q=>q.word20===word);render()},{lang,a,word});
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('EJA94_IMAGE '+word+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   for(let k=0;k<word.length;k++){const pair=await t.evaluate(()=>[ctx9.demo()[0].dataset.v,ctx9.demo()[1].dataset.t]);const source=t.locator('.eja94keys [data-v="'+pair[0]+'"]'),target=t.locator('.eja94slots [data-t="'+pair[1]+'"]');if(k===0){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap()}
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Eja94 real drag/tap, correct spelling, audio-only control and history PASS')
 }finally{await t.setViewportSize(natural);await t.evaluate(()=>{for(const [e,v] of eja94Hidden)e.style.display=v;delete window.eja94Hidden;game=null;screen='hub'})}
};
