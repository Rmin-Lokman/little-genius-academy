const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.pattern117Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)].map(e=>[e,e.style.display]);for(const [e] of pattern117Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity,minScene=Infinity;const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const m=catalog16.find(x=>x.id==='pattern');
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('pattern',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('pattern');
   const qs=book19(m).bank16;
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.pattern117,root=ctx9.b.querySelector('.pattern117stage'),answers=[...root.querySelectorAll('.pattern117answer')],hear=[...root.querySelectorAll('.pattern117hear')],target=root.querySelector('.pattern117target'),slots=[...root.querySelectorAll('.pattern117slot')],scene=root.querySelector('.pattern117scene'),right=ctx9.demo()[0],meter=root.querySelector('.meter16'),key=identity17(m,q),errs=[];
    if(answers.length!==(a===4?2:3)||hear.length!==answers.length||+right.querySelector('.pattern117face').dataset.value!==r.choices[0]||slots.length!==r.seq.length||new Set(answers.map(e=>e.getAttribute('aria-label'))).size!==answers.length||!ctx9.voice.includes(q.voice[0]))errs.push('choices/voice');
    if(+scene.querySelector('[data-scene]').dataset.scene!==r.i)errs.push('scene');
    const mr0=rect(meter);for(const node of meter.childNodes){if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);const nr=rg.getBoundingClientRect();if(nr.left<mr0.left-1||nr.right>mr0.right+1||nr.top<mr0.top-1||nr.bottom>mr0.bottom+1)errs.push('progress text outside meter')}else if(node.nodeType===1&&getComputedStyle(node).display!=='none'){const nr=rect(node);if(nr.left<mr0.left-1||nr.right>mr0.right+1||nr.top<mr0.top-1||nr.bottom>mr0.bottom+1)errs.push('progress element outside meter')}}
    if([...slots,scene,...answers,...hear].some(e=>overlap(rect(e),mr0)))errs.push('progress overlap');
    const controls=[...answers,...hear,target],mr=rect(meter),sr=rect(scene);minScene=Math.min(minScene,sr.width,sr.height);
    for(const e of controls){const rr=rect(e);minTouch=Math.min(minTouch,rr.width,rr.height);if(rr.width<43.9||rr.height<43.9||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3||overlap(rr,mr)||overlap(rr,sr))errs.push(['geometry',e.className,Math.round(rr.left),Math.round(rr.top),Math.round(rr.width),Math.round(rr.height),Math.round(rr.bottom)])}
    for(const [i,e] of slots.entries()){
     const rr=rect(e);if(rr.width<43.9||rr.height<43.9||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3)errs.push(['strip',i,Math.round(rr.width),Math.round(rr.height)]);
     if(r.seq[i]!==null&&+e.querySelector('[data-value]').dataset.value!==r.seq[i])errs.push('sequence mismatch');
     if(r.kind==='count'&&r.seq[i]!==null&&(e.querySelectorAll('.pattern117beads i').length!==r.seq[i]||[...e.querySelectorAll('.pattern117beads i')].some(x=>+x.dataset.countobject!==r.i)))errs.push('visual count mismatch')
    }
    for(const [i,e] of answers.entries()){const face=e.querySelector('.pattern117face'),label=e.querySelector('.pattern117choice>b'),ar=rect(face),er=rect(e),hr=rect(hear[i]);minArt=Math.min(minArt,ar.width,ar.height);
     if(ar.width<50||ar.height<50||ar.bottom>er.bottom+1||ar.top<er.top-1||ar.left<er.left-1||ar.right>er.right+1||overlap(hr,ar))errs.push(['face',Math.round(ar.width),Math.round(ar.height),Math.round(ar.bottom-er.bottom)]);
     if(label){const lr=rect(label);if(ar.bottom>lr.top+2||lr.bottom>er.bottom+2||lr.left<er.left-1||lr.right>er.right+1||overlap(hr,lr))errs.push(['label',label.textContent,Math.round(lr.bottom-er.bottom),Math.round(lr.right-er.right)])}
     if(r.kind==='count'&&(face.querySelectorAll('.pattern117beads i').length!==+face.dataset.value||[...face.querySelectorAll('.pattern117beads i')].some(x=>+x.dataset.countobject!==r.i)))errs.push('answer count mismatch')
    }
    if(document.documentElement.scrollWidth>innerWidth+3)errs.push('horizontal overflow');
    hear[0].click();if(ctx9.miss||g.testPass||g.at16!==g.base17)errs.push('audio scored');
    answers.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)errs.push('wrong accepted');
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||+target.querySelector('.pattern117face').dataset.value!==r.choices[0]||target.getAttribute('aria-label')!==tx9(r.why))errs.push('correct/history/rationale');
    if(errs.length)fail.push([a,lang,r.tag,errs]);count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,minScene,failureCount:fail.length,fail:fail.slice(0,12)}
 });
 try{
  const results=[];
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await run();console.log('Pattern117 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,244);results.push(r.failureCount)
  }
  assert.deepEqual(results,[0,0,0,0,0]);
  for(const [lang,a,tag,v] of [['ms',4,'two-round-one-star',{width:390,height:844}],['en',4,'three-fruits',{width:320,height:568}],['ms',6,'two-more',{width:667,height:375}],['en',10,'square-numbers',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('pattern',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('pattern');game.bank16[0]=pool20(catalog16.find(x=>x.id==='pattern')).find(q=>q.pattern117?.tag===tag);render()},{lang,a,tag});
   const value=await t.evaluate(()=>game.current17.pattern117.choices[0]),source=t.locator('.pattern117answer').filter({has:t.locator('[data-value="'+value+'"]')}),target=t.locator('.pattern117target');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('PATTERN117_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===4&&lang==='ms'){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await target.locator('.pattern117face').getAttribute('data-value')),value)
  }
  console.log('Pattern117 actual drag/tap, non-scoring speech, correct explanation and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of pattern117Hidden)e.style.display=v;delete window.pattern117Hidden;game=null;screen='hub'})}
};
