const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.save123Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of save123Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
   let count=0,concept=0,numeric=0,fail=[],minTouch=Infinity,minArt=Infinity;
   const rect=e=>e.getBoundingClientRect(),overlap=(a,b)=>a.left<b.right-2&&a.right>b.left+2&&a.top<b.bottom-2&&a.bottom>b.top+2,id='save14',m=catalog16.find(x=>x.id===id);
   for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
    state=defaults();state.lang=lang;p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
    const bank=pool20(m),lessons=bank.filter(q=>q.save123.kind==='lesson'),all=bank.filter(q=>q.save123.kind==='number'),numbers=all.length<=100?all:Array.from({length:100},(_,i)=>all[Math.round(i*(all.length-1)/99)]);
    for(const q of [...lessons,...numbers]){
     game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
     const r=q.save123,g=game,root=ctx9.b.querySelector('.save123stage'),target=root.querySelector('.save123target'),meter=root.querySelector('.meter16'),opts=[...root.querySelectorAll('.save123answer')],hear=[...root.querySelectorAll('.save123hear')],right=ctx9.demo()[0],key=identity17(m,q),mr=rect(meter);
     const er=(type,detail)=>fail.push([a,lang,r.tag,r.kind,type,detail]);
     const controls=[target,...opts,...hear];
     for(const [i,e] of controls.entries()){const b=rect(e),min=Math.min(b.width,b.height);minTouch=Math.min(minTouch,min);if(min<44||b.bottom>innerHeight+4||b.top<0||b.left<0||b.right>innerWidth+3||overlap(b,mr)||controls.slice(i+1).some(o=>overlap(b,rect(o))))er('control geometry',{cls:e.className,left:Math.round(b.left),right:Math.round(b.right),top:Math.round(b.top),bottom:Math.round(b.bottom),min,view:[innerWidth,innerHeight]})}
     if(document.documentElement.scrollWidth>innerWidth+3)er('horizontal scroll',document.documentElement.scrollWidth);
     for(const node of meter.childNodes){let nr;if(node.nodeType===3&&node.textContent.trim()){let rg=document.createRange();rg.selectNodeContents(node);nr=rg.getBoundingClientRect()}else if(node.nodeType===1&&getComputedStyle(node).display!=='none')nr=rect(node);if(nr&&(nr.left<mr.left-1||nr.right>mr.right+1||nr.top<mr.top-1||nr.bottom>mr.bottom+1))er('meter overflow',node.textContent.slice(0,100))}
     for(const e of opts){const br=rect(e),lab=e.querySelector('b'),lr=rect(lab),art=e.querySelector('.save123art');if(lr.bottom>br.bottom+1||lr.left<br.left-1||lr.right>br.right+1||lr.top<br.top-1)er('label clipping',lab.textContent);if(art){const ar=rect(art);minArt=Math.min(minArt,ar.width,ar.height);if(ar.width<65||ar.height<65||ar.bottom>lr.top+2)er('art too small',ar.width)}}
     if(opts.length!==q.opts.length||hear.length!==opts.length||new Set(opts.map(e=>e.getAttribute('aria-label'))).size!==opts.length)er('choices',opts.map(e=>e.textContent));
     if(r.kind==='number'){
      const bar=target.querySelector('.save123progress'),have=target.querySelector('[data-have]'),ar=rect(target.querySelector('.save123jarArt'));if(ar.width<65||ar.height<65)er('numeric jar art',ar.width);
      if(+bar.getAttribute('aria-valuemax')!==r.goal||+bar.getAttribute('aria-valuenow')!==r.have||+have.dataset.have!==r.have||right.getAttribute('aria-label')!==save123amount(r.amount)||Number(right.querySelector('[data-cent]').dataset.cent)!==r.amount)er('wrong numeric amounts',right.textContent);
      for(const el of target.querySelectorAll('.save123stats span')){const z=rect(el),v=rect(el.querySelector('b'));if(v.left<z.left-1||v.right>z.right+1||v.bottom>z.bottom+1)er('numeric stats clip',el.textContent)}
      numeric++;
     }else{const ar=rect(target.querySelector('.save123art'));if(ar.width<65||ar.height<65||right.getAttribute('aria-label')!==tx9(r.answer))er('lesson cue / answer',right.textContent);concept++}
     target.click();hear[0].click();if(g.testPass||ctx9.miss||g.at16!==g.base17||reads20(id).includes(key))er('audio scored',null);
     opts.find(e=>e!==right).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17||reads20(id).includes(key))er('wrong accepted',ctx9.miss);
     right.click();if(!g.testPass||g.at16!==g.base17+1||!reads20(id).includes(key)||!root.classList.contains('save123complete')||target.querySelector('.save123result').hidden)er('finish history',{pass:g.testPass,at:g.at16,history:reads20(id).includes(key)});
     if(r.kind==='number'){if(+target.querySelector('.save123progress').getAttribute('aria-valuenow')!==r.goal||Number(target.querySelector('[data-have]').dataset.have)!==r.goal||!target.querySelector('.save123result').textContent.includes(save123amount(r.amount)))er('jar not filled correctly',target.innerText)}
     else if(target.querySelector('.save123result [data-art]')?.dataset.art!==String(r.i))er('lesson correct illustration missing',null);
     count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
    }
   }
   return {count,concept,numeric,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,20),types:Object.fromEntries([...new Set(fail.map(x=>x[4]))].map(k=>[k,{count:fail.filter(x=>x[4]===k).length,examples:fail.filter(x=>x[4]===k).slice(0,3)}]))}
 });
 try{
  for(const viewport of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:844,height:390},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const r=await test();console.log('Save123 sampled realistic layouts',JSON.stringify({viewport,...r}));assert.equal(r.failureCount,0);assert.equal(r.count,1014);assert.equal(r.concept,186);assert.equal(r.numeric,828)
  }
  for(const [a,tag,v] of [[6,'school-need',{width:390,height:844}],[7,'g90-h30',{width:320,height:568}],[8,'g3500-h1200',{width:844,height:390}],[10,'balanced-budget',{width:820,height:1080}]]){
   const id='save14';await t.setViewportSize(v);await t.evaluate(({a,tag,id})=>{state=defaults();p().age=a;state.lang='ms';keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).find(q=>q.save123.tag===tag);render()},{a,tag,id});
   await t.waitForTimeout(180);const jpg=(await t.screenshot({type:'jpeg',quality:55})).toString('base64');for(let j=0;j<jpg.length;j+=12000)console.log('SAVE123_IMAGE '+tag+'-'+v.width+' '+(j/12000)+' '+jpg.slice(j,j+12000));
   const i=await t.evaluate(()=>+ctx9.demo()[0].dataset.v),source=t.locator('.save123answer').nth(i),target=t.locator('.save123target');await t.locator('.save123hear').first().tap();assert.equal(await t.evaluate(()=>!!game.testPass||game.at16!==game.base17||reads20(game.id).includes(identity17(game.meta16||{id:game.id},game.current17))),false);
   if(a===7||a===8){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true)
  }
  console.log('Save123 real drag, touch, progress, wrong-answer rejection, feedback and history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of save123Hidden)e.style.display=v;delete window.save123Hidden;game=null;screen='hub'})}
};
