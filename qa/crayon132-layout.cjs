const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.crayon132Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of crayon132Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,wrong=0,complete=0,tones=0,fail=[],minTouch=Infinity,minArt=Infinity,renderMs=[];
  const id='crayon12',m=catalog16.find(x=>x.id===id),rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-2&&a.right>b.left+2&&a.top<b.bottom-2&&a.bottom>b.top+2;
  for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   const rows=pool20(m).filter(q=>q.crayon132);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;const start=performance.now();render();ctx9.b.getBoundingClientRect();renderMs.push(performance.now()-start);
    const r=q.crayon132,g=game,key=identity17(m,q),root=ctx9.b.querySelector('.crayon132stage'),target=root.querySelector('.crayon132target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.crayon132answer')],hears=[...root.querySelectorAll('.crayon132hear')],good=ctx9.demo()[0],bad=opts.find(e=>e!==good);
    const error=(type,detail)=>fail.push([a,lang,r.tag,type,detail]);const controls=[target,...opts,...hears],mr=rect(meter);
    for(const [i,e] of controls.entries()){const b=rect(e),size=Math.min(b.width,b.height);minTouch=Math.min(minTouch,size);if(size<44||b.bottom>innerHeight+4||b.top<0||b.left<0||b.right>innerWidth+3||overlap(b,mr)||controls.slice(i+1).some(o=>overlap(b,rect(o))))error('control geometry',{cls:e.className,left:Math.round(b.left),right:Math.round(b.right),top:Math.round(b.top),bottom:Math.round(b.bottom),min:size,view:[innerWidth,innerHeight]})}
    if(document.documentElement.scrollWidth>innerWidth+3)error('scroll width',document.documentElement.scrollWidth);
    for(const e of opts){const b=rect(e),label=e.querySelector('b'),lr=rect(label),art=e.querySelector('.crayon132art'),ar=rect(art);minArt=Math.min(minArt,ar.width,ar.height);if(lr.bottom>b.bottom+1||lr.left<b.left-1||lr.right>b.right+1||ar.bottom>lr.top+2||ar.width<65||ar.height<65)error('label or art',{label:label.textContent,w:ar.width,h:ar.height,lr:lr.bottom,b:b.bottom})}
    const corrections={"scene:4":1,"wrong:2":1,"wrong:10":1,"scene:7":1,"right:7":1,"wrong:7":1,"right:11":1,"wrong:12":1,"wrong:16":1,"right:17":2,"wrong:17":2,"right:22":2,"wrong:22":2};
    for(const el of [target.querySelector('.crayon132art'),...opts.map(e=>e.querySelector('.crayon132art'))]){const k=el.dataset.kind,i=el.dataset.art,c=corrections[k+':'+i],file=c?'crayon132-correction'+(c===2?'2':'')+'.webp':'crayon132-'+(k==='scene'?'cue':k)+'.webp',expectedSize=c===1?'320% 320%':c===2?'200% 200%':'600% 600%',style=getComputedStyle(el);if(!style.backgroundImage.includes(file)||style.backgroundSize!==expectedSize)error('actual image selection',{k,i,file,style:style.backgroundImage,size:style.backgroundSize})}
    const cue=rect(target.querySelector('.crayon132art'));if(cue.width<65||cue.height<65)error('scene size',{w:cue.width,h:cue.height});
    for(const node of meter.childNodes){let nr;if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);nr=rg.getBoundingClientRect()}else if(node.nodeType===1&&getComputedStyle(node).display!=='none')nr=rect(node);if(nr&&(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1))error('meter overflow',node.textContent.slice(0,80))}
    if(good.getAttribute('aria-label')!==tx9(r.answer)||bad.getAttribute('aria-label')!==tx9(r.wrong)||!document.querySelector('.say9')?.textContent.includes(tx9(r.display)))error('question or answer label',{good:good.getAttribute('aria-label'),bad:bad.getAttribute('aria-label')});
    target.click();if(!target.classList.contains('crayon132preview'))error('observation animation','missing');
    hears[0].click();if(g.testPass||ctx9.miss||g.at16!==g.base17||reads20(id).includes(key))error('audio scored',ctx9.miss);
    bad.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17||reads20(id).includes(key))error('wrong accepted',ctx9.miss);wrong++;
    good.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(id).includes(key)||!root.classList.contains('crayon132complete')||target.querySelector('.crayon132result').hidden)error('completion/history',{pass:g.testPass,at:g.at16,history:reads20(id).includes(key)});complete++;
    const result=target.querySelector('.crayon132result>.crayon132art');if(result?.dataset.art!==String(r.i)||result.dataset.kind!=='right')error('result art',result?.outerHTML);
    count++;if(count%20===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  renderMs.sort((a,b)=>a-b);return {count,wrong,complete,tones,minTouch,minArt,renderP95ms:Math.round(renderMs[Math.floor(renderMs.length*.95)]*10)/10,renderMaxMs:Math.round(renderMs.at(-1)),failureCount:fail.length,fail:fail.slice(0,20),types:Object.fromEntries([...new Set(fail.map(x=>x[3]))].map(k=>[k,{count:fail.filter(x=>x[3]===k).length,examples:fail.filter(x=>x[3]===k).slice(0,3)}]))};
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:844,height:390},{width:820,height:1080},{width:1180,height:820},{width:1024,height:768}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Crayon132 full layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0);assert.equal(r.count,286);assert.equal(r.wrong,286);assert.equal(r.complete,286);assert.equal(r.tones,0)
  }
  for(const [a,tag,v] of [[3,'straight-stroke',{width:390,height:844}],[3,'round-stroke',{width:320,height:568}],[5,'rubbing-raised-leaf',{width:667,height:375}],[7,'overlap-depth',{width:820,height:1080}],[10,'light-direction-shadow',{width:844,height:390}]]){
   const id='crayon12';await t.setViewportSize(v);await t.evaluate(({a,tag,id})=>{state=defaults();localStorage.setItem('voice9','1');p().age=a;state.lang='ms';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.crayon132?.tag===tag);render()},{a,tag,id});
   await t.waitForTimeout(180);const jpg=(await t.screenshot({type:'jpeg',quality:55})).toString('base64');for(let j=0;j<jpg.length;j+=12000)console.log('CRAYON132_IMAGE '+tag+'-'+v.width+' '+(j/12000)+' '+jpg.slice(j,j+12000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.crayon132answer').nth(i),target=t.locator('.crayon132target');await target.tap();
   await t.locator('.crayon132hear').first().tap();assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17),false);
   if(a===7||a===10){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Crayon132 touch, drag, speech replay and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of crayon132Hidden)e.style.display=v;delete window.crayon132Hidden;game=null;screen='hub'})}
};
