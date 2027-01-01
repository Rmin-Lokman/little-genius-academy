const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.odd110Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id)).filter(Boolean)].map(e=>[e,e.style.display]);for(const [e] of odd110Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('odd',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('odd');
   const m=catalog16.find(x=>x.id==='odd'),qs=book19(m).bank16.filter(q=>q.odd110);
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();const g=game,r=q.odd110,root=ctx9.b.querySelector('.odd110stage'),answers=[...root.querySelectorAll('.odd110answer')],hear=[...root.querySelectorAll('.odd110hear')],tray=root.querySelector('.odd110tray'),right=ctx9.demo()[0],meter=root.querySelector('.meter16'),key=identity17(m,q);
    if(answers.length!==3||hear.length!==3||+right.querySelector('.odd110art').dataset.oddChoice!==0||answers.some(e=>+e.querySelector('.odd110art').dataset.oddIndex!==r.i)||new Set(answers.map(e=>e.getAttribute('aria-label'))).size!==3||!ctx9.voice.includes(q.voice[0]))fail.push([a,lang,r.tag,'choices/voice']);
    const controls=[...answers,...hear,tray],mr=rect(meter);for(const e of controls){const rr=rect(e);minTouch=Math.min(minTouch,rr.width,rr.height);if(rr.width<44||rr.height<44||rr.top<0||rr.bottom>innerHeight+4||rr.left<0||rr.right>innerWidth+3||overlap(rr,mr))fail.push([a,lang,r.tag,'geometry',e.className,Math.round(rr.left),Math.round(rr.top),Math.round(rr.width),Math.round(rr.height)])}
    for(const e of answers){const pic=e.querySelector('.odd110art'),label=e.querySelector('b'),ar=rect(pic),lr=rect(label),er=rect(e),k=+pic.dataset.oddChoice;minArt=Math.min(minArt,ar.width,ar.height);if(ar.width<70||ar.height<70||ar.bottom>lr.top+2||lr.bottom>er.bottom+1||lr.left<er.left-1||lr.right>er.right+1||ar.left<er.left-1||ar.right>er.right+1)fail.push([a,lang,r.tag,'art/label',ar.width,ar.height,lr.bottom-er.bottom,lr.right-er.right,ar.bottom-lr.top]);const speaker=e.closest('.odd110tile')?.querySelector('.odd110hear');if(!speaker||overlap(rect(speaker),ar)||overlap(rect(speaker),lr))fail.push([a,lang,r.tag,'speaker overlaps image or label']);const want=r.i===17&&k===0?'goat':'abc'[k];if(!getComputedStyle(pic).backgroundImage.includes('odd110-'+want+'.webp'))fail.push([a,lang,r.tag,'picture does not match',k,want])}
    if(document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,'horizontal overflow']);
    hear[0].click();if(ctx9.miss||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'audio scored']);
    answers.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||+tray.querySelector('.odd110art').dataset.oddChoice!==0||tray.getAttribute('aria-label')!==tx9(r.why))fail.push([a,lang,r.tag,'correct/history/rationale']);count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,20)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await run();console.log('Odd110 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,316);assert.equal(r.failureCount,0)}
  for(const [lang,a,tag,v] of [['ms',4,'goat-young',{width:390,height:844}],['en',4,'traffic-stop',{width:320,height:568}],['ms',6,'temperature',{width:667,height:375}],['en',10,'magnetic',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('odd',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('odd');game.bank16[0]=pool20(catalog16.find(x=>x.id==='odd')).find(q=>q.odd110?.tag===tag);render()},{lang,a,tag});
   const source=t.locator('.odd110answer').filter({has:t.locator('[data-odd-choice="0"]')}),target=t.locator('.odd110tray');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('ODD110_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===4&&lang==='ms'){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await target.locator('.odd110art').getAttribute('data-odd-choice')),0)
  }
  console.log('Odd110 actual drag/tap, non-scoring speech, correct explanation and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of odd110Hidden)e.style.display=v;delete window.odd110Hidden;game=null;screen='hub'})}
};
