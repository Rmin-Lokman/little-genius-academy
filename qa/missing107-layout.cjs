const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();await t.evaluate(()=>{window.missing107Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of missing107Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity;const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='number15'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const bank=book19(m).bank16,sorted=bank.slice().sort((x,y)=>Math.max(...x.missing107.full)-Math.max(...y.missing107.full)),rows=a<=6?bank:[...bank.filter((q,i)=>i%Math.ceil(bank.length/70)===0),...sorted.slice(0,8),...sorted.slice(-14)].filter((q,i,ar)=>ar.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.missing107,root=ctx9.b.querySelector('.missing107stage'),choices=[...root.querySelectorAll('.missing107answer')],stones=[...root.querySelectorAll('.missing107stone')],gap=root.querySelector('.missing107gap'),meter=root.querySelector('.meter16'),key=identity17(m,q),mr=rect(meter);
    const geometry=phase=>{
     const controls=choices.concat(gap),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(min,minTouch);
     const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
     if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.key,phase,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
     for(const e of [...choices,...stones]){const range=document.createRange();range.selectNodeContents(e.querySelector('b')||e);const txt=range.getBoundingClientRect(),p=rect(e);if(txt.left<p.left+1||txt.right>p.right-1||txt.top<p.top-1||txt.bottom>p.bottom+1)fail.push([a,lang,r.key,phase,'clipped number',e.textContent,txt.width,p.width])}
    };
    geometry('initial');
    if(stones.map(e=>e.textContent).join(',')!==r.shown.map(n=>n??'?').join(',')||choices.length!==3)fail.push([a,lang,r.key,'initial numbers']);
    choices.find(e=>+e.textContent!==r.mid).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.key,'wrong accepted']);
    ctx9.demo()[0].click();if(+gap.textContent!==r.mid||!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('missing107complete'))fail.push([a,lang,r.key,'correct/history']);
    geometry('filled');count++;if(count%25===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,minTouch,failureCount:fail.length,fail:fail.slice(0,25)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await test();console.log('Missing107 layouts',JSON.stringify({viewport:v,...r}));assert.ok(r.count>=600);assert.equal(r.failureCount,0)}
  for(const [lang,a,v] of [['ms',5,{width:390,height:844}],['en',6,{width:320,height:568}],['ms',10,{width:667,height:375}],['en',10,{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a})=>{state=defaults();state.lang=lang;p().age=a;keep20('number15',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('number15');game.bank16[0]=pool20(catalog16.find(x=>x.id==='number15')).filter(q=>q.missing107.min===a).at(-1);render()},{lang,a});
   const source=t.locator('.missing107answer').filter({hasText:new RegExp('^'+await t.evaluate(()=>game.current17.missing107.mid)+'$')}),target=t.locator('.missing107gap');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('MISSING107_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===5){const x=await source.boundingBox(),y=await target.boundingBox();await t.mouse.move(x.x+x.width/2,x.y+x.height/2);await t.mouse.down();await t.mouse.move(y.x+y.width/2,y.y+y.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await target.innerText()),await t.evaluate(()=>game.current17.missing107.mid))
  }
  console.log('Missing107 actual drag/tap, genuine missing number and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of missing107Hidden)e.style.display=v;delete window.missing107Hidden;game=null;screen='hub'})}
};
