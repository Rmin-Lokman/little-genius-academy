const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.layout125Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of layout125Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,wrong=0,complete=0,fail=[],minTouch=Infinity,minArt=Infinity,counts={},geometry={};
  const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-2&&a.right>b.left+2&&a.top<b.bottom-2&&a.bottom>b.top+2;
  for(const id of ['odd','plant14'])for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   const m=catalog16.find(x=>x.id===id),rows=pool20(m).filter(q=>id==='odd'?q.odd49&&!q.odd110:q.plant43&&!q.plant111);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.part16=null;game.bank16[0]=q;render();
    const r=q.odd49||q.plant43,g=game,key=identity17(m,q),root=ctx9.b.querySelector('.stage16'),target=root.querySelector(id==='odd'?'.odd49tray':'.cue16'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.answer16')],hears=[...root.querySelectorAll(id==='odd'?'.odd49hear':'.hear43')],good=ctx9.demo()[0],bad=opts.find(e=>e!==good);
    const error=(type,detail)=>fail.push([id,a,lang,r.tag,type,detail]),controls=[target,...opts,...hears],mr=rect(meter);
    const sizes=[];
    for(const [i,e] of controls.entries()){const b=rect(e),size=Math.min(b.width,b.height);minTouch=Math.min(minTouch,size);sizes.push(Math.round(size));const conflict=controls.slice(i+1).filter(o=>overlap(b,rect(o))&&!(id==='odd'&&e.classList.contains('answer16')&&o.classList.contains('odd49hear')&&e.parentElement===o.parentElement)).map(o=>o.className);
     if(size<43.95||b.bottom>innerHeight+4||b.top<0||b.left<0||b.right>innerWidth+3||overlap(b,mr)||conflict.length)error('control geometry',{cls:e.className,left:Math.round(b.left),right:Math.round(b.right),top:Math.round(b.top),bottom:Math.round(b.bottom),min:size,conflict,view:[innerWidth,innerHeight]})}
    if(document.documentElement.scrollWidth>innerWidth+3)error('scroll width',document.documentElement.scrollWidth);
    for(const e of opts){const b=rect(e),label=e.querySelector('b'),lr=rect(label),art=e.querySelector(id==='odd'?'.odd49art':'.plant43art'),ar=art&&rect(art);if(ar){minArt=Math.min(minArt,ar.width,ar.height);if(ar.bottom>lr.top+2||ar.width<57||ar.height<57)error('small or overlapping art',{label:label.textContent,w:ar.width,h:ar.height})}
     if(lr.bottom>b.bottom+2||lr.top<b.top-2||lr.left<b.left-2||lr.right>b.right+2||hears.some(h=>overlap(lr,rect(h))||(ar&&overlap(ar,rect(h)))))error('label or audio overlap',{label:label.textContent,lr:[lr.left,lr.right,lr.top,lr.bottom],b:[b.left,b.right,b.top,b.bottom]});
    }
    if(id==='plant14'){const cue=rect(target.querySelector('.plant43art'));if(cue.width<70||cue.height<70)error('small scene',{w:cue.width,h:cue.height})}
    for(const node of meter.childNodes){let nr;if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);nr=rg.getBoundingClientRect()}else if(node.nodeType===1&&getComputedStyle(node).display!=='none')nr=rect(node);if(nr&&(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1))error('meter overflow',node.textContent.slice(0,80))}
    if(good.getAttribute('aria-label')!==tx9(option17(q,q.right)[0]))error('answer label',good.getAttribute('aria-label'));
    hears[0].click();if(g.testPass||ctx9.miss||g.at16!==g.base17||reads20(id).includes(key))error('audio scored',ctx9.miss);
    bad.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17||reads20(id).includes(key))error('wrong accepted',ctx9.miss);wrong++;
    good.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(id).includes(key))error('completion/history',{pass:g.testPass,at:g.at16,history:reads20(id).includes(key)});complete++;
    count++;counts[id]=(counts[id]||0)+1;if(!geometry[id]||Math.min(...sizes)<geometry[id].min)geometry[id]={min:Math.min(...sizes),q:r.tag,sizes};if(count%20===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,counts,wrong,complete,minTouch,minArt,geometry,failureCount:fail.length,fail:fail.slice(0,40),types:Object.fromEntries([...new Set(fail.map(x=>x[4]))].map(k=>[k,{count:fail.filter(x=>x[4]===k).length,examples:fail.filter(x=>x[4]===k).slice(0,3)}]))};
 });
 try{
  const results=[];for(const viewport of [{width:667,height:375},{width:844,height:390},{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Layout125 full layouts',JSON.stringify({viewport,...r}));results.push(r);assert.ok(r.count>=350);assert.equal(r.wrong,r.count);assert.equal(r.complete,r.count)
  }
  for(const [id,a,v] of [['odd',4,{width:667,height:375}],['plant14',6,{width:667,height:375}],['odd',8,{width:844,height:390}],['plant14',8,{width:844,height:390}]]){
   await t.setViewportSize(v);await t.evaluate(({id,a})=>{state=defaults();localStorage.setItem('voice9','1');p().age=a;state.lang='ms';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>id==='odd'?q.odd49&&!q.odd110:q.plant43&&!q.plant111);game.part16=null;render()},{id,a});
   await t.waitForTimeout(300);const jpg=(await t.screenshot({type:'jpeg',quality:55})).toString('base64');for(let j=0;j<jpg.length;j+=12000)console.log('LAYOUT125_IMAGE '+id+'-'+a+'-'+v.width+' '+(j/12000)+' '+jpg.slice(j,j+12000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.answer16').nth(i),hear=t.locator(id==='odd'?'.odd49hear':'.hear43').first();await hear.tap();assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17),false);if(id==='odd'){await source.dragTo(t.locator('.odd49tray'))}else{await source.tap()}await t.waitForFunction(()=>game?.testPass===true,null,{timeout:8000});console.log('Layout125 physical browser action',id,a,v.width)
  }
  assert.equal(results.reduce((s,x)=>s+x.failureCount,0),0);
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of layout125Hidden)e.style.display=v})}
};