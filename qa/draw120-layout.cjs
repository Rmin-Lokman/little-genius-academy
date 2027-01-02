const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.draw120Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of draw120Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=async all=>t.evaluate(all=>{
  let n=0,errors=[],minTouch=Infinity,minBoard=Infinity;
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
    for(const el of [guide,picture,...btns]){const rect=el.getBoundingClientRect();minTouch=Math.min(minTouch,rect.width,rect.height);if(rect.width<43.9||rect.height<43.9||rect.top<0||rect.bottom>innerHeight+4||rect.left<0||rect.right>innerWidth+3)fail.push([el.className,Math.round(rect.width),Math.round(rect.height),Math.round(rect.top),Math.round(rect.bottom),innerHeight])}
    const gr=guide.getBoundingClientRect(),pr=picture.getBoundingClientRect(),mr=root.querySelector('.meter16').getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;minBoard=Math.min(minBoard,gr.width,gr.height);const meter=root.querySelector('.meter16');for(const node of meter.childNodes){if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);const nr=rg.getBoundingClientRect();if(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1)fail.push('progress text outside meter')}else if(node.nodeType===1&&getComputedStyle(node).display!=='none'){const nr=node.getBoundingClientRect();if(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1)fail.push('progress element outside meter')}};for(const el of btns){if(getComputedStyle(el).boxShadow!=='none')fail.push('inherited shadow')};if(overlap(gr,pr)||overlap(gr,mr)||overlap(pr,mr))fail.push('stage overlap');for(const el of btns){const r=el.getBoundingClientRect();if(r.left<gr.left-1||r.right>gr.right+1||r.top<gr.top-1||r.bottom>gr.bottom+1)fail.push('dot outside board')};const sv=root.querySelector('.draw63svg').getBoundingClientRect(),ds=root.querySelector('.draw63dots').getBoundingClientRect(); if(Math.abs(sv.width-ds.width)>1||Math.abs(sv.height-ds.height)>1||Math.abs(sv.left-ds.left)>1||Math.abs(sv.top-ds.top)>1)fail.push('guide and touch dots misaligned');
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
  return {n,minTouch,minBoard,errors}
 },all);
 const select=async(lang,a,i)=>t.evaluate(({lang,a,i})=>{
  state=defaults();state.lang=lang;p().age=a;const id='bentukLukis';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
  const q=pool20(catalog16.find(m=>m.id===id)).find(q=>q.draw63?.art===i);game.bank16[0]=q;game.part16=null;render()
 },{lang,a,i});
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:844,height:390},{width:820,height:1080}]){await t.setViewportSize(v);const r=await run(true);console.log('Draw120 layouts',JSON.stringify({v,n:r.n,minTouch:r.minTouch,minBoard:r.minBoard,errors:r.errors.slice(0,8),total:r.errors.length}));assert.equal(r.n,316);assert.equal(r.errors.length,0)}
  await t.setViewportSize(original);
  const art=await t.evaluate(async()=>{const im=new Image();im.src='./draw63-scenes.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});assert.deepEqual(art,[1200,1200]);
  for(const [lang,a,i,v] of [['ms',3,0,{width:320,height:568}],['en',3,5,{width:390,height:844}],['ms',6,20,{width:667,height:375}],['en',8,24,{width:820,height:1080}]]){
   await t.setViewportSize(v);await select(lang,a,i);await t.waitForTimeout(200);
   const jpg=(await t.screenshot({type:'jpeg',quality:65})).toString('base64');for(let n=0;n<jpg.length;n+=16000)console.log('DRAW120_IMAGE '+i+'-'+v.width+' '+(n/16000)+' '+jpg.slice(n,n+16000))
  }
  // Real pointer input for all 25 artworks. Sample the actual vector path closely,
  // including independent pen strokes for the cross.
  for(const width of [320,667,844])for(let i=0;i<25;i++){
   await t.setViewportSize(width===320?{width,height:568}:{width,height:width===844?390:375});await select(i%2?'en':'ms',10,i);
   const strokes=await t.evaluate(()=>{
    const svg=ctx9.b.querySelector('.draw63svg'),r=svg.getBoundingClientRect();
    return [...svg.querySelectorAll('.draw63guide')].map(path=>{const l=path.getTotalLength(),n=Math.max(12,Math.ceil(l/2));return Array.from({length:n+1},(_,j)=>{const p=path.getPointAtLength(l*j/n);return [r.left+r.width*p.x/100,r.top+r.height*p.y/100]})})
   });
   for(const coords of strokes){await t.mouse.move(...coords[0]);await t.mouse.down();for(const xy of coords.slice(1))await t.mouse.move(...xy);await t.mouse.up()}
   assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.draw63done')),'real pointer trace '+width+' '+i);
  }
  const exhausted=await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;const id='bentukLukis',m=catalog16.find(x=>x.id===id);keep20(id,[]);const bank=book19(m).bank16;keep20(id,bank.map(q=>identity17(m,q)));game=null;screen='hub';begin17(id,true);const result=[game===null,book19(m).bank16.length];keep20(id,[]);return result});assert.deepEqual(exhausted,[true,0]);
  console.log('Draw120: 75 real compact pointer traces, 1896 bilingual age render cases, audio, wrong answer, persistent history and exhaustion PASS')
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,d] of draw120Hidden||[])e.style.display=d;delete window.draw120Hidden})}
};
