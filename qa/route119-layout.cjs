const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.route119Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)].map(e=>[e,e.style.display]);for(const [e] of route119Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minScene=Infinity;const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const m=catalog16.find(x=>x.id==='rideTeka');
  for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const qs=book19(m).bank16;
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.route119,root=ctx9.b.querySelector('.route119stage'),answers=[...root.querySelectorAll('.route119answer')],hear=[...root.querySelectorAll('.route119hear')],target=root.querySelector('.route119target'),scene=root.querySelector('.route119scene'),right=ctx9.demo()[0],meter=root.querySelector('.meter16'),key=identity17(m,q),errs=[];
    if(answers.length!==3||hear.length!==3||right.querySelector('.route119choice').dataset.code!==r.choices[0].code||new Set(answers.map(e=>e.getAttribute('aria-label'))).size!==3||!ctx9.voice.includes(q.voice[0]))errs.push('choices/voice');
    const art=scene.querySelector('[data-scene]');if(+art.dataset.scene!==r.i||art.dataset.atlas!==(route119extra[r.i]===undefined?'scenes':'extra'))errs.push('scene');
    const lines=[...target.querySelectorAll('.route119line')];if(lines.length!==r.evidence.length)errs.push('evidence count');
    for(const [i,e] of lines.entries()){
     const [l,v]=r.evidence[i];if(e.querySelector('b').textContent!==tx9(l)||e.querySelector('strong')?.textContent!==tx9(v))errs.push('evidence mismatch');
     for(const ch of e.children){const rg=document.createRange();rg.selectNodeContents(ch);const pr=rect(ch);for(const nr of rg.getClientRects())if(nr.left<pr.left-2||nr.right>pr.right+2||nr.top<pr.top-2||nr.bottom>pr.bottom+2)errs.push(['evidence text overflow',ch.textContent])}
     if(overlap(rect(e.querySelector('b')),rect(e.querySelector('strong'))))errs.push('evidence label overlap')
    }
    if(r.kind==='grid'&&target.querySelectorAll('[data-square]').length!==r.rule.a)errs.push('map grid count');
    if(r.kind==='compass'&&[...target.querySelectorAll('.route119rose>b')].map(e=>e.textContent).join('')!==T('UBTS','NWES'))errs.push('compass labels');
    const mr=rect(meter),sr=rect(scene);minScene=Math.min(minScene,sr.width,sr.height);
    for(const node of meter.childNodes){if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);const nr=rg.getBoundingClientRect();if(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1)errs.push('progress text outside meter')}else if(node.nodeType===1&&getComputedStyle(node).display!=='none'){const nr=rect(node);if(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1)errs.push('progress element outside meter')}}
    const controls=[...answers,...hear,target];for(const [i,e] of controls.entries()){const rr=rect(e);minTouch=Math.min(minTouch,rr.width,rr.height);if(rr.width<43.9||rr.height<43.9||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3||overlap(rr,mr)||overlap(rr,sr)||controls.slice(i+1).some(o=>overlap(rr,rect(o))))errs.push(['geometry',e.className,Math.round(rr.left),Math.round(rr.top),Math.round(rr.width),Math.round(rr.height),Math.round(rr.bottom)])}
    if(sr.bottom>innerHeight+4||sr.right>innerWidth+3||sr.left<0||sr.top<0||overlap(sr,mr))errs.push('scene geometry');
    for(const [i,e] of answers.entries()){const label=e.querySelector('.route119choice'),lr=rect(label),er=rect(e);if(lr.top<er.top-1||lr.bottom>er.bottom+1||lr.left<er.left-1||lr.right>er.right+1||overlap(rect(hear[i]),lr))errs.push(['label',label.textContent])}
    if(document.documentElement.scrollWidth>innerWidth+3)errs.push('horizontal overflow');
    hear[0].click();if(ctx9.miss||g.testPass||g.at16!==g.base17)errs.push('audio scored');
    answers.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)errs.push('wrong accepted');
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||target.dataset.result!==r.choices[0].code||target.getAttribute('aria-label')!==tx9(r.why)||target.querySelector('.route119stamp').hidden)errs.push('correct/history/rationale');
    if(errs.length)fail.push([a,lang,r.tag,errs]);count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minScene,failureCount:fail.length,fail:fail.slice(0,12)}
 });
 try{
  const results=[];
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(v);const r=await run();console.log('Route119 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,240);results.push(r.failureCount)
  }
  assert.deepEqual(results,[0,0,0,0,0]);
  for(const [lang,a,tag,v] of [['ms',5,'sign-direction',{width:390,height:844}],['en',5,'stop-order',{width:320,height:568}],['ms',7,'fewest-equal-segments',{width:667,height:375}],['en',10,'map-scale',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('rideTeka',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('rideTeka');game.bank16[0]=pool20(catalog16.find(x=>x.id==='rideTeka')).find(q=>q.route119?.tag===tag);render()},{lang,a,tag});
   const value=await t.evaluate(()=>game.current17.route119.choices[0].code),source=t.locator('.route119answer').filter({has:t.locator('[data-code="'+value+'"]')}),target=t.locator('.route119target');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('ROUTE119_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===5&&lang==='ms'){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(await target.getAttribute('data-result'),value)
  }
  console.log('Route119 actual drag/tap, non-scoring speech, exact evidence, correct explanation and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of route119Hidden)e.style.display=v;delete window.route119Hidden;game=null;screen='hub'})}
};