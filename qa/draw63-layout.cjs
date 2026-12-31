const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.draw63Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of draw63Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=async all=>t.evaluate(all=>{
  let n=0,errors=[];
  for(const lang of ['ms','en'])for(const a of (all?[3,4,5,6,7,8,9,10]:[3,6,9])){
   state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);
   const id='bentukLukis',m=catalog16.find(x=>x.id===id);
   const qs=pool20(m).filter(q=>q.draw63);keep20(id,[]);
   game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
    const root=ctx9.b.querySelector('.draw63stage'),btns=[...root.querySelectorAll('.draw63dot')],guide=root.querySelector('.draw63board'),picture=root.querySelector('.draw63picture'),before=game.at16,fail=[];
    if(btns.length!==q.draw63.dots||!ctx9.demo()[0]||!guide||!picture)fail.push('missing controls');
    if(!ctx9.voice.includes(q.voice[0]))fail.push('prompt');
    if(btns.some((el,i)=>!el.hear17?.includes(draw63point)||!el.getAttribute('aria-label').includes(String(i+1))))fail.push('dot audio or aria');
    for(const el of [guide,picture,...btns]){const rect=el.getBoundingClientRect();if(rect.width<43.5||rect.height<43.5||rect.top<0||rect.bottom>innerHeight+5)fail.push([el.className,Math.round(rect.width),Math.round(rect.height),Math.round(rect.top),Math.round(rect.bottom),innerHeight])}
    const sv=root.querySelector('.draw63svg').getBoundingClientRect(),ds=root.querySelector('.draw63dots').getBoundingClientRect(); if(Math.abs(sv.width-ds.width)>1||Math.abs(sv.height-ds.height)>1||Math.abs(sv.left-ds.left)>1||Math.abs(sv.top-ds.top)>1)fail.push('guide and touch dots misaligned');
    if(guide.getBoundingClientRect().width<145||picture.getBoundingClientRect().width<90||ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push(['minimum board or viewport',Math.round(guide.getBoundingClientRect().width),Math.round(picture.getBoundingClientRect().width),ctx9.b.scrollWidth,ctx9.b.clientWidth,...[root,root.querySelector('.draw63layout'),guide,picture].map(e=>{const r=e.getBoundingClientRect();return [e.className,Math.round(r.left),Math.round(r.right),Math.round(r.top),Math.round(r.bottom),getComputedStyle(e).width,getComputedStyle(e).height]})]);
    picture.click();if(game.testPass||ctx9.miss||game.at16!==before)fail.push('audio scored');
    btns[1]?.click();if(ctx9.miss!==1||game.testPass||game.at16!==before||btns[0].classList.contains('passed63'))fail.push('wrong dot accepted');
    for(let i=0;i<btns.length;i++){
      if(ctx9.demo()?.[0]!==btns[i])fail.push('wrong guide '+i);
      btns[i].click();
      if(i<btns.length-1&&(game.testPass||game.at16!==before))fail.push('early credit '+i);
    }
    if(!game.testPass||game.at16!==before+1||!root.classList.contains('draw63done')||root.querySelectorAll('.passed63').length!==btns.length)fail.push('path completion');
    if(book19(m).bank16.some(x=>identity17(m,x)===identity17(m,q)))fail.push('history not saved');
    if(fail.length)errors.push([lang,a,q.draw63.tag,fail]);n++
   }
  }
  return {n,errors}
 },all);
 const select=async(lang,a,i)=>t.evaluate(({lang,a,i})=>{
  state=defaults();state.lang=lang;p().age=a;const id='bentukLukis';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
  const q=pool20(catalog16.find(m=>m.id===id)).find(q=>q.draw63?.art===i);game.bank16[0]=q;game.part16=null;render()
 },{lang,a,i});
 try{
  const main=await run(true);console.log('Draw63 document overflow',await t.evaluate(()=>window.draw63Wide?.slice(0,2)||[]));console.log('Draw63 layouts',JSON.stringify({n:main.n,errors:main.errors.slice(0,5),total:main.errors.length}));assert.deepEqual(main,{n:316,errors:[]});
  for(const v of [{width:375,height:667},{width:844,height:390}]){
   await t.setViewportSize(v);const result=await run(false);console.log('Draw63 viewport',JSON.stringify({v,result}));assert.deepEqual(result,{n:106,errors:[]});
  }
  await t.setViewportSize(original);
  const art=await t.evaluate(async()=>{const im=new Image();im.src='./draw63-scenes.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});assert.deepEqual(art,[1200,1200]);
  for(const [lang,a,i] of [['ms',3,0],['en',3,5],['ms',4,9],['en',5,17],['ms',6,20],['en',8,24]]){
   await select(lang,a,i);await t.waitForTimeout(200);
   const jpg=(await t.screenshot({type:'jpeg',quality:65})).toString('base64');for(let n=0;n<jpg.length;n+=16000)console.log('DRAW63_IMAGE '+i+' '+(n/16000)+' '+jpg.slice(n,n+16000))
  }
  // Real pointer input for all 25 artworks. Sample the actual vector path closely,
  // including independent pen strokes for the cross.
  for(let i=0;i<25;i++){
   await select(i%2?'en':'ms',10,i);
   const strokes=await t.evaluate(()=>{
    const svg=ctx9.b.querySelector('.draw63svg'),r=svg.getBoundingClientRect();
    return [...svg.querySelectorAll('.draw63guide')].map(path=>{const l=path.getTotalLength(),n=Math.max(12,Math.ceil(l/2));return Array.from({length:n+1},(_,j)=>{const p=path.getPointAtLength(l*j/n);return [r.left+r.width*p.x/100,r.top+r.height*p.y/100]})})
   });
   for(const coords of strokes){await t.mouse.move(...coords[0]);await t.mouse.down();for(const xy of coords.slice(1))await t.mouse.move(...xy);await t.mouse.up()}
   assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.draw63done')),'real pointer trace '+i);
  }
  const exhausted=await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;const id='bentukLukis',m=catalog16.find(x=>x.id===id);keep20(id,[]);const bank=book19(m).bank16;keep20(id,bank.map(q=>identity17(m,q)));game=null;screen='hub';begin17(id,true);const result=[game===null,book19(m).bank16.length];keep20(id,[]);return result});assert.deepEqual(exhausted,[true,0]);
  console.log('Draw63: 25 independent pointer paths, 316 bilingual age render cases, compact/landscape, audio, wrong answer, persistent history and exhaustion PASS')
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,d] of draw63Hidden||[])e.style.display=d;delete window.draw63Hidden})}
};
