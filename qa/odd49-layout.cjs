const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.odd49Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of odd49Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const out=await t.evaluate(()=>{
   let n=0,errors=[];
   for(const lang of ['ms','en'])for(const a of [4,5,6]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20('odd',[]);
    const m=catalog16.find(x=>x.id==='odd'),qs=pool20(m).filter(q=>q.odd49);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const root=ctx9.b.querySelector('.odd49stage'),answers=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.odd49hear')],pics=[...root.querySelectorAll('.odd49choice .odd49art')],tray=root.querySelector('.odd49tray'),right=ctx9.demo()[0],before=game.at16;
     const fail=[];
     if(answers.length!==3||hear.length!==3||pics.length!==3||!right||!right.innerHTML.includes('odd49-a.webp'))fail.push('three choices and correct image');
     if(!right?.hear17?.length||right.hear17[0]!==option17(q,q.right)[0]||!ctx9.voice.includes(q.voice[0]))fail.push('speech');
     if(pics.some(p=>p.getBoundingClientRect().width<70)||answers.some(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44}))fail.push('image/answer size');
     if([...hear,tray].some(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44||r.bottom>innerHeight+5||r.top<0}))fail.push(['audio/tray geometry',innerHeight,...[...hear,tray].map(e=>{const r=e.getBoundingClientRect();return [e.className,Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom)]})]);
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     hear[0]?.click();if(ctx9.miss||game.testPass||game.at16!==before)fail.push('speaker scored');
     const wrong=answers.find(e=>e!==right);wrong?.click();
     if(ctx9.miss!==1||game.testPass||game.at16!==before||tray.classList.contains('odd49found'))fail.push('wrong accepted');
     right?.click();if(!game.testPass||game.at16!==before+1||!tray.classList.contains('odd49found')||tray.getAttribute('aria-label')!==tx9(q.odd49.why))fail.push('correct/rationale');
     if(book19(m).bank16.some(x=>identity17(m,x)===identity17(m,q)))fail.push('history not saved');
     if(fail.length)errors.push([lang,a,q.odd49.tag,fail]);n++;
    }
   }
   return {n,errors}
  });
  console.log('Classification layouts',JSON.stringify(out));assert.equal(out.n,126);assert.deepEqual(out.errors,[]);
  const arts=await t.evaluate(async()=>Promise.all(['a','b','c'].map(async k=>{const im=new Image();im.src='./odd49-'+k+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));
  assert.deepEqual(arts,[[1230,1230],[1230,1230],[1230,1230]]);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('odd',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('odd',true);const q=pool20(catalog16.find(m=>m.id==='odd')).find(q=>q.odd49?.i===0);game.bank16[0]=q;game.part16=null;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.odd49found')));
  console.log('Offline classification: 126 layouts, three unique tiles, speech, wrong answer, scoring, history, pointer drag and three atlases');
 }finally{await t.evaluate(()=>{for(const [e,d] of window.odd49Hidden||[])e.style.display=d;delete window.odd49Hidden})}
};
