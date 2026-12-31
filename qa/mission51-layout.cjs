const assert=require('node:assert/strict');
module.exports=async function(t){
 await t.evaluate(()=>{window.mission51Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of mission51Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
  const result=await t.evaluate(()=>{
   let count=0,errors=[];
   for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20('land14',[]);
    const m=catalog16.find(v=>v.id==='land14'),qs=pool20(m).filter(q=>q.mission51);
    game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('land14',true);
    for(const q of qs){
     game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
     const root=ctx9.b.querySelector('.mission51stage'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.mission51hear')],observe=root.querySelector('.mission51observe'),art=observe.querySelector('.mission51art'),zoom=root.querySelector('.mission51zoom'),right=ctx9.demo()[0],start=game.at16,fail=[];
     if(buttons.length!==3||speakers.length!==3||!right||art.getBoundingClientRect().width<70)fail.push('choices/art');
     for(const el of [...buttons,...speakers,observe]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.top<0||r.bottom>innerHeight+5)fail.push([el.className,Math.round(r.width),Math.round(r.height),Math.round(r.bottom),innerHeight])}
     if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
     speakers[0]?.click();if(ctx9.miss||game.testPass||game.at16!==start)fail.push('speaker scored');
     observe.click();if(zoom.hidden||game.at16!==start)fail.push('zoom');
     if(!zoom.hidden&&zoom.querySelector('.mission51art').getBoundingClientRect().width<200)fail.push('zoom size');
     zoom.querySelector('.mission51close').click();if(!zoom.hidden)fail.push('zoom close');
     buttons.find(el=>el!==right)?.click();if(ctx9.miss!==1||game.testPass||game.at16!==start)fail.push('wrong accepted');
     right?.click();if(!game.testPass||game.at16!==start+1||!observe.classList.contains('mission51found')||observe.getAttribute('aria-label')!==tx9(q.mission51.why))fail.push('correct/rationale');
     if(book19(m).bank16.some(x=>identity17(m,x)===identity17(m,q)))fail.push('history not saved');
     if(fail.length)errors.push([lang,a,q.mission51.tag,fail]);count++
    }
   }
   return {count,errors}
  });
  console.log('Mission layouts',JSON.stringify(result));assert.deepEqual(result,{count:250,errors:[]});
  const art=await t.evaluate(async()=>{const im=new Image();im.src='./misi51.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});
  assert.deepEqual(art,[1250,1250]);
  await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=5;keep20('land14',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('land14',true);game.bank16[0]=pool20(catalog16.find(m=>m.id==='land14')).find(q=>q.mission51?.i===0);game.part16=null;render()});
  const points=await t.evaluate(()=>ctx9.demo().map(el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.mission51found')));
  console.log('Offline mission: 250 layouts, art, listening, zoom, wrong/correct scoring, history and pointer drag');
 }finally{await t.evaluate(()=>{for(const [e,d] of window.mission51Hidden||[])e.style.display=d;delete window.mission51Hidden})}
}
