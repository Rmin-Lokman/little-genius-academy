const assert=require('node:assert/strict');
module.exports=async function(t){
 const original=t.viewportSize();
 await t.evaluate(()=>{window.colour61Hidden=[document.querySelector('body>section'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of colour61Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=async all=>t.evaluate(all=>{
  let n=0,errors=[];
  for(const lang of ['ms','en'])for(const a of (all?[2,3,4,5,6,7,8,9,10]:[3,6]))for(const id of ['selipar','balang','wau','crayon12','warnaPadan','swap14']){
   state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(id,[]);
   const m=catalog16.find(x=>x.id===id);if(!m||m.min>a)continue;const qs=pool20(m).filter(q=>q.colour61);if(!qs.length)continue;
   game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
   for(const q of qs){
    game.at16=game.base17;game.testPass=false;game.bank16[0]=q;game.part16=null;render();
    const root=ctx9.b.querySelector('.colour61stage'),answers=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.spatial57hear')],art=root.querySelector('.spatial57art'),target=root.querySelector('.spatial57target'),right=ctx9.demo()[0],before=game.at16,fail=[];
    if(answers.length!==2||hear.length!==2||!art||!right)fail.push('choices');
    if(!right?.hear17?.length||right.hear17[0]!==option17(q,q.right)[0]||!ctx9.voice.includes(q.voice[0]))fail.push('speech');
    const artWidth=art?.getBoundingClientRect().width||0,miniWidths=[...root.querySelectorAll('.spatial57choice .spatial57mini')].map(e=>e.getBoundingClientRect().width);if(artWidth<110||miniWidths.some(w=>w<70))fail.push(['picture too small',Math.round(artWidth),miniWidths.map(Math.round)]);
    for(const el of [...answers,...hear,target]){const r=el.getBoundingClientRect();if(r.width<44||r.height<44||r.top<0||r.bottom>innerHeight+5)fail.push([el.className,Math.round(r.width),Math.round(r.height),Math.round(r.top),Math.round(r.bottom),innerHeight])}
    if(ctx9.b.scrollWidth>ctx9.b.clientWidth+6)fail.push('wide');
    hear[0]?.click();if(ctx9.miss||game.testPass||game.at16!==before)fail.push('speaker scored');
    answers.find(e=>e!==right)?.click();
    if(ctx9.miss!==1||game.testPass||game.at16!==before||target.classList.contains('spatial57done'))fail.push('wrong accepted');
    right?.click();if(!game.testPass||game.at16!==before+1||!target.classList.contains('spatial57done')||target.getAttribute('aria-label')!==tx9(q.colour61.why))fail.push('correct/rationale');
    if(book19(m).bank16.some(x=>identity17(m,x)===identity17(m,q)))fail.push('history not saved');
    if(fail.length)errors.push([lang,a,q.colour61.tag,fail]);n++
   }
  }
  return {n,errors}
 },all);
 const select=async(lang,a,i)=>t.evaluate(({lang,a,i})=>{
  state=defaults();state.lang=lang;p().age=a;const id=colour61rows.find(r=>r[2]===i)[0];keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id,true);
  const q=pool20(catalog16.find(m=>m.id===id)).find(q=>q.colour61?.source===i);game.bank16[0]=q;game.part16=null;render()
 },{lang,a,i});
 try{
  const main=await run(true);console.log('Daily colour layouts',JSON.stringify(main));assert.deepEqual(main,{n:356,errors:[]});
  const other=[];
  for(const v of [{width:375,height:667},{width:844,height:390}]){
   await t.setViewportSize(v);const result=await run(false);other.push([v,result]);console.log('Daily colour viewport',JSON.stringify({v,result}));assert.deepEqual(result,{n:68,errors:[]});
  }
  console.log('Daily colour compact and landscape layouts',JSON.stringify(other));
  await t.setViewportSize(original);
  const art=await t.evaluate(async()=>{const im=new Image();im.src='./colour61-scenes.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]});assert.deepEqual(art,[1200,850]);
  for(const [lang,a,i] of [['ms',3,2],['en',4,9],['ms',5,11],['en',3,15],['ms',4,20],['en',4,23]]){
   await select(lang,a,i);await t.waitForTimeout(300);
   const jpg=(await t.screenshot({type:'jpeg',quality:65})).toString('base64');
   // Diagnostic screenshots contain only synthetic child profiles. Log
   // small numbered chunks so visual QA survives a disconnected executor.
   for(let n=0;n<jpg.length;n+=16000)console.log('DAILYCOLOUR61_IMAGE '+lang+'-'+a+' '+(n/16000)+' '+jpg.slice(n,n+16000))
  }
  for(const i of [2,5,10,15,20,23]){
  await select('ms',4,i);
  const points=await t.evaluate(()=>ctx9.demo().map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}));
  await t.mouse.move(...points[0]);await t.mouse.down();await t.mouse.move(...points[1],{steps:12});await t.mouse.up();
  assert.ok(await t.evaluate(()=>game.testPass&&!!ctx9.b.querySelector('.spatial57done')));
  }
  const exhausted=await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=3;const id='selipar',m=catalog16.find(x=>x.id===id);keep20(id,[]);const bank=book19(m).bank16;keep20(id,bank.map(q=>identity17(m,q)));game=null;screen='hub';begin17(id,true);const result=[game===null,book19(m).bank16.length];keep20(id,[]);return result});assert.deepEqual(exhausted,[true,0]);
  console.log('Daily colour60: age-language render, exact atlas, non-scoring listening, wrong/correct action, persistent history and pointer drag PASS')
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,d] of colour61Hidden||[])e.style.display=d;delete window.colour61Hidden})}
};
