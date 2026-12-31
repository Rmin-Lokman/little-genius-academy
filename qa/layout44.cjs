const assert=require('node:assert/strict');
module.exports=async function layout44(t){
 // The report and install controls on the isolated QA page are not present in
 // production. Exclude them only during geometry checks, not the game itself.
 await t.evaluate(()=>{window.layout44Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of window.layout44Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const plantRendered=await t.evaluate(()=>{
   let n=0,invalid=[];
   for(const lang of ['ms','en'])for(const a of [4,10]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
    const m=catalog16.find(x=>x.id==='plant14'),questions=pool20(m).filter(q=>q.plant43);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;
    begin17(m.id,true);
    for(const q of questions){
     game.bank16[game.at16-game.base17]=q;game.part16=null;render();
     const right=ctx9.demo()[0],pic=ctx9.b.querySelector('.space39scene .plant43art'),speakers=[...ctx9.b.querySelectorAll('.hear43')],choices=[...ctx9.b.querySelectorAll('.answer16')],prior=game.at16;
     const fail=[!right?'answer':null,!pic||pic.getBoundingClientRect().width<70?'art':null,right?.getAttribute('aria-label')!==tx9(option17(q,q.right)[0])?'label':null,speakers.length!==choices.length||speakers.length!==(a<5?2:3)?'audio':null,ctx9.b.scrollWidth>ctx9.b.clientWidth+6?'wide':null,...choices.flatMap(el=>{const r=el.getBoundingClientRect();return [r.width<44||r.height<44?'small':null,r.bottom>innerHeight+5?'bottom:'+Math.round(r.bottom)+'>'+innerHeight:null]})].filter(Boolean);if(fail.length)invalid.push([lang,a,q.plant43.tag,fail]);
     speakers[0]?.click();if(game.at16!==prior||ctx9.miss||game.testPass)invalid.push('speaker scored');
     n++;
    }
   }
   return [n,invalid]
  });
  assert.deepEqual(plantRendered,[120,[]]);
  const plantArt=await t.evaluate(async()=>Promise.all([0,1].map(async i=>{const im=new Image();im.src='./kebun43-'+i+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));
  assert.deepEqual(plantArt,[[1230,1230],[1230,1230]]);
  console.log('Offline 120 plant question layouts, art, large touch targets, no overflow and non-scoring audio controls verified');

  const bodyRendered=await t.evaluate(()=>{
   let n=0,old=0,invalid=[];
   for(const lang of ['ms','en'])for(const [id,a] of [['badanKenal',2],['badanKenal',10],['badanSentuh',3],['badanSentuh',10]]){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
    const m=catalog16.find(x=>x.id===id);keep20(id,[]);
    const qs=book19(m).bank16.filter(q=>q.body44||id==='badanSentuh'&&q.hot44);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const right=ctx9.demo()[0],buttons=[...ctx9.b.querySelectorAll('.answer16')],rects=buttons.map(el=>el.getBoundingClientRect()),fail=[];
     const label=option17(q,q.right)[0];
     if(!right||!label||!buttons.includes(right))fail.push('missing-answer');
     if(q.hot44){
      if(!ctx9.b.querySelector('.hot44board')||right?.getAttribute('aria-label')!==tx9(label))fail.push('board/label');
      if(buttons.length!==Math.min(a<5?2:3,q.opts.length))fail.push('count');
      if(buttons.some(el=>el.classList.contains('clue27')))fail.push('hint');
      for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
       const x=rects[i],y=rects[j];
       if(Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2)fail.push('overlap');
      }
     }
     if(q.body44&&!ctx9.b.querySelector('.body44scene .body44art'))fail.push('art');
     if(rects.some(r=>r.width<44||r.height<44||r.bottom>innerHeight+5||r.top<0))fail.push('geometry:'+rects.map(r=>[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),Math.round(r.bottom)]).join(';')+'/'+innerHeight);
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     const wrong=buttons.find(x=>x!==right),start=game.at16;
     wrong?.click();if(ctx9.miss!==1||game.testPass||game.at16!==start)fail.push('wrong-scored');
     right?.click();if(!game.testPass||game.at16!==start+1)fail.push('right-not-scored');
     if(fail.length)invalid.push([id,lang,a,q.fact20,fail]);
     if(q.body44)n++;else old++;
    }
   }
   return {n,old,invalid}
  });
  console.log('Body44 game layouts:',bodyRendered.n,'new and',bodyRendered.old,'legacy',bodyRendered.invalid.slice(0,15));
  assert.ok(bodyRendered.n>=100&&bodyRendered.old>=300);
  assert.deepEqual(bodyRendered.invalid,[]);
  const bodyArt=await t.evaluate(async()=>Promise.all(['kenal','aksi','front','back','face','palm','dorsal','foot','mouth'].map(async k=>{const im=new Image();im.src='./body44-'+k+'.webp';await im.decode();return im.naturalWidth})));
  assert.deepEqual(bodyArt,[1230,1230,512,512,512,512,512,512,512]);

 }finally{await t.evaluate(()=>{for(const [e,d] of window.layout44Hidden||[])e.style.display=d;delete window.layout44Hidden})}
};
