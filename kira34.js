// Offline 3D manipulatives: every model encodes the actual quantity or operands.
// The atlas contains single, visually verified objects. Numbers and layouts are
// constructed from the mathematical facts, not from arbitrary visual variants.
const fruit34=[0,1,2,3,4,5,6,7];
const countLimit34=a=>a<=3?3:a===4?5:a===5?10:a===6?20:a===7?100:700;
const operationLimit34=a=>a<=4?5:a===5?10:a===6?20:60;
const mathGames34=new Set([...numeric25,'times','division','calc','numTren','number15','balance']);
function art34(i){return '<i class="item34" aria-hidden="true" style="background-position:'+(i%4*100/3)+'% '+(Math.floor(i/4)*100/3)+'%"></i>'}
function mat34(m,q){
 const f=q.fact20||'',kind=q.type;
 if(number25.has(m.id)&&/^quantity:\d+$/.test(f)){
  if(kind==='trace24'||kind==='numeral22')return null;
  const n=+f.slice(9),icon=m.id==='box14'?8+(n%3):m.id==='numPair12'?11:fruit34[(n+hash16(m.id))%8];
  return {kind:'quantity',n,icon,show:kind!=='tray22'};
 }
 if(['add','sub','product17','share'].includes(kind)&&/^[+*/-]:\d+\.\d+$/.test(f)){
  let [a,b]=f.slice(2).split('.').map(Number);
  if(kind==='add'){
   let raw=q.cue.replace(/<[^>]+>/g,' ').match(/(\d+)\s*\+\s*(\d+)/);
   if(raw)[a,b]=raw.slice(1).map(Number)
  }
  const icon=fruit34[(hash16(m.id)+a*3+b)%8];
  return {kind, a,b,icon,vertical:m.id.startsWith('lazim')}
 }
 if(kind==='q18n16'&&/^bus:\d+\.\d+\.\d+$/.test(f)){
  const [a,b,n]=f.slice(4).split('.').map(Number);return {kind:'bus',a,b,n}
 }
 if(kind==='before'&&/^\?:\d+\.\d+$/.test(f)){
  const [a,b]=f.slice(2).split('.').map(Number);return {kind:'missing',a,b}
 }
 return null
}
function value34(n,icon,compact=false){
 if(n===0)return '<span class="empty34" data-value="0">0</span>';
 if(n<=10){
  return '<span class="tokens34" style="--cols:'+Math.min(n,compact?3:5)+'" data-value="'+n+'">'+Array.from({length:n},()=>art34(icon)).join('')+'</span>'
 }
 // Base-ten blocks: never show a large pile of identical objects or 700 DOM nodes.
 // A tile labelled 100 is a hundred flat, a rod labelled 10 is ten, a cube is one.
 const parts=[[100,Math.floor(n/100)],[10,Math.floor(n/10)%10],[1,n%10]];
 return '<span class="base34" data-value="'+n+'">'+parts.filter(([,k])=>k).map(([unit,k])=>
  '<span class="group34 group'+unit+'34" data-unit="'+unit+'">'+Array.from({length:k},()=>'<i class="block34">'+(unit===1?'':unit)+'</i>').join('')+'</span>').join('')+'</span>'
}
function tray34(n,icon,label=true,compact=false){
 return '<span class="tray34">'+value34(n,icon,compact)+(label?'<b class="amount34">'+n+'</b>':'')+'</span>'
}
function picture34(d){
 const {kind,a,b,n,icon,show}=d;
 let frame='',eq='';
 if(kind==='quantity'){
  frame=tray34(n,icon,show);
 }else if(kind==='bus'){
  frame='<span class="route34"><span class="stop34">'+art34(12)+'<b>'+a+'</b><small>'+T('Mula','Start')+'</small></span><span class="stop34">'+art34(15)+'<b>−'+b+'</b><small>'+T('Turun','Get off')+'</small></span><span class="stop34">'+art34(15)+'<b>+'+n+'</b><small>'+T('Naik','Get on')+'</small></span></span>';
  eq=a+' − '+b+' + '+n+' = ?';
 }else if(kind==='missing'){
  frame=tray34(a,11,true,true)+'<span class="op34">+</span><span class="tray34 unknown34">?</span><span class="op34">=</span>'+tray34(b,11,true,true)
 }else if(kind==='add'||kind==='sub'){
  const symbol=kind==='add'?'+':'−';
  // Keep the two operand models separate. Do not reveal the answer by drawing the result.
  frame=tray34(a,icon,true,true)+'<span class="op34">'+symbol+'</span>'+tray34(b,kind==='add'?(icon+1)%8:icon,true,true);
  eq=d.vertical?'<span class="column34"><b>'+a+'</b><b>'+symbol+' '+b+'</b><b>?</b></span>':a+' '+symbol+' '+b+' = ?';
 }else if(kind==='product17'){
  // Concrete rows of counters for small products, exact labelled groups otherwise.
  if(a*b<=30&&a<=6&&b<=6){
   frame='<span class="array34" data-rows="'+a+'" data-columns="'+b+'" style="--cols:'+b+'">'+Array.from({length:a*b},()=>art34(icon)).join('')+'</span>'
  }else{
   frame=tray34(a,icon,true,true)+'<span class="op34">×</span>'+tray34(b,icon,true,true)
  }
  eq=a+' × '+b+' = ?'
 }else if(kind==='share'){
  // Total items, and the number of empty plates. A child works out each share.
  frame=tray34(a,icon,true,true)+'<span class="op34">÷</span><span class="tray34"><span class="people34" data-value="'+b+'">'+(b<=12?Array.from({length:b},()=>'<i class="plate34"></i>').join(''):value34(b,15,true))+'</span><b class="amount34">'+b+'</b></span>';
  eq=a+' ÷ '+b+' = ?'
 }
 return '<span class="model34 '+(d.vertical?'vertical34':'')+'" aria-hidden="true"><span class="frame34">'+frame+'</span>'+(eq?'<span class="equation34">'+eq+'</span>':'')+'</span>'
}
function paint34(b,g){
 const q=g.current17,d=q&&mat34(g,q),clue=b.querySelector('.cue16 strong');
 if(!d||!clue)return;
 clue.classList.add('mathCue34');
 clue.innerHTML=picture34(d);
}
// Preserve the existing game engine, IDs, answer buttons, audio and trace gestures.
const beforeDraw34=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 beforeDraw34(b,c,g);if(!g.current17)return;
 paint34(b,g)
};
const beforeVoice34=voice9Toggle;
voice9Toggle=function(){beforeVoice34();if(game?.eng==='quest16'&&ctx9?.b&&!game.finished)paint34(ctx9.b,game)};
// A separate parental setting retains the large challenge bank, without forcing
// toddlers to recognise hundreds or preschoolers to perform older arithmetic.
const enrichment34=i=>get17('mathEnrich34.'+i,false);
function appropriate34(m,q,a){
 if(a>=8)return true;
 if(number25.has(m.id))return +q.fact20.slice(9)<=countLimit34(a);
 if(a>=7&&!['numTren','number15'].includes(m.id))return true;
 if(sums25.has(m.id)){
  const d=mat34(m,q);if(!d)return true;
  const value=d.kind==='add'?d.a+d.b:d.a;
  return value<=operationLimit34(a)
 }
 if(m.id==='bus14'){
  const d=mat34(m,q);return !d||Math.max(d.a,d.b,d.n,d.a-d.b+d.n)<=operationLimit34(a)
 }
 if(['numTren','number15'].includes(m.id)){
  return /^\d+$/.test(q.right)&&+q.right<=countLimit34(a)&&[...q.cue.replace(/<[^>]+>/g,' ').matchAll(/\d+/g)].every(v=>+v[0]<=countLimit34(a))
 }
 return true
}
const deckBefore34=book19;
function limitDeck34(m,d,a,expanded){
 if(expanded||a>=8||!mathGames34.has(m.id))return d;
 const list=pool20(m).filter(q=>appropriate34(m,q,a));
 const bank=d.bank16.filter(q=>appropriate34(m,q,a));
 const pos=list.length-bank.length;
 return {...d,bank16:bank,total17:list.length,at16:pos,base17:pos}
}
book19=function(m){
 const d=deckBefore34(m);return limitDeck34(m,d,age(),enrichment34(active))
};
function toggle34(i,on){
 store17('mathEnrich34.'+i,!!on);
 toast(T('Tetapan matematik disimpan.','Math setting saved.'));
 render()
}
const beforeParent34=parentsPage;
parentsPage=function(){
 return beforeParent34()+'<section class="panel parent34"><h2>'+T('Aras matematik','Math level')+'</h2><p>'+T('Latihan asas umur 2–7 tahun menggunakan nombor dan operasi kecil. Apabila semua fakta selesai, aktifkan pengayaan hanya jika anak sudah bersedia. Rekod lama kekal.','Ages 2–7 use small numbers and operations. After all basic facts are done, enable enrichment only when your child is ready. Earlier progress is kept.')+'</p>'+state.profiles.map((q,i)=>'<label class="enrich34"><input type="checkbox" '+(enrichment34(i)?'checked':'')+' onchange="toggle34('+i+',this.checked)"><span>'+esc(q.name)+' · '+T('Pengayaan matematik','Math enrichment')+'</span></label>').join('')+'</section>'
};

// New illustrated subjects for younger children and nature recognition. The
// ambiguous petai cell is intentionally not mapped. Do not inflate bank size.
const atlas34=[
 ['warna-junior34',[701,704,706,709,710,711,712,714,715,716,718,720,721,722,723,724,726,729,734,735,736,737,738,739,740]],
 ['warna-nature34',[147,148,149,null,151,152,153,154,155,156,157,158,174,175,176,177,178,488,489,490,491,492,493,510,511]]
];
const subjects34=new Map(atlas34.flatMap(([name,ids])=>ids.flatMap((id,i)=>id===null?[]:[[id,[name,i]]])));
const artBefore34=illustration32;
illustration32=function(id){
 const cell=subjects34.get(id);
 if(!cell)return artBefore34(id);
 const [file,i]=cell;
 return '<i aria-hidden="true" class="art32 artNew34" style="background-image:url(./'+file+'.webp);background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>'
};
