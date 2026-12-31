const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.share47Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of share47Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const out=await t.evaluate(()=>{
   let n=0,steps=0,wrongTests=0,errors=[];
   for(const lang of ['ms','en'])for(const a of [4,5,6]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);keep20('share10',[]);
    const m=catalog16.find(x=>x.id==='share10'),qs=pool20(m).filter(q=>q.share47);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const plates=[...ctx9.b.querySelectorAll('.share47plate')],root=ctx9.b.querySelector('.share47stage'),scene=root.querySelector('.share47-scene'),tray=root.querySelector('.share47reserve'),read=()=>[Number(tray.querySelector('.share47number').textContent),...plates.map(el=>Number(el.querySelector('.share47number').textContent))],goal=q.share47.size,fail=[];
     const visibleTake=[...root.querySelectorAll('.share47take:not([hidden])')],initial=read(),total=initial.reduce((a,b)=>a+b,0),start=game.at16;
     if(!scene||scene.getBoundingClientRect().width<70||JSON.stringify(initial)!==JSON.stringify([q.share47.reserve,...q.share47.counts]))fail.push('art/counts');
     for(const el of [...plates,...visibleTake]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.top<0||r.bottom>innerHeight+5)fail.push('geometry:'+Math.round(r.bottom)+'/'+innerHeight)}
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     const [s0]=ctx9.demo(),wrong=plates.find((el,i)=>i!==Number(s0.dataset.v)&&initial[i+1]>=goal);
     if(wrong){s0.click();wrong.click();wrongTests++;if(ctx9.miss!==1||game.testPass||game.at16!==start||JSON.stringify(read())!==JSON.stringify(initial))fail.push('wrong transfer')}
     let k=0;
     while(!game.testPass&&k<12){
      const [src,dest]=ctx9.demo();if(!src||!dest||src.hidden){fail.push('missing-source');break}
      const before=read(),position=src.dataset.v==='reserve'?0:Number(src.dataset.v)+1,dst=Number(dest.dataset.t)+1,expected=before.slice();
      expected[position]--;expected[dst]++;src.click();
      if(game.testPass||game.at16!==start||JSON.stringify(read())!==JSON.stringify(before))fail.push('tap source scored');
      dest.click();const after=read();if(JSON.stringify(after)!==JSON.stringify(expected)||after.reduce((a,b)=>a+b,0)!==total)fail.push('wrong count');
      if(!game.testPass&&game.at16!==start)fail.push('early score');k++;steps++
     }
     if(!game.testPass||game.at16!==start+1||!root.classList.contains('share47done')||read()[0]!==0||read().slice(1).some(x=>x!==goal))fail.push('not fully balanced');
     if(fail.length)errors.push([lang,a,q.fact20,fail]);n++
    }
   }
   return {n,steps,wrongTests,errors}
  });
  console.log('Fair-sharing layouts',JSON.stringify(out));assert.equal(out.n,126);assert.ok(out.steps>=126&&out.wrongTests>0);assert.deepEqual(out.errors,[]);
  const art=await t.evaluate(async()=>Promise.all(['scene','item'].map(async k=>{const im=new Image();im.src='./share47-'+k+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));assert.deepEqual(art,[[1230,1230],[1230,1230]]);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=4;keep20('share10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('share10',true);const q=pool20(catalog16.find(x=>x.id==='share10')).find(q=>q.share47?.i===0);game.bank16[0]=q;game.part16=null;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(el=>{let r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.share47done')));
  console.log('Offline fair-sharing: 126 age-language layouts, conservation, wrong-target rejection, full-only scoring and pointer drag verified');
 }finally{await t.evaluate(()=>{for(const [e,d] of window.share47Hidden||[])e.style.display=d;delete window.share47Hidden})}
}
