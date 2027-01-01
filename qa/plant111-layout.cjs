const assert=require('node:assert/strict');
module.exports=async function(t){
 const orig=t.viewportSize();await t.evaluate(()=>{window.plant111Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)].map(e=>[e,e.style.display]);for(const [e] of plant111Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity,minScene=Infinity;const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('plant14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('plant14');
   const m=catalog16.find(x=>x.id==='plant14'),qs=book19(m).bank16.filter(q=>q.plant111);
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();const g=game,r=q.plant111,root=ctx9.b.querySelector('.plant111stage'),target=root.querySelector('.plant111target'),scene=target.querySelector(':scope>.plant111art'),answers=[...root.querySelectorAll('.plant111answer')],hear=[...root.querySelectorAll('.plant111hear')],right=ctx9.demo()[0],meter=root.querySelector('.meter16'),key=identity17(m,q),mr=rect(meter);
    if(answers.length!==2||hear.length!==2||right.querySelector('.plant111art').dataset.plantKind!=='right'||+scene.dataset.plantI!==r.i||scene.dataset.plantKind!=='scene'||!ctx9.voice.includes(q.voice[0])||new Set(answers.map(e=>e.getAttribute('aria-label'))).size!==2)fail.push([a,lang,r.tag,'choices/voice/scene']);
    const controls=[target,...answers,...hear];for(const e of controls){const rr=rect(e);minTouch=Math.min(minTouch,rr.width,rr.height);if(rr.width<44||rr.height<44||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3||overlap(rr,mr))fail.push([a,lang,r.tag,'geometry',e.className,Math.round(rr.left),Math.round(rr.top),Math.round(rr.width),Math.round(rr.height)])}
    const sr=rect(scene),tr=rect(target);minScene=Math.min(minScene,sr.width,sr.height);if(sr.width<120||sr.height<120||sr.left<tr.left-1||sr.right>tr.right+1||sr.top<tr.top-1||sr.bottom>tr.bottom+1||!getComputedStyle(scene).backgroundImage.includes('plant111-scene.webp'))fail.push([a,lang,r.tag,'scene size',sr.width,sr.height,tr.width,tr.height]);
    for(let i=0;i<answers.length;i++){const e=answers[i],pic=e.querySelector('.plant111art'),label=e.querySelector('b'),ar=rect(pic),lr=rect(label),er=rect(e),hr=rect(hear[i]),k=pic.dataset.plantKind;minArt=Math.min(minArt,ar.width,ar.height);if(ar.width<70||ar.height<70||ar.bottom>lr.top+2||lr.bottom>er.bottom+1||lr.left<er.left-1||lr.right>er.right+1||ar.left<er.left-1||ar.right>er.right+1||overlap(ar,hr)||overlap(lr,hr))fail.push([a,lang,r.tag,'art/label or speaker',ar.width,ar.height,lr.bottom-er.bottom,lr.right-er.right,ar.bottom-lr.top,overlap(ar,hr),overlap(lr,hr)]);if(!getComputedStyle(pic).backgroundImage.includes('plant111-'+k+'.webp')||+pic.dataset.plantI!==r.i||pic.style.backgroundPositionX!==(r.i%5*25)+'%'||pic.style.backgroundPositionY!==Math.floor(r.i/5)*25+'%')fail.push([a,lang,r.tag,'wrong art'])}
    if(document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,'horizontal overflow']);
    target.click();hear[0].click();if(ctx9.miss||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'audio scored']);
    answers.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong accepted']);
    right.click();const result=target.querySelector('.plant111result');if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||result.hidden||result.querySelector('.plant111art').dataset.plantKind!=='right'||target.getAttribute('aria-label')!==tx9(r.why))fail.push([a,lang,r.tag,'correct/history/rationale']);count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,minScene,failureCount:fail.length,fail:fail.slice(0,20)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await run();console.log('Plant111 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,294);assert.equal(r.failureCount,0)}
  for(const [lang,a,tag,v] of [['ms',4,'rice-origin',{width:390,height:844}],['en',4,'unknown-berry-safety',{width:320,height:568}],['ms',6,'waterlogged-roots',{width:667,height:375}],['en',10,'pitcher-nutrients',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('plant14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('plant14');game.bank16[0]=pool20(catalog16.find(x=>x.id==='plant14')).find(q=>q.plant111?.tag===tag);render()},{lang,a,tag});
   const source=t.locator('.plant111answer').filter({has:t.locator('[data-plant-kind="right"]')}),target=t.locator('.plant111target');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('PLANT111_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===4&&lang==='ms'){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(await target.locator('.plant111result .plant111right').count(),1)
  }console.log('Plant111 actual drag/tap, sound controls, exact result and persistent history PASS')
 }finally{await t.setViewportSize(orig);await t.evaluate(()=>{for(const [e,v] of plant111Hidden)e.style.display=v;delete window.plant111Hidden;game=null;screen='hub'})}
};
