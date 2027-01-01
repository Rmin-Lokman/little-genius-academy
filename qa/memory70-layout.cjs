const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();await t.evaluate(()=>{window.memory70Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of memory70Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=all=>t.evaluate(async all=>{
 let count=0,fail=[],minTouch=Infinity;
 const id='memory',m=catalog16.find(x=>x.id===id);
 for(const [age,lang] of [[4,'ms'],[5,'en'],[6,'ms'],[8,'en']]){
  state=defaults();state.lang=lang;p().age=age;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
  let rows=pool20(m).filter(q=>q.memory70.row[0]===age);if(!all)rows=[rows[0],rows[Math.floor(rows.length/2)],rows.at(-1)];
  for(const q of rows){game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;delete game.memory70progress;render();
   const g=game,root=ctx9.b.querySelector('.memory70stage'),tiles=[...root.querySelectorAll('.memory70card')],board=root.querySelector('.memory70board'),d=[...q.memory70.row[3]],key=identity17(m,q),rect=board.getBoundingClientRect(),meter=root.querySelector('.meter16').getBoundingClientRect(),r=tiles.map(x=>x.getBoundingClientRect()),min=Math.min(...r.map(x=>Math.min(x.width,x.height)));minTouch=Math.min(minTouch,min);
   if((rect.left<meter.right-1&&rect.right>meter.left+1&&rect.top<meter.bottom-1&&rect.bottom>meter.top+1)||rect.bottom>innerHeight+5||rect.right>innerWidth+3||rect.left<0||r.some(x=>x.left<0||x.bottom>innerHeight+5||x.right>innerWidth+3)||min<44||document.documentElement.scrollWidth>innerWidth+3)fail.push([age,q.memory70.i,'layout',min,rect.bottom,innerHeight,document.documentElement.scrollWidth]);
   if(tiles.some(x=>x.classList.contains('memory70open')||x.disabled))fail.push([age,q.memory70.i,'not hidden']);
   tiles[0].click();if(!tiles[0].classList.contains('memory70open')||g.memory70progress.open.length!==1||g.testPass)fail.push([age,q.memory70.i,'first reveal']);
   tiles[d.findIndex(v=>v!==d[0])].click();if(g.memory70progress.matched.size||g.memory70progress.open.length||ctx9.miss!==1||g.testPass)fail.push([age,q.memory70.i,'mismatch']);
   for(let k=0;k<d.length/2;k++){const [a,b]=ctx9.demo();if(!a||!b||a===b||a.disabled||b.disabled){fail.push([age,q.memory70.i,'demo',k]);break}a.click();if(!a.classList.contains('memory70open')||g.testPass)fail.push([age,q.memory70.i,'reveal',k]);b.click();if(k<d.length/2-1&&(g.testPass||g.at16!==g.base17||g.memory70progress.matched.size!==2*(k+1)))fail.push([age,q.memory70.i,'early score',k])}
   if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('memory70complete')||tiles.some(x=>!x.classList.contains('memory70matched'))||!reads20(id).includes(key))fail.push([age,q.memory70.i,'completion/history']);
   count++;if(count%30===0)await new Promise(r=>setTimeout(r,0))
  }
  if(book19(m).bank16.some(q=>rows.some(x=>identity17(m,x)===identity17(m,q))))fail.push([age,'repeat']);
 }
 return {count,minTouch,fail:fail.slice(0,30),failureCount:fail.length}
 },all);
 try{
 const main=await run(true);console.log('Memory70 full layouts',JSON.stringify(main));assert.equal(main.failureCount,0);assert.equal(main.count,1055);
 for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){await t.setViewportSize(viewport);const r=await run(false);console.log('Memory70 compact layouts',JSON.stringify({viewport,...r}));if(r.failureCount){console.log('Memory debug',await t.evaluate(()=>['.k9','#board9','.memory70stage','.memory70board','.memory70card'].map(sel=>{let x=document.querySelector(sel),r=x.getBoundingClientRect(),s=getComputedStyle(x);return [sel,s.zoom,s.width,s.height,r.x,r.y,r.width,r.height]})));}assert.equal(r.failureCount,0)}
 for(const [a,i,v] of [[4,2,{width:390,height:844}],[6,100,{width:390,height:844}],[8,650,{width:820,height:1080}],[8,1040,{width:667,height:375}]]){
  await t.setViewportSize(v);await t.evaluate(({a,i})=>{state=defaults();state.lang='ms';p().age=a;keep20('memory',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('memory');game.bank16[0]=pool20(catalog16.find(x=>x.id==='memory')).find(q=>q.memory70.i===i);render()},{a,i});
  const n=await t.locator('.memory70card').count();
  for(let k=0;k<n/2;k++){const [x,y]=await t.evaluate(()=>ctx9.demo().map(e=>+e.dataset.card));await t.locator('.memory70card').nth(x).tap();await t.locator('.memory70card').nth(y).tap();if(k===0){await t.waitForTimeout(200);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('MEMORY70_IMAGE '+i+' '+(j/16000)+' '+jpg.slice(j,j+16000))}}
  assert.equal(await t.evaluate(()=>game.testPass),true)
 }
 console.log('Memory70 real touch, matching, history and adaptive layout PASS')
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,v] of memory70Hidden)e.style.display=v;delete window.memory70Hidden;game=null;screen='hub'})}
};