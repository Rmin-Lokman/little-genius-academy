const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.label133Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of label133Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,wrong=0,complete=0,fail=[],minTouch=Infinity,minMap=Infinity,renderMs=[],minSeparation=Infinity;
  const id='badanLabel',m=catalog16.find(x=>x.id===id),rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   const rows=pool20(m).filter(q=>q.label133);
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;const start=performance.now();render();ctx9.b.getBoundingClientRect();renderMs.push(performance.now()-start);
    const r=q.label133,g=game,key=identity17(m,q),root=ctx9.b.querySelector('.label133stage'),map=root.querySelector('.label133map'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.label133spot')],token=root.querySelector('.label133token'),good=ctx9.demo()[0],bad=opts.find(e=>e!==good),art=map.querySelector('.label133art');
    const error=(type,detail)=>fail.push([a,lang,r.tag,type,detail]),mr=rect(map),mt=rect(meter),tr=rect(token),ar=rect(art);
    minMap=Math.min(minMap,mr.width,mr.height);
    if(mr.width<175||mr.height<175||mr.bottom>innerHeight+4||mr.top<0||mr.left<0||mr.right>innerWidth+3||overlap(mr,tr)||overlap(mr,mt)||overlap(tr,mt)||tr.bottom>innerHeight+4||tr.width<44||tr.height<44)error('map or token geometry',{map:[mr.x,mr.y,mr.width,mr.height],token:[tr.x,tr.y,tr.width,tr.height],meter:[mt.x,mt.y,mt.width,mt.height],view:[innerWidth,innerHeight]});
    minTouch=Math.min(minTouch,tr.height);
    for(const [i,e] of opts.entries()){const b=rect(e),size=Math.min(b.width,b.height),p=e.dataset.spot==='right'?r.rightPos:r.wrongPos;minTouch=Math.min(minTouch,size);
     if(size<44||b.bottom>mr.bottom+2||b.top<mr.top-2||b.left<mr.left-2||b.right>mr.right+2||opts.slice(i+1).some(o=>overlap(b,rect(o))))error('hotspot geometry',{pos:p,cls:e.className,left:Math.round(b.left),right:Math.round(b.right),top:Math.round(b.top),bottom:Math.round(b.bottom),min:size,map:mr.toJSON()});
     const cx=(b.left+b.width/2-mr.left)/mr.width*100,cy=(b.top+b.height/2-mr.top)/mr.height*100;if(Math.abs(cx-p[0])>.6||Math.abs(cy-p[1])>.6)error('position mismatch',{cx,cy,p});
    }
    const gr=rect(good),br=rect(bad),sep=Math.hypot(gr.left+gr.width/2-br.left-br.width/2,gr.top+gr.height/2-br.top-br.height/2);minSeparation=Math.min(minSeparation,sep);
    const style=getComputedStyle(art),[x,y,w,h,W,H]=r.crop,sz=style.backgroundSize.match(/[0-9.]+/g).map(Number),pos=style.backgroundPosition.match(/[0-9.]+/g).map(Number);
    if(!style.backgroundImage.includes('label133-'+r.sheet+'.webp')||art.dataset.art!==String(r.i)||Math.abs(sz[0]-W/w*100)>.1||Math.abs(sz[1]-H/h*100)>.1||Math.abs(pos[0]-x/(W-w)*100)>.1||Math.abs(pos[1]-y/(H-h)*100)>.1||Math.abs(ar.width-mr.width)>1)error('actual image crop',{style:style.backgroundImage,sz,pos,crop:r.crop});
    if(document.documentElement.scrollWidth>innerWidth+3)error('scroll width',document.documentElement.scrollWidth);
    const label=token.querySelector('b'),lr=rect(label);if(lr.bottom>tr.bottom+1||lr.left<tr.left-1||lr.right>tr.right+1||label.textContent!==tx9(r.answer)||!document.querySelector('.say9')?.textContent.includes(tx9(r.display)))error('instruction readability',label.textContent);
    token.click();if(g.testPass||ctx9.miss||g.at16!==g.base17||reads20(id).includes(key))error('audio scored',ctx9.miss);
    bad.click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17||reads20(id).includes(key)||!bad.classList.contains('label133wrong'))error('wrong accepted',ctx9.miss);wrong++;
    good.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(id).includes(key)||!root.classList.contains('label133complete')||root.querySelector('.label133status').hidden)error('completion/history',{pass:g.testPass,at:g.at16,history:reads20(id).includes(key)});complete++;
    count++;if(count%20===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  renderMs.sort((a,b)=>a-b);return {count,wrong,complete,minTouch,minMap,minSeparation,renderP95ms:Math.round(renderMs[Math.floor(renderMs.length*.95)]*10)/10,renderMaxMs:Math.round(renderMs.at(-1)),failureCount:fail.length,fail:fail.slice(0,20),types:Object.fromEntries([...new Set(fail.map(x=>x[3]))].map(k=>[k,{count:fail.filter(x=>x[3]===k).length,examples:fail.filter(x=>x[3]===k).slice(0,3)}]))};
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:844,height:390},{width:820,height:1080},{width:1180,height:820},{width:1024,height:768}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Label133 full layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0);assert.equal(r.count,246);assert.equal(r.wrong,246);assert.equal(r.complete,246)
  }
  for(const [a,tag,v] of [[5,'forehead',{width:390,height:844}],[5,'cheek',{width:320,height:568}],[6,'waist',{width:667,height:375}],[8,'incisors',{width:820,height:1080}],[9,'trachea',{width:844,height:390}]]){
   const id='badanLabel';await t.setViewportSize(v);await t.evaluate(({a,tag,id})=>{state=defaults();localStorage.setItem('voice9','1');p().age=a;state.lang='ms';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.label133?.tag===tag);render()},{a,tag,id});
   await t.waitForTimeout(180);const jpg=(await t.screenshot({type:'jpeg',quality:55})).toString('base64');for(let j=0;j<jpg.length;j+=12000)console.log('LABEL133_IMAGE '+tag+'-'+v.width+' '+(j/12000)+' '+jpg.slice(j,j+12000));
   const source=t.locator('.label133token'),target=t.locator('.label133spot[data-spot="right"]');await source.tap();assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17),false);
   if(a>=8){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await target.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Label133 touch, label drag, speech replay and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of label133Hidden)e.style.display=v;delete window.label133Hidden;game=null;screen='hub'})}
};
