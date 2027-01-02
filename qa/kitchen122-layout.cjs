const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.kitchen122Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of kitchen122Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,steps=0,wrong=0,send=0,fail=[],minTouch=Infinity,minArt=Infinity;
  const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-2&&a.right>b.left+2&&a.top<b.bottom-2&&a.bottom>b.top+2;
  const id='recipe14',m=catalog16.find(x=>x.id===id);
  for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   for(const q of pool20(m)){
    const r=q.kitchen122;game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,root=ctx9.b.querySelector('.kitchen122stage'),tray=root.querySelector('.kitchen122tray'),scene=root.querySelector('.kitchen122scene'),meter=root.querySelector('.meter16'),submit=root.querySelector('.kitchen122submit'),key=identity17(m,q);
    const err=(type,detail)=>fail.push([a,lang,r.tag,root.dataset.step,type,detail]);
    const geometry=()=>{
      const opts=[...root.querySelectorAll('.kitchen122answer')],hear=[...root.querySelectorAll('.kitchen122hear')],controls=[scene,tray,...opts,...hear,submit],mr=rect(meter);
      for(const [i,e] of controls.entries()){const b=rect(e),min=Math.min(b.width,b.height);minTouch=Math.min(minTouch,min);if(min<44||b.bottom>innerHeight+4||b.top<0||b.left<0||b.right>innerWidth+3||overlap(b,mr)||controls.slice(i+1).some(o=>overlap(b,rect(o))))err('control geometry',{cls:e.className,left:Math.round(b.left),right:Math.round(b.right),top:Math.round(b.top),bottom:Math.round(b.bottom),min,view:[innerWidth,innerHeight]})}
      if(document.documentElement.scrollWidth>innerWidth+3)err('horizontal scroll',document.documentElement.scrollWidth);
      for(const e of opts){const b=rect(e),label=e.querySelector('b'),lr=rect(label),art=e.querySelector('.kitchen122art'),ar=rect(art);minArt=Math.min(minArt,ar.width,ar.height);if(lr.bottom>b.bottom+1||lr.left<b.left-1||lr.right>b.right+1||ar.bottom>lr.top+2||ar.width<65||ar.height<65)err('choice label or art',{label:label.textContent,w:ar.width,h:ar.height,lr:lr.bottom,b:b.bottom})}
      const cue=rect(scene.querySelector('.kitchen122art'));if(cue.width<65||cue.height<65)err('scene too small',{w:cue.width,h:cue.height});
      for(const node of meter.childNodes){let nr;if(node.nodeType===3&&node.textContent.trim()){const rg=document.createRange();rg.selectNodeContents(node);nr=rg.getBoundingClientRect()}else if(node.nodeType===1&&getComputedStyle(node).display!=='none')nr=rect(node);if(nr&&(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1))err('progress overflow',node.textContent.slice(0,80))}
      const slots=[...tray.querySelectorAll('.kitchen122slot')];if(slots.length!==r.steps.length||slots.filter(x=>x.classList.contains('kitchen122filled')).length!==Number(root.dataset.step))err('slot count',slots.length);
      return {opts,hear};
    };
    for(let i=0;i<r.steps.length;i++){
      const {opts,hear}=geometry(),good=ctx9.demo()[0],bad=opts.find(e=>e!==good);
      if(opts.length!==2||hear.length!==2||submit.disabled!==true||good.getAttribute('aria-label')!==tx9(r.steps[i])||bad.getAttribute('aria-label')!==tx9(r.wrong))err('bad option or submit state',opts.map(x=>x.getAttribute('aria-label')));
      if((r.i===18||r.i===23)&&good.querySelector('.kitchen122mark')?.textContent!==(r.i===18?'3':'2'))err('wrong marker overlay',good.textContent);
      scene.click();hear[0].click();submit.click();if(g.testPass||ctx9.miss!==i||reads20(id).includes(key)||g.at16!==g.base17)err('audio or disabled send scored',ctx9.miss);
      bad.click();if(ctx9.miss!==i+1||g.testPass||g.at16!==g.base17||reads20(id).includes(key))err('wrong accepted',ctx9.miss);wrong++;
      good.click();steps++;tray.classList.remove('kitchen122pop');
      if(Number(root.dataset.step)!==i+1||g.testPass||g.at16!==g.base17||reads20(id).includes(key))err('premature completion',{step:root.dataset.step,pass:g.testPass,at:g.at16});
      const art=tray.querySelector('[data-slot="'+i+'"] .kitchen122art');if(art?.dataset.art!==String(r.i)||art.dataset.kind!==(i?'extra':'right'))err('filled item art',art?.outerHTML);
    }
    geometry();if(submit.disabled||root.dataset.ready!=='true'||ctx9.demo()[0]!==submit)err('no send',root.dataset.ready);
    submit.click();send++;if(!g.testPass||g.at16!==g.base17+1||!reads20(id).includes(key)||!root.classList.contains('kitchen122complete')||submit.textContent!==tx9(kitchen122done))err('completion/history',{pass:g.testPass,at:g.at16,sent:submit.textContent,history:reads20(id).includes(key)});
    count++;if(count%20===0)await new Promise(r=>setTimeout(r,0));
   }
  }
  return {count,steps,wrong,send,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,24),types:Object.fromEntries([...new Set(fail.map(x=>x[4]))].map(k=>[k,{count:fail.filter(x=>x[4]===k).length,examples:fail.filter(x=>x[4]===k).slice(0,3)}]))};
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:844,height:390},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Kitchen122 full intermediate layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0);assert.equal(r.count,328);assert.equal(r.steps,370);assert.equal(r.wrong,370);assert.equal(r.send,328)
  }
  for(const [a,tag,v] of [[3,'cup-water',{width:390,height:844}],[4,'hand-wash',{width:320,height:568}],[5,'table-ticket',{width:844,height:390}],[8,'no-extra-sauce',{width:820,height:1080}]]){
   const id='recipe14';await t.setViewportSize(v);await t.evaluate(({a,tag,id})=>{state=defaults();p().age=a;state.lang='ms';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.kitchen122.tag===tag);render()},{a,tag,id});
   await t.waitForTimeout(220);const jpg=(await t.screenshot({type:'jpeg',quality:55})).toString('base64');for(let j=0;j<jpg.length;j+=12000)console.log('KITCHEN122_IMAGE '+tag+'-'+v.width+' '+(j/12000)+' '+jpg.slice(j,j+12000));
   const total=await t.evaluate(()=>game.current17.kitchen122.steps.length);await t.locator('.kitchen122scene').tap();await t.locator('.kitchen122hear').first().tap();assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17||reads20(game.id).includes(identity17(game.meta16||{id:game.id},game.current17))),false);
   for(let j=0;j<total;j++){const source=t.locator('.kitchen122answer[data-v="correct"]'),target=t.locator('.kitchen122tray');if(j===0&&a!==3){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();await t.waitForTimeout(290);assert.equal(await t.locator('.kitchen122stage').getAttribute('data-step'),String(j+1));assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17||reads20(game.id).includes(identity17(game.meta16||{id:game.id},game.current17))),false)}
   await t.locator('.kitchen122submit').tap();assert.equal(await t.evaluate(()=>game.testPass),true);
  }
  console.log('Kitchen122 real drag, touch, replay, multi-item order and explicit send PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of kitchen122Hidden)e.style.display=v;delete window.kitchen122Hidden;game=null;screen='hub'})}
};
