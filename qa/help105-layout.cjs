const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.help105Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of help105Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='sos'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   let rows=book19(m).bank16.filter(q=>q.help105);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.help105,root=ctx9.b.querySelector('.help105stage'),opts=[...root.querySelectorAll('.help105answer')],speakers=[...root.querySelectorAll('.help105hear')],target=root.querySelector('.help105target'),meter=root.querySelector('.meter16'),right=ctx9.demo()[0],key=identity17(m,q),mr=rect(meter);
    const controls=opts.concat(speakers,[target]),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
    const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
    if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
    if(+target.querySelector('[data-art]').dataset.art!==r.i)fail.push([a,lang,r.tag,'incorrect scene']);const speakerRect=rect(target.querySelector('.help105speaker')),iconRect=rect(target.querySelector('.help105speaker svg'));if(iconRect.left<speakerRect.left-1||iconRect.right>speakerRect.right+1||iconRect.top<speakerRect.top-1||iconRect.bottom>speakerRect.bottom+1||iconRect.width<16||iconRect.height<16)fail.push([a,lang,r.tag,'speaker icon clips',iconRect.width,iconRect.height,speakerRect.width,speakerRect.height]);
    if(+right.querySelector('[data-art]').dataset.art!==r.correct)fail.push([a,lang,r.tag,'incorrect right artwork']);
    for(let i=0;i<opts.length;i++){
     const el=opts[i],er=rect(el),art=el.querySelector('[data-art]'),label=el.querySelector('b'),ar=rect(art),lr=rect(label),j=+art.dataset.art;
     minArt=Math.min(minArt,ar.width,ar.height);if(ar.width<45||ar.height<45||!r.ids.includes(j)||label.textContent!==tx9(help105roles[j])||!getComputedStyle(art).backgroundImage.includes('help105-roles.webp'))fail.push([a,lang,r.tag,'art or label',j,ar.width,ar.height]);
     for(const b of [ar,lr])if(b.left<er.left-1||b.right>er.right+1||b.top<er.top-1||b.bottom>er.bottom+1)fail.push([a,lang,r.tag,'clipped content',j,Math.round(b.bottom-er.bottom)]);
    }
    target.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,r.tag,'listen scored']);
    opts.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('help105complete'))fail.push([a,lang,r.tag,'finish/history']);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,25)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await test();console.log('Help105 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,298);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,tag,v] of [['ms',4,'library-find',{width:390,height:844}],['en',6,'lost-family',{width:320,height:568}],['ms',7,'recycle-full',{width:667,height:375}],['en',10,'school-worry',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('sos',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('sos');game.bank16[0]=pool20(catalog16.find(x=>x.id==='sos')).find(q=>q.help105?.tag===tag);render()},{lang,a,tag});
   await t.locator('.help105target').tap();await t.waitForTimeout(220);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('HELP105_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.help105answer').nth(i),target=t.locator('.help105target');
   if(a===6){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Help105 deliberate listening, actual drag/tap and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of help105Hidden)e.style.display=v;delete window.help105Hidden;game=null;screen='hub'})}
};
