const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.train102Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of train102Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='numTren'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const bank=book19(m).bank16,rows=a<=5?bank:[...bank.filter(q=>q.train102.min===a).sort((x,y)=>x.train102.nums.at(-1)-y.train102.nums.at(-1)).slice(0,14),...bank.filter(q=>q.train102.min===a).sort((x,y)=>y.train102.nums.at(-1)-x.train102.nums.at(-1)).slice(0,14),...bank.slice(0,32)].filter((q,i,all)=>all.indexOf(q)===i);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.train102,root=ctx9.b.querySelector('.train102stage'),tiles=[...root.querySelectorAll('.train102choice')],slots=[...root.querySelectorAll('.train102slot')],meter=root.querySelector('.meter16'),mr=rect(meter),key=identity17(m,q);
    const geometry=()=>{
     const controls=tiles.filter(e=>!e.disabled).concat(slots),min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(minTouch,min);
     const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
     if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.key,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
     for(const el of controls)for(const bit of el.querySelectorAll('.train102art,.train102vehicle>b')){const ar=rect(bit),p=rect(el);if(bit.classList.contains('train102art')){minArt=Math.min(minArt,ar.width);if(ar.width<44)fail.push([a,lang,r.key,'art too small',ar.width])}const range=document.createRange();range.selectNodeContents(bit);const txt=range.getBoundingClientRect();if(ar.left<p.left-1||ar.right>p.right+1||ar.top<p.top-1||ar.bottom>p.bottom+1||bit.tagName==='B'&&(txt.left<p.left-1||txt.right>p.right+1))fail.push([a,lang,r.key,'clipped content',bit.className,ar.width,p.width])}
    };
    geometry();
    if(tiles.length!==r.input.length||slots.length!==r.order.length||tiles.some((el,i)=>+el.dataset.v!==r.input[i]||+el.querySelector('b').textContent!==r.input[i]||+el.querySelector('[data-art]').dataset.art!==r.arts[i]))fail.push([a,lang,r.key,'wrong initial numbers/art']);
    tiles.find(el=>+el.dataset.v!==r.order[0]).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.key,'wrong answer accepted']);
    for(let i=0;i<r.order.length;i++){ctx9.demo()[0].click();if(+slots[i].dataset.number!==r.order[i]||+slots[i].querySelector('b').textContent!==r.order[i])fail.push([a,lang,r.key,'incorrect placed order',i]);if(i<r.order.length-1&&(g.testPass||g.at16!==g.base17))fail.push([a,lang,r.key,'premature scoring',i])}
    geometry();
    if(!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('train102complete'))fail.push([a,lang,r.key,'finish/history']);
    count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  const diag=fail.length?{innerWidth,innerHeight,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,visual:window.visualViewport&&{width:visualViewport.width,height:visualViewport.height,scale:visualViewport.scale},landscape:matchMedia('(orientation:landscape)').matches,nodes:[...document.querySelectorAll('.k9.quest18,.bar9,.ask9,.say9,.board9,.stage16.train102stage,.meter16,.train102board,.train102rail,.train102yard')].map(e=>({cl:e.className,rect:[e.getBoundingClientRect().x,e.getBoundingClientRect().y,e.getBoundingClientRect().width,e.getBoundingClientRect().height],width:getComputedStyle(e).width,maxWidth:getComputedStyle(e).maxWidth,display:getComputedStyle(e).display,transform:getComputedStyle(e).transform}))}:null;return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,8),diag}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await test();console.log('Train102 layouts',JSON.stringify({viewport:v,...r}));assert.ok(r.count>=700);if(r.failureCount){const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('TRAIN102_FAILURE_IMAGE '+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000))}assert.equal(r.failureCount,0)}
  for(const [lang,a,v] of [['ms',4,{width:390,height:844}],['en',5,{width:320,height:568}],['ms',8,{width:667,height:375}],['en',10,{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a})=>{state=defaults();state.lang=lang;p().age=a;keep20('numTren',[]);store17('mathEnrich34.'+active,false);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('numTren');game.bank16[0]=pool20(catalog16.find(x=>x.id==='numTren')).filter(q=>q.train102.min===a).at(-1);render()},{lang,a});
   const r=await t.evaluate(()=>game.current17.train102),source=t.locator('.train102choice[data-v="'+r.order[0]+'"]'),wrong=t.locator('.train102slot[data-t="1"]'),target=t.locator('.train102slot[data-t="0"]');
   if(a===4){
    const s=await source.boundingBox(),w=await wrong.boundingBox(),p=await target.boundingBox();
    await t.mouse.move(s.x+s.width/2,s.y+s.height/2);await t.mouse.down();await t.mouse.move(w.x+w.width/2,w.y+w.height/2,{steps:10});await t.mouse.up();assert.equal(await t.evaluate(()=>ctx9.miss),1);
    await t.mouse.move(s.x+s.width/2,s.y+s.height/2);await t.mouse.down();await t.mouse.move(p.x+p.width/2,p.y+p.height/2,{steps:10});await t.mouse.up();
   }else await source.tap();
   assert.equal(+(await target.getAttribute('data-number')),r.order[0]);
   await t.waitForTimeout(150);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('TRAIN102_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   for(const n of r.order.slice(1))await t.locator('.train102choice[data-v="'+n+'"]').tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Train102 actual drag and touch, all carriage numbers in order and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of train102Hidden)e.style.display=v;delete window.train102Hidden;game=null;screen='hub'})}
};
