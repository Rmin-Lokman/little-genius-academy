const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize();
 await t.evaluate(()=>{window.maze69Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of maze69Hidden)e.style.display='none';window.scrollTo(0,0)});
 const run=async(all)=>t.evaluate(async all=>{
  const id='maze',m=catalog16.find(x=>x.id===id);let checked=0,fail=[],minArrow=Infinity;
  for(const a of [4,6,8]){
   state=defaults();state.lang=a===6?'en':'ms';p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);
   let rows=pool20(m).filter(q=>q.maze69.row[0]===a);if(!all)rows=[rows[0],rows[99],rows[245],rows[499]];
   for(const q of rows){
    game.at16=game.base17;game.testPass=false;game.i=0;game.bank16[0]=q;delete game.maze69progress;render();
    const root=ctx9.b.querySelector('.maze69stage'),board=root.querySelector('.maze69map'),arrows=[...root.querySelectorAll('.maze69move')],cells=[...root.querySelectorAll('.maze69cell')],r=q.maze69.row,key=identity17(m,q),g=game;
    const rect=board.getBoundingClientRect(),meter=root.querySelector('.meter16').getBoundingClientRect(),ar=arrows.map(x=>x.getBoundingClientRect()),min=Math.min(...ar.map(x=>Math.min(x.width,x.height)));minArrow=Math.min(minArrow,min);
    if((rect.left<meter.right-1&&rect.right>meter.left+1&&rect.top<meter.bottom-1&&rect.bottom>meter.top+1)||rect.bottom>innerHeight+4||rect.right>innerWidth+3||rect.left<0||ar.some(x=>x.bottom>innerHeight+4||x.right>innerWidth+3||x.left<0)||min<44||cells.length!==r[1]*r[1]||document.documentElement.scrollWidth>innerWidth+3)fail.push([a,q.maze69.i,'layout',min,rect.bottom,Math.max(...ar.map(x=>x.bottom)),innerHeight,document.documentElement.scrollWidth]);
    for(let i=0;i<cells.length;i++){const style=getComputedStyle(cells[i]),mask=parseInt(r[4][i],16);for(const [d,side] of ['Top','Right','Bottom','Left'].entries()){const width=parseFloat(style['border'+side+'Width']);if((mask>>d&1)?width>0:width<3)fail.push([a,q.maze69.i,'wrong painted wall',i,d,width])}if(i===0&&parseFloat(getComputedStyle(arrows[0]).fontSize)<25)fail.push([a,q.maze69.i,'small arrow symbol'])}
    const [,,s,gpos,hex,len]=r,blocked=[0,1,2,3].find(d=>!(parseInt(hex[s],16)>>d&1));if(blocked!==undefined){arrows[blocked].click();if(g.maze69progress.pos!==s||ctx9.miss!==1||g.testPass)fail.push([a,q.maze69.i,'wall accepted'])}
    // Independent route from the true open-edge masks.
    const route=maze69route(r),steps=maze69steps(r[1],route);for(let i=0;i<len;i++){
      const el=ctx9.demo()[0];if(!el||+el.dataset.dir!==steps[i]){fail.push([a,q.maze69.i,'guide',i]);break}
      el.click();if(i<len-1&&(g.testPass||g.at16!==g.base17||g.maze69progress.pos!==route[i+1]))fail.push([a,q.maze69.i,'early score',i])
    }
    if(!g.testPass||g.at16!==g.base17+1||!root.classList.contains('maze69complete')||!cells[gpos].classList.contains('maze69here')||!reads20(id).includes(key))fail.push([a,q.maze69.i,'finish/history']);
    checked++;if(checked%30===0)await new Promise(r=>setTimeout(r,0))
   }
   if(book19(m).bank16.some(q=>rows.some(x=>identity17(m,x)===identity17(m,q))))fail.push([a,'history repeats'])
  }
  return {checked,minimumArrow:minArrow,fail:fail.slice(0,30),failureCount:fail.length}
 },all);
 try{
  const main=await run(true);console.log('Maze69 full layouts',JSON.stringify(main));assert.equal(main.failureCount,0);assert.equal(main.checked,1500);
  for(const viewport of [{width:320,height:568},{width:375,height:667},{width:667,height:375},{width:820,height:1080}]){
   await t.setViewportSize(viewport);const res=await run(false);console.log('Maze69 compact layouts',JSON.stringify({viewport,...res}));assert.equal(res.failureCount,0)
  }
  const choose=async(a,i,v)=>{await t.setViewportSize(v);await t.evaluate(({a,i})=>{state=defaults();state.lang='ms';p().age=a;keep20('maze',[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17('maze');game.bank16[0]=pool20(catalog16.find(x=>x.id==='maze')).find(q=>q.maze69.i===i);render()},{a,i})};
  for(const [a,i,v] of [[4,0,{width:390,height:844}],[6,500,{width:390,height:844}],[8,1000,{width:820,height:1080}],[8,1234,{width:667,height:375}]]){
   await choose(a,i,v);await t.waitForTimeout(200);const jpg=(await t.screenshot({type:'jpeg',quality:60})).toString('base64');for(let n=0;n<jpg.length;n+=16000)console.log('MAZE69_IMAGE '+i+' '+(n/16000)+' '+jpg.slice(n,n+16000));
   const len=await t.evaluate(()=>game.current17.maze69.row[5]);
   for(let j=0;j<len;j++){
    const d=await t.evaluate(()=>+ctx9.demo()[0].dataset.dir);
    if(j%2===0){const r=await t.locator('.maze69move[data-dir="'+d+'"]').boundingBox();assert.ok(r);await t.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)}
    else{const r=await t.locator('.maze69map').boundingBox();assert.ok(r);const [dx,dy]=[[0,-42],[42,0],[0,42],[-42,0]][d],x=r.x+r.width/2,y=r.y+r.height/2;await t.mouse.move(x,y);await t.mouse.down();await t.mouse.move(x+dx,y+dy,{steps:6});await t.mouse.up()}
    const state=await t.evaluate(()=>({at:game.at16,progress:game.maze69progress?.moves??null,pass:!!game.testPass}));assert.equal(state.at,j===len-1?1:0);assert.equal(state.progress,j===len-1?null:j+1)
   }
   assert.ok(await t.evaluate(()=>game.testPass));console.log('Maze69 physical pointer and touch emulation PASS',i,len)
  }
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,d] of maze69Hidden||[])e.style.display=d;delete window.maze69Hidden})}
};
