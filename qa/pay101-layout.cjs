const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();await t.evaluate(()=>{window.pay101Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of pay101Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='duitBayar'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('enrich36.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const bank=book19(m).bank16,non=bank.filter(q=>!q.pay101.context).sort((x,y)=>x.pay101.due-y.pay101.due),rows=bank.filter(q=>q.pay101.context).concat(non.slice(0,8),non.slice(-8),non.filter(q=>q.pay101.due%100===95||q.pay101.due%100===75).slice(0,8)).filter((q,i,ar)=>ar.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.pay101,root=ctx9.b.querySelector('.pay101stage'),units=[...root.querySelectorAll('.pay101unit')],confirm=root.querySelector('.pay101submit'),undo=root.querySelector('.pay101undo'),reset=root.querySelector('.pay101reset'),tray=root.querySelector('.pay101tray'),meter=root.querySelector('.meter16'),key=identity17(m,q),mr=rect(meter);
    function geometry(phase){
     const controls=units.concat([confirm,undo,reset]),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
     const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
     if(errors.length||document.documentElement.scrollWidth>innerWidth+3||rect(tray).bottom>innerHeight+4)fail.push([a,lang,r.tag,phase,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
     const arts=[...root.querySelectorAll('.pay101art')],wanted=pay106items(r);
     if(arts.map(e=>+e.dataset.art).join(',')!==wanted.join(','))fail.push([a,lang,r.tag,phase,'wrong visible quantity',arts.length,wanted.length]);
     const receiptRect=rect(root.querySelector('.pay101receipt')),priceRect=rect(root.querySelector('.pay101price'));
     for(const art of arts){const ar=rect(art);minArt=Math.min(minArt,ar.width,ar.height);if(ar.width<44||ar.height<44||overlap(ar,priceRect)||ar.left<receiptRect.left-1||ar.right>receiptRect.right+1||ar.bottom>receiptRect.bottom+1)fail.push([a,lang,r.tag,phase,'art',ar.width,ar.height])}
     if(r.tag==='papaya-kilo'&&root.querySelector('.pay106weight b')?.textContent!=='2 kg')fail.push([a,lang,r.tag,phase,'weight label']);
     for(const el of [confirm,undo,reset]){const range=document.createRange();range.selectNodeContents(el);const b=range.getBoundingClientRect(),p=rect(el);if(b.left<p.left-1||b.right>p.right+1||b.top<p.top-1||b.bottom>p.bottom+1)fail.push([a,lang,r.tag,phase,'clipped action label',el.textContent,b.width,p.width])}
     for(const el of units){const b=rect(el.querySelector('.pay101token')),p=rect(el);if(b.left<p.left-1||b.right>p.right+1||b.top<p.top-1||b.bottom>p.bottom+1)fail.push([a,lang,r.tag,phase,'clipped money',el.dataset.v])}
    }
    geometry('initial');if(root.querySelector('.pay101price').textContent!==pay101receipt(r)||root.querySelector('.pay101paid').textContent!==pay101fmt(0))fail.push([a,lang,r.tag,'price']);
    confirm.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'zero accepted']);
    units[0].click();if(+tray.dataset.paid!==+units[0].dataset.v||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'money tap']);undo.click();if(+tray.dataset.paid!==0)fail.push([a,lang,r.tag,'undo']);units[0].click();reset.click();if(+tray.dataset.paid!==0)fail.push([a,lang,r.tag,'clear']);
    let steps=0;while(+tray.dataset.paid<r.due&&steps++<24){ctx9.demo()[0].click()}if(+tray.dataset.paid!==r.due||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong sum',tray.dataset.paid,r.due]);
    geometry('exact');units[0].click();confirm.click();if(ctx9.miss!==2||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'overpay accepted']);undo.click();if(+tray.dataset.paid!==r.due)fail.push([a,lang,r.tag,'overpay undo']);
    confirm.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!tray.classList.contains('pay101done'))fail.push([a,lang,r.tag,'exact/history']);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,25)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await test();console.log('Pay101 layouts',JSON.stringify({viewport:v,...r}));assert.ok(r.count>=350);assert.equal(r.failureCount,0)}
  for(const [lang,a,tag,v] of [['ms',6,'nasi-lemak-single',{width:390,height:844}],['en',7,'erasers-two',{width:320,height:568}],['ms',8,'case-discount',{width:667,height:375}],['en',10,'tomato-bundle-discount',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('duitBayar',[]);store17('enrich36.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('duitBayar');game.bank16[0]=pool20(catalog16.find(x=>x.id==='duitBayar')).find(q=>q.pay101.tag===tag);render()},{lang,a,tag});
   const value=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.pay101unit[data-v="'+value+'"]'),target=t.locator('.pay101tray');
   if(a===6){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(+(await target.getAttribute('data-paid')),value);
   await t.waitForTimeout(220);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('PAY101_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   for(let j=0;j<24&&!await t.evaluate(()=>game.testPass);j++){const next=await t.evaluate(()=>ctx9.demo()[0].classList.contains('pay101submit')?'submit':ctx9.demo()[0].dataset.v);await (next==='submit'?t.locator('.pay101submit'):t.locator('.pay101unit[data-v="'+next+'"]')).tap()}
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Pay101 true cash payment, wrong amounts, undo/reset, actual drag/tap and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of pay101Hidden)e.style.display=v;delete window.pay101Hidden;game=null;screen='hub'})}
};
