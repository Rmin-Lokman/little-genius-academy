const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.twin108Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(x=>document.getElementById(x))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of twin108Hidden)e.style.display='none';window.scrollTo(0,0)});
 const test=()=>t.evaluate(async()=>{
  let count=0,fail=[],minTouch=Infinity,minArt=Infinity;const rect=e=>e.getBoundingClientRect(),m=catalog16.find(x=>x.id==='same'),overlap=(a,b)=>a.left<b.right-1&&a.right>b.left+1&&a.top<b.bottom-1&&a.bottom>b.top+1;
  for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
   state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(m.id);
   const rows=book19(m).bank16;
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;render();
    const g=game,r=q.twin108,root=ctx9.b.querySelector('.twin108stage'),sample=root.querySelector('.twin108example'),target=root.querySelector('.twin108target'),memory=root.querySelector('.twin108memory'),choices=[...root.querySelectorAll('.twin108answer')],key=identity17(m,q),meter=root.querySelector('.meter16'),mr=rect(meter);
    const art=e=>+e.querySelector('[data-object]').dataset.object;
    function geometry(phase){
     const controls=[sample,target,...choices,...(memory?[memory]:[])],min=Math.min(...controls.map(e=>Math.min(rect(e).width,rect(e).height)));minTouch=Math.min(min,minTouch);
     const errors=controls.filter(e=>rect(e).bottom>innerHeight+4||rect(e).right>innerWidth+3||rect(e).left<0||overlap(rect(e),mr)||Math.min(rect(e).width,rect(e).height)<44);
     if(errors.length||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,lang,r.tag,phase,'layout',min,errors.map(e=>[e.className,Math.round(rect(e).left),Math.round(rect(e).top),Math.round(rect(e).width),Math.round(rect(e).height)])]);
     for(const e of controls){const aa=e.querySelector('.twin108art');if(aa&&!aa.hidden){const k=rect(aa),p=rect(e);minArt=Math.min(minArt,k.width,k.height);if(k.width<52||k.height<52||k.left<p.left-1||k.right>p.right+1||k.top<p.top-1||k.bottom>p.bottom+1)fail.push([a,lang,r.tag,phase,'clipped or tiny image',k.width,k.height,p.width,p.height]);const idx=+aa.dataset.object;if(!getComputedStyle(aa).backgroundImage.includes('twin108-'+(idx<25?'a':'b')+'.webp')||aa.style.backgroundPositionX!==((idx%25)%5*25)+'%'||aa.style.backgroundPositionY!==(Math.floor((idx%25)/5)*25)+'%')fail.push([a,lang,r.tag,'wrong art cell',idx])}}
     if(memory){const range=document.createRange();range.selectNodeContents(memory);const k=range.getBoundingClientRect(),p=rect(memory);if(k.left<p.left-1||k.right>p.right+1||k.top<p.top-1||k.bottom>p.bottom+1)fail.push([a,lang,r.tag,'memory label clip'])}
    }
    if(art(sample)!==r.i||choices.filter(e=>art(e)===r.i).length!==1||choices.length!==(a===2?2:a===3?3:4))fail.push([a,lang,r.tag,'wrong choices',art(sample),r.i,choices.map(art),r.ids]);
    geometry('initial');
    if(memory){memory.click();if(!sample.querySelector('.twin108art').hidden||sample.querySelector('.twin108covered').hidden)fail.push([a,lang,r.tag,'memory hide']);memory.click();if(sample.querySelector('.twin108art').hidden||!sample.querySelector('.twin108covered').hidden)fail.push([a,lang,r.tag,'memory reveal'])}
    choices.find(e=>art(e)!==r.i).click();if(ctx9.miss!==1||g.testPass||g.at16!==g.base17)fail.push([a,lang,r.tag,'wrong accepted']);
    ctx9.demo()[0].click();if(art(target)!==r.i||!g.testPass||g.at16!==g.base17+1||!reads20(m.id).includes(key)||!root.classList.contains('twin108complete'))fail.push([a,lang,r.tag,'not correct/history']);
    geometry('complete');count++;if(count%25===0)await new Promise(r=>setTimeout(r,0))
   }
  }
  return {count,minTouch,minArt,failureCount:fail.length,fail:fail.slice(0,20)}
 });
 try{
  for(const v of [{width:390,height:844},{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(v);const r=await test();console.log('Twin108 layouts',JSON.stringify({viewport:v,...r}));assert.equal(r.count,900);assert.equal(r.failureCount,0)}
  for(const [lang,a,tag,v] of [['ms',2,'cup',{width:390,height:844}],['en',3,'toycar',{width:320,height:568}],['ms',8,'wau',{width:667,height:375}],['en',10,'rambutan',{width:820,height:1080}]]){
   await t.setViewportSize(v);await t.evaluate(({lang,a,tag})=>{state=defaults();state.lang=lang;p().age=a;keep20('same',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('same');game.bank16[0]=pool20(catalog16.find(x=>x.id==='same')).find(q=>q.twin108.tag===tag);render()},{lang,a,tag});
   const i=await t.evaluate(()=>game.current17.twin108.i),source=t.locator('.twin108answer').filter({has:t.locator('[data-object="'+i+'"]')}),target=t.locator('.twin108target');
   const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('TWIN108_IMAGE '+a+'-'+v.width+' '+(j/16000)+' '+jpg.slice(j,j+16000));
   if(a===2){const p=await source.boundingBox(),q=await target.boundingBox();await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:10});await t.mouse.up()}else await source.tap();
   assert.equal(await t.evaluate(()=>game.testPass),true);assert.equal(+(await target.locator('.twin108art').getAttribute('data-object')),i)
  }
  console.log('Twin108 actual drag/tap, visual matching and persistent history PASS');
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of twin108Hidden)e.style.display=v;delete window.twin108Hidden;game=null;screen='hub'})}
};
