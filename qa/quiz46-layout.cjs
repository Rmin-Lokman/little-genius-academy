const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.quiz46Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of quiz46Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const out=await t.evaluate(()=>{
   let n=0,errors=[];
   for(const lang of ['ms','en'])for(const a of [5,10]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20('planetKuiz',[]);
    const m=catalog16.find(x=>x.id==='planetKuiz'),qs=pool20(m).filter(q=>q.quiz46);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const right=ctx9.demo()[0],buttons=[...ctx9.b.querySelectorAll('.answer16')],speakers=[...ctx9.b.querySelectorAll('.quiz46hear')],observe=ctx9.b.querySelector('.quiz46observe'),zoom=ctx9.b.querySelector('.quiz46zoom'),scene=observe?.querySelector('.quiz46art'),fail=[];
     if(!right||!scene||scene.getBoundingClientRect().width<70||right.getAttribute('aria-label')!==tx9(option17(q,q.right)[0]))fail.push('answer or art or label');
     if(buttons.length!==3||speakers.length!==buttons.length)fail.push('audio count');
     for(const el of [...buttons,...speakers,observe]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.bottom>innerHeight+5||r.top<0)fail.push('geometry '+Math.round(r.bottom)+'/'+innerHeight)}
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     const start=game.at16;
     speakers[0]?.click();if(ctx9.miss||game.testPass||game.at16!==start)fail.push('audio scored');
     observe?.click();if(zoom?.hidden||game.at16!==start||game.testPass)fail.push('zoom');
     if(zoom&&!zoom.hidden){const r=zoom.querySelector('.quiz46art').getBoundingClientRect();if(r.width<200||r.bottom>innerHeight+5)fail.push('zoom geometry')}
     zoom?.querySelector('.quiz46close').click();if(!zoom?.hidden)fail.push('zoom close');
     buttons.find(e=>e!==right)?.click();if(ctx9.miss!==1||game.testPass||game.at16!==start)fail.push('wrong-scored');
     right?.click();if(!game.testPass||game.at16!==start+1||!observe?.classList.contains('quiz46found'))fail.push('correct-not-scored');
     if(fail.length)errors.push([lang,a,q.fact20,fail]);n++
    }
   }
   return {n,errors}
  });
  console.log('Astronomy layouts',JSON.stringify(out));assert.deepEqual(out,{n:58,errors:[]});
  const art=await t.evaluate(async()=>{const im=new Image();im.src='./quiz46.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});assert.deepEqual(art,[1230,1230]);
  console.log('Offline astronomy: 58 illustrated layouts, separate speech, close-up observation, correct/wrong button paths verified');
 }finally{await t.evaluate(()=>{for(const [e,d] of window.quiz46Hidden||[])e.style.display=d;delete window.quiz46Hidden})}
}
