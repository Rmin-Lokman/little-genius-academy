const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.count97Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of count97Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minTouch=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='numKira'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   let rows=book19(m).bank16;if(!all&&a>=7)rows=rows.filter(q=>q.count97.kind!=='place'||[11,18,19,20,21,29,30,49,67,87,99,100,111,199,234,290,490,599,699,700].includes(q.count97.n)).concat(rows.filter(q=>q.count97.kind==='place').slice(0,15)).filter((q,i,arr)=>arr.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.count97,root=ctx9.b.querySelector('.count97stage'),pieces=[...root.querySelectorAll('[data-count-value]')],opts=[...root.querySelectorAll('.count97answer')],speakers=[...root.querySelectorAll('.count97listen')],reset=root.querySelector('.count97reset'),tally=root.querySelector('.count97tally'),slot=root.querySelector('.count97slot'),meter=root.querySelector('.meter16'),right=ctx9.demo()[0],key=identity17(m,q),mr=rect(meter);
    const controls=pieces.concat(opts,speakers,[reset,slot]),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
    if(controls.some(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr))||min<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.kind,r.n,'layout',min,Math.max(...controls.map(e=>Math.round(rect(e).bottom))),innerHeight,{scrollWidth:document.documentElement.scrollWidth,innerWidth,clipped:controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44).map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).right),Math.round(rect(e).top),Math.round(rect(e).bottom),overlap(rect(e),mr)])}]);
    for(const el of opts){const digit=el.querySelector('.count97digit');if(!digit){fail.push([a,lang,r.kind,r.n,'missing visible numeral']);continue}const dr=rect(digit),er=rect(el);if(dr.left<er.left-1||dr.right>er.right+1||dr.top<er.top-1||dr.bottom>er.bottom+1||dr.height>parseFloat(getComputedStyle(digit).fontSize)*1.75)fail.push([a,lang,r.kind,r.n,'wrapped or clipped numeral',digit.textContent,dr.width,dr.height,er.width,er.height])}
    if(+right.textContent!==r.n||pieces.reduce((s,e)=>s+ +e.dataset.countValue,0)!==r.n)fail.push([a,lang,r.kind,r.n,'quantity']);
    if(r.kind==='place')for(const e of pieces){if(e.querySelectorAll('.count97block').length!==+e.dataset.quantity||+e.dataset.countValue!==+e.dataset.unit*+e.dataset.quantity)fail.push([a,lang,r.kind,r.n,'block size'])}
    const target=pieces.find(e=>+e.dataset.countValue>0),other=pieces.find(e=>+e.dataset.countValue===0);if(other){other.click();if(+tally.textContent!==0||other.getAttribute('aria-pressed')!=='false')fail.push([a,lang,r.kind,r.n,'distractor counted'])}
    target.click();const first=+target.dataset.countValue;target.click();if(+tally.textContent!==first||g.testPass||ctx9.miss)fail.push([a,lang,r.kind,r.n,'duplicate counted']);
    for(const e of pieces.filter(x=>x!==target))e.click();if(+tally.textContent!==r.n)fail.push([a,lang,r.kind,r.n,'total incorrect']);
    reset.click();if(+tally.textContent!==0||pieces.some(e=>e.getAttribute('aria-pressed')!=='false'))fail.push([a,lang,r.kind,r.n,'reset']);
    speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,r.kind,r.n,'listen scored']);
    opts.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.kind,r.n,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||+slot.textContent!==r.n)fail.push([a,lang,r.kind,r.n,'finish/history']);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,failureCount:fail.length,fail:fail.slice(0,30)}
 },all);
 try{
  for(const [v,all] of [[{width:390,height:844},true],[{width:320,height:568},true],[{width:375,height:667},false],[{width:667,height:375},false],[{width:820,height:1080},false]]){
   await t.setViewportSize(v);const r=await test(all);console.log('Count97 layouts',JSON.stringify({viewport:v,all,...r}));assert.ok(r.count>=200);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,tag,v] of [['ms',3,'quantity:3',{width:390,height:844}],['en',4,'count97:subset:2/2',{width:320,height:568}],['ms',8,'quantity:698',{width:667,height:375}],['en',10,'quantity:347',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('numKira',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numKira');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numKira')).find(q=>q.fact20===tag);render()},{lang,a,tag});
   const pieces=t.locator('.count97stage [data-count-value]');await pieces.first().tap();
   await t.waitForTimeout(180);let jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('COUNT97_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.count97answer').nth(i),target=t.locator('.count97slot');
   if(a===4){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Count97 exact manipulatives, same-item prevention, real drag/tap and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of count97Hidden)e.style.display=v;delete window.count97Hidden;game=null;screen='hub'})}
};
