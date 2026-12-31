const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.pack45Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of pack45Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const out=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en'])for(const a of [2,3,10]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20('pack10',[]);
    const m=catalog16.find(x=>x.id==='pack10'),qs=pool20(m).filter(q=>q.pack45);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const [right,bag]=ctx9.demo(),buttons=[...ctx9.b.querySelectorAll('.answer16')],scene=ctx9.b.querySelector('.pack45-scene'),fail=[];
     if(!right||!bag||!scene||scene.getBoundingClientRect().width<70||right.getAttribute('aria-label')!==tx9(option17(q,q.right)[0]))fail.push('answer or art or label');
     for(const el of [...buttons,bag]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.bottom>innerHeight+5||r.top<0)fail.push('geometry '+Math.round(r.bottom)+'/'+innerHeight)}
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     const start=game.at16;
     buttons.find(e=>e!==right)?.click();if(ctx9.miss!==1||game.testPass||game.at16!==start)fail.push('wrong-scored');
     right?.click();if(!game.testPass||game.at16!==start+1||!bag.classList.contains('packed45'))fail.push('correct-not-packed');
     if(fail.length)invalid.push([lang,a,q.fact20,fail]);n++
    }
   }
   return {n,invalid}
  });
  console.log('Packing layouts',JSON.stringify(out));assert.deepEqual(out,{n:102,invalid:[]});
  const art=await t.evaluate(async()=>Promise.all(['scene','item'].map(async kind=>{const im=new Image();im.src='./pack45-'+kind+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));
  assert.deepEqual(art,[[1230,1230],[1230,1230]]);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('pack10',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('pack10',true);const n=game.bank16.findIndex(q=>q.pack45);const q=game.bank16.splice(n,1)[0];game.bank16.unshift(q);game.part16=null;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(el=>{let r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.packed45')));
  console.log('Offline packing: 102 layouts, correct and wrong tap, real mouse drag, and both 3D atlases verified');
 }finally{await t.evaluate(()=>{for(const [e,d] of window.pack45Hidden||[])e.style.display=d;delete window.pack45Hidden})}
}
