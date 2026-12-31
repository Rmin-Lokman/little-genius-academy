Object.assign(bundle23,audio26,suara26);
Object.assign(prompts16,kata26);
const old26=pool20,store26=new Map();
const modes26={
 animal14:'sea lone animal',faunaCari:'wing lone wing',faunaPadan:'egg lone egg',
 same:'herd common group',
 warnaKenal:'colour common palette',warnaCari:'colour remove less',warnaPadan:'colour add more',
 tanglung:'colour common lantern',selipar:'colour remove slip',balang:'colour add bottle',wau:'colour add kite',
 crayon12:'colour remove pencil',sock14:'colour common sock',pop14:'colour remove balloon',swap14:'colour add paint',
 bentukKenal:'shape common form',bentukCari:'shape remove formLess',bentukPadan:'shape add formName',
 blocks14:'shape add formAdd',bayang:'shape remove shadow',
 pack10:'kit remove kit',shop10:'market common same',buahKenal:'fruit common fruit',sayurKenal:'veg remove veg',
 makanCari:'market add market',makanAsing:'market odd sort',recipe14:'veg remove chef',feed:'market remove eat',
 rideKenal:'road common ride',rideCari:'road remove leave',ridePadan:'road add arrive',
 rideAsing:'road odd travel',rideTeka:'road common route',trip14:'road remove ticket',
 badanKenal:'body common body',badanSentuh:'body add bodyNew',badanLabel:'body add bodyName',bodyPair12:'body remove bodyLost',
 shift14:'job add team',kerjaCari:'job remove depart',kerjaKenal:'job common job'
};
const named26=ids21('rideTeka badanLabel bentukPadan');
const item26=(x,pic,bin)=>({label:nm9(x),pic,bin});
function sources26(kind,id){
 if(kind==='colour'){
  const render={tanglung:lantern9,selipar:c=>slip9(c,0),balang:drink9,wau:wau9,
   pop14:c=>svg21('<path fill="none" stroke="#22476a" stroke-width="3" d="M50 65q-9 19 2 32"/><ellipse fill="'+c+'" cx="50" cy="37" rx="33" ry="35" stroke="#23415c" stroke-width="2"/><path d="M32 27q3-8 10-10" fill="none" stroke="#fff9" stroke-width="5" stroke-linecap="round"/>'),
   crayon12:c=>svg21('<path d="M33 91V27L50 4L67 27V91Z" fill="'+c+'" stroke="#203f56" stroke-width="3"/><path stroke="#244469" stroke-width="4" d="M33 29H67M33 76H67"/>'),
   sock14:c=>svg21('<path fill="'+c+'" d="M21 8H61V55Q96 60 88 80Q83 97 42 87Q18 83 21 62Z" stroke="#203f56" stroke-width="3"/><path stroke="#274157" stroke-width="4" d="M21 21H61"/>')
  }[id]||blob9;
  return COLOURS9.map(x=>item26(x,render(x.c)))
 }
 if(kind==='shape')return SHAPES9.map(x=>item26(x,shape9(x.s,id==='bayang'?'#254266':'#067c92','#123654')));
 if(kind==='fruit'||kind==='veg'||kind==='market'){
  const fruit=fresh23.slice(0,39).filter((x,i)=>![19,31].includes(i));
  const veg=fresh23.slice(39).filter((x,i)=>![2,3,7,8,9,10,13,17,18,20,32,37,39].includes(i));
  return (kind==='fruit'?fruit:kind==='veg'?veg:[...fruit,...veg]).map(x=>({...x,bin:+x.veg}))
 }
 if(['sea','wing','egg','herd'].includes(kind)){
  const land=[13,66,67,128,5,4,48,69,71,76,78,11,10,7,6,79,145,146,147,8,9,12,144,322,323];
  const yes={sea:[1,2,3,72,73,74,75,51],wing:[65,142,43,49,64,77,70,140,139,141,138,34,15,137,320],egg:[142,43,49,64,70,140,139,141,138,15,36,51,68],herd:[]}[kind];
  return ANIMALS9.filter(x=>land.includes(x.p)||yes.includes(x.p)).map(x=>item26(x,pic9(x.p),+yes.includes(x.p)))
 }
 if(kind==='kit')return bags24.filter((x,i)=>![14,17,20,34].includes(i));
 if(kind==='job')return JOBS9.map(x=>item26(x,pic9(x.p)));
 if(kind==='road')return RIDES9.filter(x=>![42,316].includes(x.p)).map(x=>item26(x,pic9(x.p),x.bin));
 if(kind==='body')return BODY9.map(x=>item26(x,body9(ring9(x))));
}
const row26=xs=>'<span class="rail26">'+xs.map(x=>'<i class="cell26">'+x.pic+'</i>').join('')+'</span>';
function sets26(m){
 const id=m.id,[kind,mode,tag]=modes26[id].split(' '),items=sources26(kind,id),out=[],young=age()<5;
 const name=i=>items[i].label.split('|')[0],N=items.length;
 const draw=i=>items[i];
 const pick=i=>[named26.has(id)?'<span class="word26">'+esc(tx9(items[i].label))+'</span>':'<span class="choice26">'+items[i].pic+'</span>',[items[i].label]];
 const display=xs=>row26(xs.map(draw));
 const mix=(xs,n)=>shuffled17(xs,hash16(n+' '+id));
 function add(answer,others,task=mode,type=tag+'26'){
  const key=task==='lone'?'trait:'+kind+':'+name(answer):'relation:'+kind+':'+task+':'+name(answer)+'/'+others.map(name).sort().join('/');
  const all=[answer,...others],seed=hash16(key);
  let a,b,level=others.length===1?0:1;
  if(task==='common'){
   a=mix([answer,others[0]],key+'A');b=mix([answer,others[1]],key+'B')
  }else if(task==='odd'||task==='lone'){a=mix(all,key);b=[]}
  else{
   a=mix(all,key);b=a.filter(i=>i!==answer);
   if(task==='add')[a,b]=[b,a]
  }
  // Marked anatomies are never keyed by position or colour.
  const cue='<span class="pair26 '+kind+'26">'+display(a)+(b.length?'<span class="arrow26" aria-hidden="true">'+(task==='common'?'• • •':'↓')+'</span>'+display(b):'')+'</span>';
  const difficult=all.some(i=>i>=(kind==='body'?7:kind==='shape'?7:kind==='colour'?6:kind==='road'?10:kind==='job'?7:14));
  const q=card24(type,key,cue,[],all.map(pick),level*2+Number(difficult));
  q.logic26={a,b,task,answer,all,kind};out.push(q)
 }
 // The animal trait is a single fact, irrespective of distractors.
 const task=mode!=='lone'?mode:id==='faunaCari'?'remove':'common';
 if(mode==='lone'){
   const land=items.map((_,i)=>i).filter(i=>!items[i].bin);
   items.forEach((x,i)=>{if(x.bin)add(i,mix(land,i).slice(0,2))})
 }
 const small=[],big=[];
 for(let x=0;x<N;x++){
  if(task==='remove'||task==='add')for(let y=0;y<N;y++)if(x!==y)small.push([x,[y]]);
  for(let y=0;y<N;y++)if(x!==y)for(let z=y+1;z<N;z++)if(x!==z){
   if(mode==='lone'&&id==='animal14'&&!(items[x].bin||items[y].bin||items[z].bin))continue;
   if(task==='odd'&&(items[y].bin!==items[z].bin||items[y].bin===items[x].bin))continue;
   big.push([x,[y,z]])
  }
 }
 const choose=(list,size)=>mix(list,kind+task).slice(0,size);
 const simple=choose(small,140);
 for(const [x,ys] of simple.concat(choose(big,650-simple.length-out.length))){
  if(mode==='lone')add(x,ys,task,task==='remove'?'lost26':'group26');
  else add(x,ys)
 }
 return out
}
function prepare26(m){
 const id=m.id,core=core21(m);
 if(!modes26[id])return old26(m);
 let start=core.filter(q=>!q.type.startsWith('q18n'));
 if(['pack10','recipe14'].includes(id))start=core;
 if(modes26[id].startsWith('colour')){
  const known=new Set(start.map(q=>q.voice[0]));
  for(const x of COLOURS9)if(!known.has(nm9(x))){
    const xs=[x,...COLOURS9.filter(y=>y!==x)];
    start.push(card24('codeColour26','colour26:'+x.ms,blob9(x.c),[nm9(x)],xs.map(y=>[blob9(y.c),[nm9(y)]]),0))
  }
 }
 if(id==='kerjaCari'||id==='kerjaKenal'||id==='shift14'){
  const cut=age()<=4?1:age()<=6?4:12;
  const tasks=occupations23(m).filter(q=>tugas23[q.job23].indexOf(q.voice[0])<cut&&!(age()<7&&[8,9,12].includes(q.job23)));
  start=start.concat(tasks.map(q=>({...q,level22:1})))
 }
 return start.concat(sets26(m))
}
prompts16.codeColour26=prompts16.tone23;
pool20=function(m){
 if(!modes26[m.id])return old26(m);
 let k=state.lang+'-'+age()+'-'+m.id;
 if(!store26.has(k)){
  if(store26.size>=10)store26.delete(store26.keys().next().value);
  store26.set(k,prepare26(m))
 }
 return store26.get(k)
};
// A close look at each picture is available even when the child cannot read.
const drawBoard26=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 drawBoard26(b,c,g);
 const q=g.current17,info=q?.logic26;
 if(!info)return;
 const items=sources26(info.kind,g.id),cells=b.querySelectorAll('.pair26 .cell26');
 const seq=info.a.concat(info.b);
 cells.forEach((cell,i)=>{
  const x=items[seq[i]];if(!x)return;
  cell.setAttribute('aria-label',tx9(x.label));
  cell.onclick=e=>{
   e.stopPropagation();
   if(!c.alive()||busy9)return;
   if(voiceOn9())say9([x.label]);
   cells.forEach((v,j)=>v.classList.toggle('focus26',j===i))
  }
 })
};
function ridesAlbum26(){
 const sheet=document.createElement('dialog');sheet.className='album22 k9 photos26';document.body.appendChild(sheet);
 let at=0;
 const all=[...angkut23].sort((x,y)=>Number(/Proton|Perodua/.test(y[1]))-Number(/Proton|Perodua/.test(x[1])));
 const label={sky:'Kapal terbang|Plane',rail:'Kereta api|Train',sea:'Kapal|Ship',car:'Kereta|Car'};
 function show(){
  let [key,name,k]=all[at];
  sheet.innerHTML='<div class="top22"><button data-x aria-label="'+T('Tutup','Close')+'">×</button><b>'+(at+1)+' / '+all.length+'</b><button data-shuffle aria-label="'+T('Rawak','Shuffle')+'">⤨</button></div><button class="listen22"><i class="photo26" data-ride="'+key+'"></i><b>'+esc(name)+'</b><em>▶ '+tx9(label[k])+'</em></button><div class="step22"><button data-left>‹ '+T('Sebelum','Previous')+'</button><button data-right>'+T('Seterusnya','Next')+' ›</button></div>';
  showPhoto23(sheet.querySelector('[data-ride]'));
  sheet.querySelector('.listen22').onclick=()=>{if(voiceOn9())say9([label[k]])};
  sheet.querySelector('[data-x]').onclick=()=>sheet.close();
  sheet.querySelector('[data-left]').onclick=()=>go(-1);
  sheet.querySelector('[data-right]').onclick=()=>go(1);
  sheet.querySelector('[data-shuffle]').onclick=()=>go(1+Math.floor(Math.random()*(all.length-1)))
 }
 function go(n){at=(at+n+all.length)%all.length;show()}
 sheet.onclose=()=>{hush9();sheet.remove()};sheet.showModal();show()
}
const hubBefore26=hubPage;
hubPage=function(){
 const html=hubBefore26();
 if(menu16!=='ride'||v9.old||selecting17)return html;
 return html.replace('<div class="grid9">','<button class="albumOpen22" onclick="ridesAlbum26()">'+pic9(25)+'<span>'+T('Album kenderaan','Vehicle photos')+'</span> ▶</button><div class="grid9">')
};
// A picture alone is not a new puzzle. Each cavity has a distinct free polyomino.
const select26=pool20,geometry26=new WeakMap();
function cavity26(code){
 let cells=[...code].map(v=>parseInt(v,36));
 const w=Math.max(...cells.map(i=>i%5))+1,h=Math.max(...cells.map(i=>Math.floor(i/5)))+1;
 const scale=78/Math.max(w,h);
 return cells.map(i=>'M'+((100-scale*w)/2+scale*(i%5))+' '+((100-scale*h)/2+scale*Math.floor(i/5))+'h'+scale+'v'+scale+'h-'+scale+'Z').join('')
}
function puzzle26(m){
 const forms=shuffled17(silhouettes23(),hash16(m.id)),pics=m.id==='jig'?bags24:ANIMALS9.map(x=>item26(x,pic9(x.p)));
 return forms.map((code,i)=>{
  const x=pics[i%pics.length];
  const hole='<svg aria-hidden="true" viewBox="0 0 100 100"><path fill="#193956" d="'+cavity26(code)+'"/></svg>';
  const cue='<span class="jig26">'+x.pic+hole+'</span>';
  const answers=[0,137,383].map(d=>[svg21('<path fill="#067e83" d="'+cavity26(forms[(i+d)%forms.length])+'"/>'),[prompts16.piece21]]);
  return card24('piece21','hole:'+code,cue,[],answers,0)
 })
}
function recall26(){
 let out=[],items=ANIMALS9.map(x=>item26(x,pic9(x.p)));
 const pair=(a,b)=>[duoPic24(items[a],items[b]),[items[a].label,items[b].label]];
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
  const a=pair(i,j),c=(j+1)%items.length===i?(j+2)%items.length:(j+1)%items.length;
  out.push(card24('remember22','memory:'+items[i].label+'/'+items[j].label,a[0],[],[a,pair(i,c),pair(c,j)],j<20?0:1))
 }
 return shuffled17(out,1672).slice(0,720)
}
pool20=function(m){
 if(!['memory','jig','faunaCantum'].includes(m.id))return select26(m);
 const core=core21(m);
 if(!geometry26.has(core))geometry26.set(core,core.concat(m.id==='memory'?recall26():puzzle26(m)));
 return geometry26.get(core)
};
