const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.market53Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of market53Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const out=await t.evaluate(()=>{
   let n=0,errors=[];
   const id='makanCari',kind='market';
   for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(id,[]);
    const m=catalog16.find(x=>x.id===id),qs=pool20(m).filter(q=>q.market53);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const root=ctx9.b.querySelector('.market53stage'),answers=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.market53hear')],pics=[...root.querySelectorAll('.market53choice .market53art')],cart=root.querySelector('.market53cart'),right=ctx9.demo()[0],before=game.at16,fail=[];
     if(answers.length!==2||hear.length!==2||pics.length!==2||!right||!right.innerHTML.includes('market53-a.webp'))fail.push('two choices and correct image');
     if(!right?.hear17?.length||right.hear17[0]!==option17(q,q.right)[0]||!ctx9.voice.includes(q.voice[0]))fail.push('speech');
     if(pics.some(p=>p.getBoundingClientRect().width<75)||answers.some(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44}))fail.push('image/answer size');
     for(const el of [...answers,...hear,cart]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.top<0||r.bottom>innerHeight+5)fail.push([el.className,Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom),innerHeight])}
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     hear[0]?.click();if(ctx9.miss||game.testPass||game.at16!==before)fail.push('speaker scored');
     answers.find(e=>e!==right)?.click();
     if(ctx9.miss!==1||game.testPass||game.at16!==before||cart.classList.contains('market53found'))fail.push('wrong accepted');
     right?.click();if(!game.testPass||game.at16!==before+1||!cart.classList.contains('market53found')||cart.getAttribute('aria-label')!==tx9(q.market53.why)||!cart.querySelector('.market53slot .market53art').style.backgroundImage.includes('market53-a.webp'))fail.push('correct/rationale');
     if(book19(m).bank16.some(x=>identity17(m,x)===identity17(m,q)))fail.push('history not saved');
     if(fail.length)errors.push([id,lang,a,q.market53.tag,fail]);n++;
    }
   }
   return {n,errors}
  });
  console.log('Market layouts',JSON.stringify(out));assert.deepEqual(out,{n:380,errors:[]});
  const arts=await t.evaluate(async()=>Promise.all(['market53-a','market53-b'].map(async k=>{const im=new Image();im.src='./'+k+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));
  assert.deepEqual(arts,Array(2).fill([1250,1250]));
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;keep20('makanCari',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('makanCari',true);const q=pool20(catalog16.find(m=>m.id==='makanCari')).find(q=>q.market53?.i===0);game.bank16[0]=q;game.part16=null;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.market53found')));
  console.log('Market: 380 age-language layouts, two atlases, listening, correct/wrong, unique history and pointer drag');
 }finally{await t.evaluate(()=>{for(const [e,d] of market53Hidden||[])e.style.display=d;delete window.market53Hidden})}
};
