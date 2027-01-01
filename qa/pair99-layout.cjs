const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.pair99Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of pair99Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=all=>t.evaluate(async all=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;
  const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='numPair12'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  const actual=e=>{const objects=e.querySelector('.pair99objects');if(objects)return objects.querySelectorAll('[data-art]').length;return [...e.querySelectorAll('.pair99row')].reduce((s,row)=>s+(+row.dataset.unit)*row.querySelectorAll('.pair99block').length,0)};
  for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   let rows=book19(m).bank16;if(!all&&a>=7)rows=rows.filter(q=>q.pair99.kind==='combine'||q.pair99.n<=10||[11,18,19,20,21,29,30,49,67,87,99,100,111,199,234,290,490,599,699,700].includes(q.pair99.n)).concat(rows.filter(q=>q.pair99.kind==='numeral'&&q.pair99.n>10).slice(0,15)).filter((q,i,arr)=>arr.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.pair99,root=ctx9.b.querySelector('.pair99stage'),opts=[...root.querySelectorAll('.pair99answer')],speakers=[...root.querySelectorAll('.pair99listen')],target=root.querySelector('.pair99target'),meter=root.querySelector('.meter16'),right=ctx9.demo()[0],key=identity17(m,q),mr=rect(meter);
    const controls=opts.concat(speakers,[target]),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
    const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
    if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.kind,r.n,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
    if(r.kind==='combine'){const parts=[...target.querySelectorAll('.pair99objects')];if(parts.length!==2||parts[0].querySelectorAll('[data-art]').length!==r.a||parts[1].querySelectorAll('[data-art]').length!==r.b)fail.push([a,lang,r.kind,r.n,'target quantity'])}
    else if(+target.querySelector('.pair99numeral').textContent!==r.n)fail.push([a,lang,r.kind,r.n,'target numeral']);
    if(actual(right)!==r.n)fail.push([a,lang,r.kind,r.n,'right quantity']);
    for(let i=0;i<opts.length;i++){
     const el=opts[i],er=rect(el),n=+g.lastChoices17[i];if(actual(el)!==n)fail.push([a,lang,r.kind,r.n,'incorrect visible count',n,actual(el)]);
     for(const row of el.querySelectorAll('.pair99row'))if(+row.querySelector('.pair99groupCount').textContent!==row.querySelectorAll('.pair99block').length)fail.push([a,lang,r.kind,r.n,'incorrect group label',n]);
     for(const bit of el.querySelectorAll('.pair99art,.pair99block,.pair99row>b,.pair99groupCount')){const b=rect(bit);if(bit.classList.contains('pair99art'))minArt=Math.min(minArt,b.width,b.height);if(b.left<er.left-1||b.right>er.right+1||b.top<er.top-1||b.bottom>er.bottom+1)fail.push([a,lang,r.kind,r.n,'clipped count',n,bit.className,Math.round(b.width),Math.round(b.height),Math.round(b.bottom-er.bottom)])}
    }
    target.click();speakers[0].click();if(g.testPass||g.at16!==g.base17||ctx9.miss)fail.push([a,lang,r.kind,r.n,'listen scored']);
    opts.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.kind,r.n,'wrong accepted']);
    right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('pair99complete'))fail.push([a,lang,r.kind,r.n,'finish/history']);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,25)}
 },all);
 try{
  for(const [v,all] of [[{width:390,height:844},true],[{width:320,height:568},true],[{width:375,height:667},false],[{width:667,height:375},false],[{width:820,height:1080},false]]){
   await t.setViewportSize(v);const r=await test(all);console.log('Pair99 layouts',JSON.stringify({viewport:v,all,...r}));assert.ok(r.count>=200);assert.equal(r.failureCount,0)
  }
  for(const [lang,a,tag,v] of [['ms',3,'quantity:3',{width:390,height:844}],['en',4,'pair99:combine:2/2',{width:320,height:568}],['ms',8,'quantity:698',{width:667,height:375}],['en',10,'quantity:347',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('numPair12',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numPair12');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numPair12')).find(q=>q.fact20===tag);render()},{lang,a,tag});
   await t.locator('.pair99target').tap();await t.waitForTimeout(220);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('PAIR99_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.pair99answer').nth(i),target=t.locator('.pair99target');
   if(a===4){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Pair99 exact visible quantities, actual drag/tap and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of pair99Hidden)e.style.display=v;delete window.pair99Hidden;game=null;screen='hub'})}
};
