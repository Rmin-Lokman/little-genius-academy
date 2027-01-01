const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.box98Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of box98Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='box14'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const rows=book19(m).bank16;
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.box98,root=ctx9.b.querySelector('.box98stage'),cups=[...root.querySelectorAll('.box98container')],opts=[...root.querySelectorAll('.box98answer')],speakers=[...root.querySelectorAll('.box98listen')],reset=root.querySelector('.box98reset'),source=root.querySelector('.box98source'),slot=root.querySelector('.box98slot'),meter=root.querySelector('.meter16'),right=opts.find(e=>e.textContent===q.right),key=identity17(m,q),mr=rect(meter);
    const controls=cups.concat(opts,speakers,[reset,source,slot]),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
    const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
    if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
    const actual=()=>cups.map(c=>c.querySelectorAll('.box98contents .box98art').length);
    if(JSON.stringify(actual())!==JSON.stringify(r.before))fail.push([a,lang,r.tag,'initial contents',actual()]);
    if(r.kind==='short'||r.kind==='space'){const cap=r.kind==='short'?r.param/r.after.length:r.param;if(cups.some(c=>Number(c.querySelector('.box98count').textContent.split('/')[1])!==cap))fail.push([a,lang,r.tag,'incorrect capacity']);}
    if(r.kind==='short'){cups.at(-1).click();if(actual().at(-1)!==1||g.testPass||ctx9.miss)fail.push([a,lang,r.tag,'valid alternate distribution rejected']);reset.click()}
    if(!right||Number(right.textContent)!==box98answer(r))fail.push([a,lang,r.tag,'quantity']);
    let beforeMiss=ctx9.miss;
    speakers[0].click();if(g.testPass||g.at16!==g.base17||beforeMiss!==ctx9.miss)fail.push([a,lang,r.tag,'listen scored']);
    if(root.dataset.ready!=='true'){right.click();if(ctx9.miss!==++beforeMiss||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'unpacked accepted']);source.click();reset.click();if(JSON.stringify(actual())!==JSON.stringify(r.before))fail.push([a,lang,r.tag,'reset'])}
    for(let step=0;root.dataset.ready!=='true'&&step<30;step++)source.click();
    if(root.dataset.ready!=='true'||JSON.stringify(actual())!==JSON.stringify(r.after)||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'packing',actual()]);
    const expectedStock=r.stock-(box98sum(r.after)-box98sum(r.before));if(box98sum(r.before)<=box98sum(r.after)&&+source.querySelector('.box98stock').textContent!==expectedStock)fail.push([a,lang,r.tag,'reserve']);
    source.click();if(JSON.stringify(actual())!==JSON.stringify(r.after))fail.push([a,lang,r.tag,'overfill']);
    opts.find(e=>e!==right).click();if(ctx9.miss!==++beforeMiss||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||slot.textContent!==q.right)fail.push([a,lang,r.tag,'finish/history']);
    count++;if(count%20===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,failureCount:fail.length,fail:fail.slice(0,25)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await test();console.log('Box98 layouts',JSON.stringify({viewport:v,...r}));assert.ok(r.count>=250);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,tag,v] of [['ms',3,'apple-each',{width:390,height:844}],['en',4,'pau-short',{width:320,height:568}],['ms',8,'milk-reserve-twenty-four',{width:667,height:375}],['en',10,'bag-distribution',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('box14',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('box14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='box14')).find(q=>q.box98.tag===tag);render()},{lang,a,tag});
   const src=t.locator('.box98source'),first=t.locator('.box98container').first();
   if(a===3){const p=await src.boundingBox(),q=await first.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up();assert.equal(await first.locator('.box98contents .box98art').count(),1)}else await src.tap();
   await t.waitForTimeout(240);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('BOX98_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   for(let i=0;i<30&&await t.locator('.box98stage').getAttribute('data-ready')!=='true';i++)await src.tap();
   assert.equal(await t.locator('.box98stage').getAttribute('data-ready'),'true');const i=await t.evaluate(()=>game.lastChoices17.indexOf(game.current17.right)),answer=t.locator('.box98answer').nth(i);await answer.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Box98 exact packing, physical drag/tap, arithmetic and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of box98Hidden)e.style.display=v;delete window.box98Hidden;game=null;screen='hub'})}
};
