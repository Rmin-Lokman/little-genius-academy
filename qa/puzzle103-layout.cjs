const assert=require('node:assert/strict');
module.exports=async t=>{
 const original=t.viewportSize(),metrics=[];
 await t.evaluate(()=>{window.puzzle68Hidden=[...document.querySelectorAll('body>section,body>aside'),...['diag','update','disk','step','info','versions'].map(id=>document.getElementById(id))].filter(Boolean).map(e=>[e,e.style.display]);for(const [e] of puzzle68Hidden)e.style.display='none';window.scrollTo(0,0)});
 try{
 for(const [viewport,all] of [[{width:390,height:844},true],[{width:320,height:568},true],[{width:375,height:667},false],[{width:667,height:375},true],[{width:820,height:1080},false]]){
  await t.setViewportSize(viewport);
  const res=await t.evaluate(async ({all})=>{
   let count=0,minSlot=Infinity,minPiece=Infinity,fail=[],targets=[];
   const layout=(id,a,lang,tag)=>{
    const root=document.querySelector('.puz68stage'),board=root.querySelector('.puz68board'),piece=root.querySelector('.puz68piece'),slots=[...root.querySelectorAll('.puz68slot')];
    const bb=board.getBoundingClientRect(),meter=root.querySelector('.meter16').getBoundingClientRect(),pb=piece.getBoundingClientRect();
    const min=Math.min(...slots.map(x=>Math.min(x.getBoundingClientRect().width,x.getBoundingClientRect().height)));
    minSlot=Math.min(minSlot,min);minPiece=Math.min(minPiece,Math.min(pb.width,pb.height));
    if((bb.left<meter.right-1&&bb.right>meter.left+1&&bb.top<meter.bottom-1&&bb.bottom>meter.top+1)||bb.bottom>innerHeight+4||pb.bottom>innerHeight+4||bb.right>innerWidth+3||pb.right>innerWidth+3||bb.left<0||pb.left<0||min<44||Math.min(pb.width,pb.height)<60||document.documentElement.scrollWidth>innerWidth+3)fail.push([id,a,lang,tag,'layout',Math.round(min),Math.round(pb.width),Math.round(bb.bottom),Math.round(pb.bottom),innerHeight,document.documentElement.scrollWidth]);
    return {root,board,piece,slots}
   };
   for(const lang of ['ms','en'])for(const id of ['jig'])for(let a=2;a<=10;a++){
    state=defaults();state.lang=lang;p().age=a;store17('enrich36.'+active,true);keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};
    const m=catalog16.find(x=>x.id===id);let rows=pool20(m).filter(q=>q.puzzle68.i>=25);
    if(!all)rows=rows.filter((q,i)=>i<3||i>=rows.length-3||i%6===0);
    for(const chosen of rows){
     keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16=[chosen,...game.bank16.filter(q=>q!==chosen)];game.at16=game.base17=game.i=0;render();
     const tag=chosen.puzzle68.tag,key=identity17(m,chosen),g=game,{root,board,piece,slots}=layout(id,a,lang,tag);
     const row=puzzle103rows[chosen.puzzle68.i-25],k=Math.sqrt(slots.length),art=root.querySelector('.puz68preview .puz103picture');if(!art||+art.dataset.atlasCell!==row[5]||art.dataset.picture!==row[1])fail.push([id,a,lang,tag,'wrong picture']);for(let n=0;n<slots.length;n++){const tile=slots[n].querySelector('.puz103picture'),pos=puzzle68position(chosen.puzzle68.i,k,n);if(!tile||+tile.dataset.atlasCell!==row[5]||!Number.isFinite(parseFloat(tile.style.backgroundPositionX))||!Number.isFinite(parseFloat(tile.style.backgroundPositionY))||Math.abs(parseFloat(tile.style.backgroundPositionX)-pos.x)>.01||Math.abs(parseFloat(tile.style.backgroundPositionY)-pos.y)>.01)fail.push([id,a,lang,tag,'wrong piece crop',n])}
     const wrong=slots.find(x=>x!==ctx9.demo()[0]);wrong.click();if(ctx9.miss!==1||g.testPass||g.at16!==0||g.puzzle68progress.placed.size!==0)fail.push([id,a,lang,tag,'wrong accepted']);
     const prev=root.querySelector('.puz68preview'),hint=root.classList.contains('puz68hint');prev.click();if(root.classList.contains('puz68hint')===hint)fail.push([id,a,lang,tag,'preview']);prev.click();
     const total=slots.length;
     for(let n=0;n<total;n++){const el=ctx9.demo()[0];if(!el||el.disabled){fail.push([id,a,lang,tag,'missing slot',n]);break};el.click();if(n<total-1&&(game.testPass||g.at16!==0||g.puzzle68progress.placed.size!==n+1))fail.push([id,a,lang,tag,'early completion',n])}
     if(!g.testPass||g.at16!==1||!root.classList.contains('puz68complete')||book19(m).bank16.some(q=>identity17(m,q)===key))fail.push([id,a,lang,tag,'completion/history']);
     count++;if(count%30===0)await new Promise(r=>setTimeout(r,0))
    }
   }
   return {count,minSlot,minPiece,fail:fail.slice(0,30),failureCount:fail.length}
  },{all});metrics.push({viewport,...res});console.log('Puzzle103 layout',JSON.stringify({viewport,...res}));assert.equal(res.failureCount,0);
 }
 // Real pointer drags (not DOM click simulation), with wrong slot, then all pieces.
 await t.setViewportSize({width:390,height:844});
 for(const [id,a] of [['jig',2],['jig',6],['jig',10]]){
  await t.evaluate(({id,a})=>{state=defaults();state.lang='ms';p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);game.bank16[0]=pool20(catalog16.find(x=>x.id===id)).filter(q=>q.puzzle68.i>=25).at(a===2?0:-1);render()}, {id,a});
  const slots=t.locator('.puz68slot'),total=await slots.count();
  const get=()=>t.evaluate(()=>({piece:+document.querySelector('.puz68piece').dataset.piece,at:game.at16,placed:game.puzzle68progress?.placed.size??null,pass:!!game.testPass,miss:ctx9.miss}));
  async function drag(n){const p=await t.locator('.puz68piece').boundingBox(),q=await slots.nth(n).boundingBox();assert.ok(p&&q);await t.mouse.move(p.x+p.width/2,p.y+p.height/2);await t.mouse.down();await t.mouse.move(q.x+q.width/2,q.y+q.height/2,{steps:8});await t.mouse.up()}
  let first=await get();await drag((first.piece+1)%total);let wrong=await get();assert.equal(wrong.placed,0);assert.equal(wrong.miss,1);
  for(let n=0;n<total;n++){let st=await get();await drag(st.piece);let after=await get();assert.equal(after.at,n===total-1?1:0);assert.equal(after.placed,n===total-1?null:n+1)}
  assert.equal((await get()).pass,true);console.log('Puzzle103 real drag complete',id,a,total)
 }
 // Visual evidence: actual screenshots, not mock-ups, at three ages/orientations.
 const art=await t.evaluate(async()=>Promise.all(['home','routines'].map(async kind=>{const im=new Image();im.src='./puzzle103-'+kind+'.webp';await im.decode();return [im.naturalWidth,im.naturalHeight]})));assert.deepEqual(art,[[1250,1250],[1250,1250]]);
 for(const [id,a,i,v] of [['jig',2,25,{width:390,height:844}],['jig',3,31,{width:320,height:568}],['jig',10,-1,{width:820,height:1080}],['jig',10,49,{width:667,height:375}]]){
  await t.setViewportSize(v);await t.evaluate(({id,a,i})=>{state=defaults();state.lang='ms';p().age=a;keep20(id,[]);game=null;screen='hub';busy9=false;v9={mod:null,cat:null,old:false};five19=true;begin17(id);const rows=pool20(catalog16.find(x=>x.id===id));game.bank16[0]=i<0?rows.at(-1):rows.find(q=>q.puzzle68.i===i);render()},{id,a,i});
  await t.waitForTimeout(180);const jpg=(await t.screenshot({type:'jpeg',quality:62})).toString('base64');for(let n=0;n<jpg.length;n+=16000)console.log('PUZZLE103_IMAGE '+id+'-'+a+'-'+i+' '+(n/16000)+' '+jpg.slice(n,n+16000))
 }
 console.log('Puzzle103 responsive + pointer + history PASS',metrics.reduce((n,x)=>n+x.count,0));
 }finally{await t.setViewportSize(original);await t.evaluate(()=>{for(const [e,d] of puzzle68Hidden||[])e.style.display=d;delete window.puzzle68Hidden})}
};
