const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.shadow109Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of shadow109Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='bayang'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const rows=book19(m).bank16.filter(q=>q.shadow109);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.shadow109,root=ctx9.b.querySelector('.shadow109stage'),target=root.querySelector('.shadow109target'),choices=[...root.querySelectorAll('.shadow109answer')],key=identity17(m,q),meter=root.querySelector('.meter16'),mr=rect(meter),shape=target.querySelector('.shadow109art');
    const art=e=>+e.querySelector('[data-object]').dataset.object;
    function geometry(phase){
     const controls=[target,...choices],min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(min,minTouch);
     const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
     if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,phase,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
     for(const e of controls){const aa=e.querySelector('.shadow109art'),k=rect(aa),p=rect(e);minArt=Math.min(minArt,k.width,k.height);if(k.width<52||k.height<52||k.left<p.left-1||k.right>p.right+1||k.top<p.top-1||k.bottom>p.bottom+1)fail.push([a,lang,r.tag,phase,'clipped or tiny image',k.width,k.height,p.width,p.height]);const idx=+aa.dataset.object;if(!getComputedStyle(aa).backgroundImage.includes('shadow109-'+(idx<25?'a':'b')+'.webp')||aa.style.backgroundPositionX!==((idx%25)%5*25)+'%'||aa.style.backgroundPositionY!==(Math.floor((idx%25)/5)*25)+'%')fail.push([a,lang,r.tag,'wrong art cell',idx])}
    }
    if(art(target)!==r.i||choices.filter(e=>art(e)===r.i).length!==1||choices.length!==(a===3?2:a===4?3:4)||!shape.classList.contains('shadow109silhouette')||!getComputedStyle(shape).filter.includes('brightness(0)'))fail.push([a,lang,r.tag,'wrong choices or shadow',art(target),r.i,choices.map(art),r.ids,getComputedStyle(shape).filter]);
    geometry('initial');
    choices.find(e=>art(e)!==r.i).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17||!shape.classList.contains('shadow109silhouette'))fail.push([a,lang,r.tag,'wrong accepted']);
    ctx9.demo()[0].click();if(art(target)!==r.i||shape.classList.contains('shadow109silhouette')||!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('shadow109complete'))fail.push([a,lang,r.tag,'not correct/history']);
    geometry('complete');count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,20)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await test();console.log('Shadow109 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,800);assert.equal(r.failureCount,0)}
  for(const [lang,a,tag,v] of [['ms',3,'rabbit',{width:390,height:844}],['en',4,'hornbill',{width:320,height:568}],['ms',8,'guitar',{width:667,height:375}],['en',10,'hibiscus',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('bayang',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('bayang');game.bank16[0]=pool20(catalog16.find(x=>x.id==='bayang')).find(q=>q.shadow109.tag===tag);render()},{lang,a,tag});
   const i=await t.evaluate(()=>game.current17.shadow109.i),source=t.locator('.shadow109answer').filter({has:t.locator('[data-object="'+i+'"]')}),target=t.locator('.shadow109target');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('SHADOW109_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===3){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await target.locator('.shadow109art').getAttribute('data-object')),i);assert.equal(await target.locator('.shadow109silhouette').count(),0)
  }
  console.log('Shadow109 actual drag/tap, exact visible shadow and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of shadow109Hidden)e.style.display=v;delete window.shadow109Hidden;game=null;screen='hub'})}
};
