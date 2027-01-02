const assert=require('node:assert/strict');
module.exports=async function(t){
 const orig=t.viewportSize();await t.evaluate(()=>{window.ride114Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)].map(e=>[e,e.style.display]);for(const [e] of ride114Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity,minScene=Infinity;const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('rideAsing',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideAsing');
   const m=catalog16.find(x=>x.id==='rideAsing'),qs=book19(m).bank16.filter(q=>q.ride114);
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();const r=q.ride114,root=ctx9.b.querySelector('.ride114stage'),source=root.querySelector('.ride114source'),scene=source.querySelector('.ride114vehicle'),answers=[...root.querySelectorAll('.ride114answer')],hear=[...root.querySelectorAll('.ride114hear')],right=ctx9.demo()[0],meter=root.querySelector('.meter16'),mr=rect(meter);
    if(answers.length!==(a<5?2:3)||hear.length!==answers.length+1||right.querySelector('.ride114destination').dataset.medium!==String(r.medium)||+scene.dataset.rideI!==r.i||!ctx9.voice.includes(q.voice[0])||new Set(answers.map(e=>e.getAttribute('aria-label'))).size!==answers.length)fail.push([a,lang,r.tag,'choices/voice/scene']);
    const controls=[source,...answers,...hear];for(const e of controls){const rr=rect(e);minTouch=Math.min(minTouch,rr.width,rr.height);if(rr.width<43.99||rr.height<43.99||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3||overlap(rr,mr)||e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3)fail.push([a,lang,r.tag,e.className,[rr.x,rr.y,rr.width,rr.height,rr.bottom].map(x=>Math.round(x))])}
    for(let j=0;j<controls.length;j++)for(let k=j+1;k<controls.length;k++)if(overlap(rect(controls[j]),rect(controls[k])))fail.push([a,lang,r.tag,'overlap',controls[j].className,controls[k].className]);
    const sr=rect(scene);minScene=Math.min(minScene,sr.width,sr.height);if(Math.min(sr.width,sr.height)<90)fail.push([a,lang,r.tag,'vehicle art too small']);
    for(const btn of answers){const ar=rect(btn.querySelector('.ride114destination'));minArt=Math.min(minArt,ar.width,ar.height);if(Math.min(ar.width,ar.height)<65)fail.push([a,lang,r.tag,'destination too small',ar.width,ar.height])}
    if(r.tag==='commuter-train'&&!right.querySelector('.ride114rail'))fail.push([a,lang,r.tag,'rail art']);
    count++;if(count%40===0)await new Promise(r=>setTimeout(r,0))
   }
  }return {count,minTouch,minArt,minScene,fail}
 });
 try{
  const result=[];
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await run();console.log('Ride114 layouts',JSON.stringify({viewport,count:r.count,minTouch:r.minTouch,minArt:r.minArt,minScene:r.minScene,failureCount:r.fail.length,fail:r.fail.slice(0,12)}));result.push(r);
   if([320,667,820].includes(viewport.width)){
    await t.evaluate(w=>{state=defaults();state.lang=w===320?'ms':'en';p().age=w===320?3:7;keep20('rideAsing',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideAsing');const m=catalog16.find(x=>x.id==='rideAsing');game.bank16[0]=book19(m).bank16.find(q=>q.ride114?.tag==='commuter-train');game.at16=game.base17;render()},viewport.width);
    const b=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<b.length;i+=16000)console.log('RIDE114_IMAGE '+viewport.width+' '+i/16000+' '+b.slice(i,i+16000))
   }
  }
  assert.ok(result.every(x=>x.count===352));assert.deepEqual(result.map(x=>x.fail.length),[0,0,0,0,0]);
  await t.setViewportSize({width:320,height:568});
  for(const lang of ['ms','en']){
   const r=await t.evaluate(lang=>{state=defaults();state.lang=lang;p().age=3;keep20('rideAsing',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideAsing');const m=catalog16.find(x=>x.id==='rideAsing'),q=game.current17;return {right:ctx9.demo()[0].dataset.t,age:p().age,key:identity17(m,q),at:game.at16,why:q.ride114.why}},lang);
   const sel='.ride114answer[data-t="'+r.right+'"]';
   await t.locator('.ride114hearSource').tap();assert.equal(await t.evaluate(()=>game.at16),r.at);assert.equal(await t.evaluate(()=>ctx9.miss),0);
   await t.locator('.ride114answer:not([data-t="'+r.right+'"])').first().tap();assert.equal(await t.evaluate(()=>ctx9.miss),1);assert.equal(await t.evaluate(()=>game.at16),r.at);
   if(lang==='ms'){
    const a=await t.locator('.ride114source').boundingBox(),b=await t.locator(sel).boundingBox();await t.mouse.move(a.x+a.width/2,a.y+a.height/2);await t.mouse.down();await t.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:12});await t.mouse.up()
   }else await t.locator(sel).tap();
   assert.equal(await t.evaluate(()=>game.at16),r.at+1);assert.ok(await t.locator(sel+' .ride114arrival').isVisible());assert.equal(await t.locator(sel).getAttribute('aria-label'),await t.evaluate(x=>tx9(x),r.why));assert.ok(await t.evaluate(key=>reads20('rideAsing').includes(key),r.key))
  }
  console.log('Ride114 actual offline drag/tap, non-scoring audio, result and persistent history PASS')
 }finally{await t.setViewportSize(orig);await t.evaluate(()=>{for(const [e,d] of window.ride114Hidden||[])e.style.display=d;delete window.ride114Hidden})}
};
