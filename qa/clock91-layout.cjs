const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();await t.evaluate(()=>{window.c91hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of c91hidden)e.style.display='none';window.scrollTo(0,0)});
 const tests=async()=>t.evaluate(async()=>{
  let count=0,min=Infinity,fails=[],moves=0;const m=catalog16.find(m=>m.id==='jam');
  for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20('jam',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('jam');
   const bank=pool20(m),applied=bank.filter(q=>q.clock91.kind==='applied'),time=bank.filter(q=>q.clock91.kind==='time'),math=bank.filter(q=>q.clock91.kind==='addition');
   const rows=applied.concat(time.slice(0,2),time.slice(-2),math.filter(q=>q.clock91.start===60||q.clock91.start===675));
   for(const q of [...new Set(rows)]){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,root=ctx9.b.querySelector('.c91stage'),dial=root.querySelector('.c91dial'),buttons=[...root.querySelectorAll('.c91choices button')].filter(e=>e.getBoundingClientRect().width&&e.getBoundingClientRect().height),rect=e=>e.getBoundingClientRect(),meter=root.querySelector('.meter16');
    const bounds=[dial,...buttons,...root.querySelectorAll('.c91scene,.c91readout,.c91ticket')];
    const bad=bounds.filter(e=>{const r=rect(e);return r.bottom>innerHeight+4||r.left<-2||r.right>innerWidth+2||(r.top<rect(meter).bottom-2&&r.left<rect(meter).right-1&&r.right>rect(meter).left+1&&r.bottom>rect(meter).top+1)});
    const touch=Math.min(...buttons.map(e=>Math.min(rect(e).width,rect(e).height)));min=Math.min(min,touch);
    if(bad.length||touch<43||document.documentElement.scrollWidth>innerWidth+3){if(!fails.length){const detail=[...document.querySelectorAll('.bar9,.ask9,.board9,.c91stage,.meter16,.c91board,.c91clockbox,.c91modelPair,.c91dial,.c91scene,.c91choices,.c91hands,.c91steps,.c91confirm,.c91readout,.c91hands button,.c91steps button')].map(e=>{const r=rect(e),s=getComputedStyle(e);return [e.className,[r.width,r.height,r.top,r.bottom].map(Math.round),s.display,s.height,s.minHeight,s.margin,s.padding,s.gap,s.transform]});fails.push(['geometry',detail])}fails.push([lang,a,q.clock91.tag,'layout',touch,buttons.filter(e=>Math.min(rect(e).width,rect(e).height)<43).map(e=>[e.className,Math.round(rect(e).width),Math.round(rect(e).height)]),bad.map(e=>[e.className,Math.round(rect(e).bottom),Math.round(rect(e).width)]),innerHeight,Math.round(rect(root).top),Math.round(rect(root).height),getComputedStyle(root).transform]);}
    if(q.clock91.kind==='applied'){const pic=root.querySelector('.c91scene');if(!pic||rect(pic).width<75||rect(pic).height<75)fails.push([lang,a,q.clock91.tag,'scene',pic&&rect(pic).width])}
    const r=q.clock91,hist=identity17(m,q);
    if(r.mode==='set'){
     const check=root.querySelector('.c91confirm');check.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fails.push([lang,a,r.tag,'wrong-set accepted']);
     for(let i=0;i<18&&!g.testPass;i++){const el=ctx9.demo()[0];if(!el||!el.isConnected){fails.push([lang,a,r.tag,'missing hint']);break}el.click();moves++}
     const [h,mi]=clock91handAngles(r.target);if(+dial.dataset.hourAngle!==h||+dial.dataset.minuteAngle!==mi)fails.push([lang,a,r.tag,'wrong final hand geometry'])
    }else{const right=ctx9.demo()[0],wrong=buttons.find(x=>x.classList.contains('c91answer')&&x!==right);root.querySelector('.c91listen').click();if(g.testPass||ctx9.miss)fails.push([lang,a,r.tag,'listen scored']);wrong.click();if(ctx9.miss!==1||g.testPass)fails.push([lang,a,r.tag,'wrong choice accepted']);right.click()}
    if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('c91complete')||!reads20('jam').includes(hist))fails.push([lang,a,r.tag,'finish/history',g.testPass,g.at16,g.base17]);
    if(++count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,min,moves,failureCount:fails.length,examples:fails.slice(0,30)}
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await tests();console.log('Clock91 layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0);assert.ok(r.count>=250)
  }
  await t.setViewportSize({width:390,height:844});await t.evaluate(()=>{state=defaults();state.lang='ms';p().age=7;keep20('jam',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('jam');game.bank16[0]=pool20(catalog16.find(m=>m.id==='jam')).find(q=>q.fact20==='clock:8:30');render()});
  const dial=t.locator('.c91dial'),d=await dial.boundingBox();assert.ok(d);
  // Actual mouse/pointer drag around the centre to the number eight, then a
  // real touchscreen tap for the minute hand. Neither movement scores.
  const mid={x:d.x+d.width/2,y:d.y+d.height/2},p={x:mid.x+d.width*.34*Math.sin(8*Math.PI/6),y:mid.y-d.height*.34*Math.cos(8*Math.PI/6)};
  await t.mouse.move(mid.x,mid.y-d.height*.25);await t.mouse.down();await t.mouse.move(p.x,p.y,{steps:10});await t.mouse.up();
  assert.match(await t.locator('.c91readout').innerText(),/^8:00$/);
  await t.locator('[data-hand="minute"]').tap();await t.locator('[data-pos="6"]').tap();assert.equal(await t.locator('.c91readout').innerText(),'8:30');assert.equal(await t.evaluate(()=>!!game.testPass),false);
  await t.waitForTimeout(220);
  const actual=await dial.evaluate(e=>{const a=el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return (Math.atan2(m.b,m.a)*180/Math.PI+360)%360};return [a(e.querySelector('.c91h')),a(e.querySelector('.c91m'))]});
  assert.ok(Math.abs(actual[0]-255)<1&&Math.abs(actual[1]-180)<1,'settled hand geometry '+actual);
  const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let i=0;i<jpg.length;i+=16000)console.log('CLOCK91_IMAGE '+i/16000+' '+jpg.slice(i,i+16000));
  await t.locator('.c91confirm').tap();assert.equal(await t.evaluate(()=>game.testPass),true);console.log('Clock91 real drag/touch and history PASS')
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of c91hidden)e.style.display=v;delete window.c91hidden;game=null;screen='hub'})}
};
