// Single exercises only. Answer choices, artwork, avatars and session position are never identity.
const core21=pool20,voice21=option17,table21=new WeakMap();
const ids21=s=>new Set(s.split(' '));
const letters21=ids21('abcKenal abcCari abcKebun abcPadan abcTren abcJambatan abcTulis listen15');
const head21=ids21('abcKenal abcKebun abcTulis');
const board21=ids21('numKenal numCari numTulis numTren number15');
const maths21=ids21('times division');
const shapes21=ids21('blocks solid same jig memory faunaCantum faunaPadan bodyPair12 ridePadan badanLabel planetSaiz ');
const motifs21=ids21('odd pattern');
// New spoken prompts reuse locally available recordings.
Object.assign(prompts16,{
 map21:'Ikut anak panah.|Follow the arrow. Where do we go?',
 cloth21:'Cari corak yang sama.|Find the match.',
 fit21:'Cari bentuk yang sepadan.|Find the same shape.',
 piece21:'Cari kepingan yang muat.|Fit the shapes into the matching spaces.',
 look21:'Cari gambar yang sama.|Find the matching picture.',
 code21:'Cari nombor yang sama.|Find the match.',
 case21:'Padankan perkataan.|Find the match.',
 hear21:'Dengar dan pilih.|Listen and choose.',
 sen21:'Berapakah jumlah wang?|How much altogether?'
});
function one21(type,id,cue,voice,right,opts,props={}){
 return {type,key:id,fact20:id,cue,voice,right,opts,extra21:true,...props}
}
const sayWord21=w=>state.lang==='ms'?w+'|':'|'+w;
function alphabet21(m,core){
 const id=m.id,words=dict20[state.lang],out=[],src=new Set(core.map(q=>normalize20(q.voice[0]?.replace('|',''))));
 const excluded=new Set(core.flatMap(q=>q.voice.map(x=>normalize20(tx9(x)))));
 for(let i=0;i<words.length;i++){
  const w=words[i],u=w.toUpperCase(),v=sayWord21(w);
  if(excluded.has(w)||src.has(w))continue;
  let k='word:'+w,opts=[u,...[17,73,135].map(n=>words[(i+n)%words.length].toUpperCase())];
  if(id==='listen15'||id==='abcPadan'){
   out.push(one21(id==='listen15'?'hear21':'case21',k,id==='listen15'&&age()>=6? '♫':'<span class="case21">'+w+'</span>',[v],u,opts,{whole21:w}));
   continue
  }
  let at=head21.has(id)?0:['abcJambatan','abcCari'].includes(id)?w.length-1:Math.floor(w.length/2);
  const type=id==='abcTren'?'spell':at===0?'first17':'q18n31';
  const help=age()<=4||id==='abcTulis';
  const cue='<span class="case21">'+u.slice(0,at)+'<b>'+(type==='spell'&&!help?'_':u[at])+'</b>'+u.slice(at+1)+'</span>';
  out.push(one21(type,k,cue,[v],u[at],abc20,{whole21:w,at21:at}))
 }
 return out
}
option17=function(q,v){
 if(q.audio21)return q.audio21(v);
 if(q.type==='case21'||q.type==='hear21')return [sayWord21(v.toLowerCase())];
 if(q.type==='code21')return [...v].map(x=>num9(+x));
 if(q.extra21&&/^\d+$/.test(v)&&+v>100)return speakNum21(+v);
 return voice21(q,v)
};
function speakNum21(n){
 if(n<=100)return [num9(n)];
 if(n<200)return [num9(100),num9(n-100)];
 // The local English recordings include digits and "one hundred" only.
 return String(n).split('').map(x=>num9(+x))
}
function arithmetic21(m,core){
 let out=[],div=m.id==='division';
 for(let x=13;x<=99;x++)for(let y=2;y<=9;y++){
  let a=div?x*y:x,b=y,n=div?x:x*y;
  const type=div?'share':'product17',key=(div?'/:':'*:')+(div?a+'.'+b:b+'.'+a);
  let opts=[n,n-1,n+1,n+2].map(String);
  out.push(one21(type,key,a+(div?' ÷ ':' × ')+b,[...speakNum21(a),div?'bahagi|divided by':'darab|times',num9(b)],String(n),opts))
 }
 return out
}
function tickets21(m){
 const out=[];
 for(let n=100;n<=999;n++){
  const v=String(n),opts=[v,String(100+(n+1)%900),String(100+(n+387)%900)];
  const cue='<span class="ticket21">'+v+'</span>';
  out.push(one21('code21','ticket:'+v,cue,[...v].map(x=>num9(+x)),v,opts))
 }
 return out
}
// Unordered purses: changing coin positions is never a new sum.
function purse21(){
 const out=[],coins=[5,10,20,50,100,500,1000,2000,5000];
 function visit(all,start,sum){
  if(all.length>=2&&sum%100===0&&sum<=10000){
   let values=all.map(x=>'RM'+x/100);
   const total=sum/100;
   const cue='<span class="notes21">'+values.map(v=>'<b>'+v+'</b>').join('')+'</span>';
   const answers=[total,total+1,total-1,total+2].filter(x=>x>0&&x<=100).map(n=>'RM'+n);
   out.push(one21('sen21','notes:'+all.join('.'),cue,all.flatMap(x=>[num9(x/100),'ringgit|ringgit']),'RM'+total,answers))
  }
  if(all.length===8)return;
  for(let i=start;i<coins.length;i++)if(sum+coins[i]<=10000)visit([...all,coins[i]],i,sum+coins[i])
 }
 visit([],4,0);return out
}
const palettes21=['#dc344b','#145aca','#ffcb27','#129869','#8e40c0','#fa7b14'];
const gear21={
 tanglung:'M19 13H81Q104 50 81 87H19Q-4 50 19 13Z',
 selipar:'M32 15Q47 2 68 12Q92 24 72 65Q66 100 41 95Q19 91 26 60Q12 32 32 15Z',
 balang:'M14 8H86L79 90Q50 99 21 90Z',
 wau:'M50 3Q88 7 99 40L72 59L91 89Q50 107 9 89L28 59L1 40Q12 7 50 3Z',
 warnaPadan:'M50 4L96 50L50 96L4 50Z',
 crayon12:'M10 12H90V91H10Z',
 sock14:'M37 5H85V71Q85 96 62 96H24Q1 91 9 71L37 54Z',
 pop14:'M50 91C-13 55 5 4 50 4S113 55 50 91Z',
 swap14:'M4 48L16 15L37 6Q50 24 63 6L84 15L96 48L78 55V93H22V55Z',
 warnaKenal:'M50 3A47 47 0 1 1 49 3Z',warnaCari:'M15 8H85Q94 8 94 20V80Q94 92 85 92H15Q6 92 6 80V20Q6 8 15 8Z'
};
const svg21=body=>'<svg class="design21" aria-hidden="true" viewBox="0 0 100 100">'+body+'</svg>';
function fabric21(id,code){
 let path=gear21[id]||gear21.warnaCari;
 let pieces=[...code].map((c,i)=>'<rect y="'+(100*i/code.length)+'" width="100" height="'+(100/code.length+.4)+'" fill="'+palettes21[c]+'"/>').join('');
 let below=id==='pop14'?'<path d="M50 87l-7 11h14z" fill="#b24069"/>':id==='tanglung'?'<path stroke="#d68419" stroke-width="8" d="M24 10H76M24 90H76M50 91v9"/>':'';
 return svg21(below+'<path fill="#24345b" transform="translate(0 3)" d="'+path+'"/><g style="clip-path:path(\''+path+'\')">'+pieces+'<path d="M66 0Q97 67 33 100H100V0" fill="#102950" opacity=".17"/><path d="M3 32Q47 -6 83 17L53 2H10Z" fill="white" opacity=".42"/></g><path d="'+path+'" fill="none" stroke="#343959" stroke-width="2.5"/>')
}
function stripes21(id){
 // One woven design. Five or six non-interchangeable bands, no adjacent duplicates.
 let out=[],k=age()<4?4:age()<7?5:6,len=k===4?6:5;
 function walk(s){
  if(s.length<len){for(let j=0;j<k;j++)if(s.slice(-1)!==String(j))walk(s+j);return}
  out.push(s)
 }
 walk('');return out
}

function mosaic21(id,code){
 let colors=[...code].map(Number);
 const other=step=>colors.map((n,i)=>(n+(age()<5||i%2===0?step:0))%(age()<4?4:age()<7?5:6)).join('');
 let opts=[code,other(1),other(2)];
 return one21('cloth21','band:'+code,code,[],code,opts,{draw21:v=>fabric21(id,v),audio21:()=>[prompts16.cloth21]})
}
// Enumerate connected tiles. A translation of a tile has the same key.
const tiles21=new Map();
function tileSet21(n){
 if(tiles21.has(n))return tiles21.get(n);
 let set=new Set(['0']);
 for(let j=1;j<n;j++){
  let next=new Set();
  for(let s of set){
   let a=[...s].map(x=>parseInt(x,36));
   for(let p of a)for(let [dx,dy] of [[-1,0],[1,0],[0,1],[0,-1]]){
    let x=p%5+dx,y=Math.floor(p/5)+dy;
    if(x<0||y<0||x>=5||y>=5||a.includes(y*5+x))continue;
    next.add(s.concat((y*5+x).toString(36)).split('').sort().join(''))
   }
  }
  // The upper left corner need not be occupied.
  for(let s of set)for(let d of [1,5]){
   let a=[...s].map(x=>parseInt(x,36));
   if(a.some(p=>d===1?p%5===4:p>=20))continue;
   for(let p of a)if(d===1?p%5===0:p<5)next.add([...a.map(x=>x+d),p].map(x=>x.toString(36)).sort().join(''))
  }
  set=next
 }
 let out=[...set];tiles21.set(n,out);return out
}
const cube21=(s,dark=false,iso=false)=>{
 let a=[...s].map(x=>parseInt(x,36)),w=Math.max(...a.map(i=>i%5))+1,h=Math.max(...a.map(i=>Math.floor(i/5)))+1;
 let r=85/Math.max(w,h),path='';
 for(let i of a){
  let x=(100-w*r)/2+(i%5)*r,y=(94-h*r)/2+Math.floor(i/5)*r;
  let rect=(dy,fill)=>'<rect x="'+x+'" y="'+(y+dy)+'" width="'+(r+.25)+'" height="'+(r+.25)+'" rx="'+(dark?.5:3)+'" fill="'+fill+'"/>';
  path+=rect(4,dark?'#26364b':'#1464a2')+rect(0,dark?'#26364b':'#11babc');
  if(!dark)path+='<path d="M'+(x+3)+' '+(y+3)+'h'+(r-6)+'" stroke="#adfff3" stroke-width="2.8" stroke-linecap="round"/>'
 }
 return svg21(iso?'<g transform="translate(50 50) scale(.73 .58) rotate(45) translate(-50 -50)">'+path+'</g>':path)
};
function shapeCard21(m,code,i,set,object){
 const iso=['solid','blocks'].includes(m.id),match=!iso&&!object&&m.id!=='bayang';
 let extra=[set[(i+159)%set.length],set[(i+421)%set.length]];
 let type=object?'piece21':'fit21',opts=[code,...extra];
 let draw=v=>cube21(v,false,iso);
 return one21(type,'tile:'+code,code,object?.label||[],code,opts,{draw21:draw,object21:object,
  sample21:()=>match?draw(code):cube21(code,true,iso),audio21:()=>[prompts16[type]]})
}
// A track is one spatial problem. Its complete movement vector is the solution.
// The start offset, character, theme and destination are excluded from the identity.
const walks21=new Map();
function tracks21(n,low,high){
 const key=[n,low,high].join('.');
 if(walks21.has(key))return walks21.get(key);
 const paths=new Map(),moves=[1,n,-1,-n];
 function visit(a,s){
  if(s.length>=low&&!paths.has(s))paths.set(s,a);
  if(s.length===high)return;
  const x=a[a.length-1];
  for(let i=0;i<4;i++){
   let y=x+moves[i];
   if(y<0||y>=n*n||a.includes(y)||Math.abs(x%n-y%n)>1)continue;
   if(a.some(v=>v!==x&&Math.abs(v%n-y%n)+Math.abs(Math.floor(v/n)-Math.floor(y/n))===1))continue;
   visit([...a,y],s+i)
  }
 }
 for(let i=0;i<n*n;i++)visit([i],'');
 let all=[...paths];walks21.set(key,all);return all
}
function targets21(m,core){
 let targets=new Map();
 for(let q of core){
  if(q.cue.includes('q18')||q.type.startsWith('q18n'))continue;
  let label=voice21(q,q.right),image=picture17(q.right);
  if(q.type==='coast17'||q.type==='group17'||q.type==='locate17'){image=q.cue;label=q.voice}
  if(q.type==='large'||q.type==='order'||q.type==='rm17'&&q.right.includes('svg')===false)continue;
  if(label.length&&image.length&&(image.includes('<')||image.length<=5)&&!targets.has(image))targets.set(image,{image,label})
 }
 if(!targets.size)throw Error('missing target '+m.id);
 return [...targets.values()]
}
const maps21={
 daily:[407,454],fauna:[417,469],makan:[407,441],ride:[452,453],kerja:[454,412],badan:[473,474],sos:[454,319],angkasa:[42,106],jawi:[425,426],num:[456,460],duit:[471,407],lagi:[5,469],bentuk:[460,405]
};
function mapCard21(m,path,obj,t){
 let [s,a]=path;
 const n=age()<5?4:5;
 let origin=(maps21[m.cat]||maps21.lagi)[0];
 if(m.id==='weather10')origin=406;
 if(m.id==='plant14')origin=401;
 if(m.id==='bus14')origin=456;
 if(m.id==='rideCari'||m.id==='rideKenal')origin=453;
 if(m.id==='feed')origin=11;
 if(m.id==='recipe14')origin=57;
 if(m.id==='sos')origin=454;
 if(m.id==='world:doa')origin=454;
 let voice=m.id==='faunaBunyi'?['♪'+obj.label[0].split('|')[0]]:obj.label;
 return one21('map21','walk:'+s,s,voice,s,[s,'x'+s],{path21:a,object21:obj,n21:n,targets21:t,start21:origin,audio21:()=>obj.label})
}
const priorBook21=book19;
const cloths21=new Map();
function reserve21(m,core){
 let id=m.id,a=age(),t=targets21(m,core);
 if(letters21.has(id))return alphabet21(m,core);
 if(board21.has(id)&&a>=5)return tickets21(m);
 if(maths21.has(id))return arithmetic21(m,core);
 if(id==='duitKenal'&&a>=7)return purse21();
 if(m.cat==='warna'||motifs21.has(id)){
  let k=Math.min(7,a);
  if(!cloths21.has(k))cloths21.set(k,stripes21(id));
  return shuffled17(cloths21.get(k),hash16(id)).slice(0,550).map(x=>mosaic21(id,x))
 }
 if(m.cat==='bentuk'||shapes21.has(id)){
  const all=tileSet21(a<=4?7:8),seq=shuffled17(all,hash16(id)),obj=m.cat!=='bentuk'&&!['solid','blocks','same','memory'].includes(id);
  return seq.slice(0,550).map((x,i)=>shapeCard21(m,x,i,seq,obj?t[i%t.length]:null))
 }
 const categories=groups21(m,core);let paths=a<5?tracks21(4,4,8):a<7?tracks21(5,6,7):a<9?tracks21(5,8,9):tracks21(5,9,10);
 return shuffled17(paths,hash16(id)).slice(0,550).map((p,i)=>relate21(m,mapCard21(m,p,t[i%t.length],t),categories,i))
}
pool20=function(m){
 let core=core21(m);if(core.length>=500)return core;
 if(table21.has(core))return table21.get(core);
 const result=core.slice(),used=new Set(core.map(x=>x.fact20));
 for(let q of reserve21(m,core)){
  if(used.has(q.fact20))continue;
  used.add(q.fact20);result.push(q)
 }
 table21.set(core,result);return result
};
book19=function(m){
 let d=priorBook21(m);
 if(!d.bank16.some(x=>x.extra21))return d;
 let core=d.bank16.filter(x=>!x.extra21),extra=d.bank16.filter(x=>x.extra21);
 // Teach the original set first, then open the labelled practical workshop.
 d.bank16=core.concat(extra);d.core21=pool20(m).filter(x=>!x.extra21).length;
 return d
};
const playCore21=ENG9.quest16;
function trackBoard21(b,c,g,q){
 const path=q.path21,n=q.n21,target=q.object21;
 let at=0,done=false,drag=null;
 b.dataset.kind='map21';g.current17=q;
 const extras=q.targets21.filter(t=>t.image!==target.image&&t.label[0]!==target.label[0]);
 const fields=Array.from({length:n*n},(_,i)=>path.includes(i)?(q.correct21?.[path.indexOf(i)%q.correct21.length]||target):extras[i%extras.length]||{image:'•',label:[prompts16.map21]});
 const grid=fields.map((t,i)=>'<button type="button" class="cell21 '+(i!==path[0]?'answer16':'')+'" data-index="'+i+'">'+t.image+'</button>').join('');
 const accessible=target.label.map(tx9).join(' ');
 b.innerHTML='<div class="stage16"><div class="meter16">'+showCount17(g,q,{})+'</div><button class="destination21" onclick="repeat9()">'+target.image+'<strong>'+accessible+'</strong></button><div class="choices16 walk21" style="--count:'+n+'">'+grid+'</div></div>';
 const box=b.querySelector('.walk21'),cells=[...box.children];
 cells.forEach((el,i)=>{prepareAudio17(el,fields[i].label);el.setAttribute('aria-label',fields[i].label.map(tx9).join(' '));el.onclick=()=>advance(i,true)});
 const show=()=>{
  let el=cells[path[at]];
  el.className='cell21 on21';
  el.innerHTML=pic9(q.start21)+'<strong>'+['→','↓','←','↑'][+q.cue[at]]+'</strong>';
  el.setAttribute('aria-label',tx9(prompts16.map21));
  if(age()<5)cells[path[at+1]].classList.add('nextStep21')
 };
 function advance(i,byTap){
  if(done||busy9||!c.alive()||game!==g)return;
  const prev=path[at];
  if(i===prev||path.slice(0,at).includes(i))return;
  if(i!==path[at+1]){
   if(byTap){c.bad([],cells[i]);cells[path[at+1]].classList.add('nextStep21')}
   return
  }
  const old=cells[prev];
  old.className='cell21 past21';old.innerHTML='<b>'+['→','↓','←','↑'][+q.cue[at]]+'</b>';
  at++;
  if(at+1===path.length){
   done=true;cells[i].classList.add('hit16');saveCard17(g,q);g.at16++;c.good(target.label);return
  }
  show();ding9(true);wait9()
 }
 box.onpointerdown=e=>{drag=e.pointerId;box.setPointerCapture?.(drag);let el=e.target.closest('[data-index]');if(el)advance(+el.dataset.index,true)};
 box.onpointermove=e=>{
  if(e.pointerId!==drag||done)return;
  const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-index]');
  if(el&&box.contains(el))advance(+el.dataset.index,false)
 };
 box.onpointerup=box.onpointercancel=()=>{drag=null};
 c.demo=()=>done?null:[cells[path[at+1]]];show();
 const label='Ikut anak panah.|Follow the arrow. Where do we go?';
 c.ask(label,[label,...q.voice])
}
ENG9.quest16=function(b,c,g){
 let i=g.at16-g.base17,q=g.bank16[i];
 if(!q?.extra21)return playCore21(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 if(q.path21)return trackBoard21(b,c,g,q);
 if(!q.draw21)return playCore21(b,c,g);
 const correct=q.draw21(q.right),opts=q.opts.map(v=>q.draw21(v));
 let display=q.sample21?q.sample21():correct;
 if(q.object21)display='<span class="board21">'+q.object21.image+display+'</span>';
 const staged={...q,cue:display,opts,right:correct};
 g.bank16[i]=staged;
 try{playCore21(b,c,g)}finally{g.bank16[i]=q}
 if(g.id==='memory'&&age()>=4){
  const s=b.querySelector('.cue16 strong');
  const cover=()=>setTimeout(()=>{if(c.alive())s.classList.add('cover21')},2600);
  cover();b.querySelector('.cue16').onclick=()=>{s.classList.remove('cover21');say9(c.voice);cover()}
 }
};
const show21=showCount17;
showCount17=function(g,q,part){
 const label=q.path21?'Jejak|Trail':q.type==='cloth21'?'Corak|Pattern':q.draw21?'Bentuk|Shape':q.type==='code21'?'Tiket|Ticket':'';
 return (label?'<b class="tag21">'+tx9(label)+'</b>':'')+show21(g,q,part)
};
const menu21=hubPage;
hubPage=function(){
 let h=menu21();
 if(!menu16||menu16===true||v9.old||selecting17||limitHit())return h;
 const list=catalog16.filter(m=>m.cat===menu16&&m.min<=age());let i=0;
 return h.replace(/<small class="score16">([^<]*)<\/small>/g,(old,s)=>{
  const m=list[i++];if(!m)return old;
  const pool=pool20(m),first=pool.find(q=>q.extra21);
  if(!first)return old;
  const n=pool.indexOf(first),k=pool.length-n;
  let what=first.path21?'jejak|trails':first.draw21?(first.type==='cloth21'?'corak|patterns':'bentuk|shapes'):first.type==='code21'?'tiket|tickets':first.whole21?'perkataan|words':'kiraan|sums';
  return old+'<small class="detail21">'+n+' '+T('asas','basic')+' · '+k+' '+tx9(what)+'</small>'
 })
};
// In category trails every walkable square belongs to the target class.
// All four-neighbour routes are induced paths: no accidental shortcut is possible.
function groups21(m,core){
 const picture=p=>({image:pic9(p),label:[nm9(contentPics17.get(pic9(p)))]});
 const group=(name,values)=>({name,items:values.map(picture)});
 const fruit=()=>group('Buah|Fruit',[170,171,172,173,18,19,17,16,21,47,22,20,157,158]);
 const veg=()=>group('Sayur|Vegetables',[95,160,166,164,163,311,312,313,314]);
 const sea=()=>group('Haiwan laut|Sea animals',[1,2,3,72,73,74,75]);
 const birds=()=>group('Burung|Birds',[49,64,77,70,140,139,141,138]);
 const insects=()=>group('Serangga|Insects',[34,15,133,134,136,137,321]);
 const food=()=>group('Makanan|Food',[441,440,443,442,499,497,496,495,18,17,47]);
 const clothes=()=>group('Pakaian|clothes',[480,481,482,483,484,406]);
 const plants=()=>group('Tumbuhan|plants',[417,415,469,418,160,166]);
 const jobs=()=>group('Pekerjaan|Jobs',[52,53,54,55,56,57,58,59,106,174,175]);
 const animals=()=>group('Haiwan|Animals',[13,66,67,5,4,78,11,10,6,79,8,9,12]);
 switch(m.id){
  case 'feed':case 'buahKenal':return [fruit(),veg(),0];
  case 'sayurKenal':return [veg(),fruit(),0];
  case 'makanCari':case 'shop10':return [fruit(),veg()];
  case 'recipe14':return [food(),clothes(),0];
  case 'pack10':return [clothes(),food()];
  case 'box14':return [food(),clothes(),0];
  case 'science':return [animals(),plants()];
  case 'plant14':return [plants(),animals(),0];
  case 'animal14':return [sea(),birds(),insects()];
  case 'faunaCari':return [birds(),insects()];
  case 'kerjaCari':return [jobs(),animals(),0];
  case 'rideAsing':case 'makanAsing':case 'float':{
   const all=new Map();
   for(let q of core)if(['locate17','group17','coast17'].includes(q.type)){
    let name=voice21(q,q.right)[0];
    if(!all.has(name))all.set(name,{name,items:[]});
    all.get(name).items.push({image:q.cue,label:q.voice})
   }
   return [...all.values()]
  }
  case 'rideCari':return [group(lines17.land,[24,25,26,63,27,154,148,150,152,155,317]),group(lines17.air,[41,31,318]),group(lines17.sea,[28,29,30,153,315])];
  default:return null
 }
}
function relate21(m,q,set,i){
 if(!set)return q;
 const fixed=typeof set[set.length-1]==='number',idx=fixed?set[set.length-1]:i%set.length;
 const family=set[idx],pool=set.filter(x=>x?.items&&x!==family).flatMap(x=>x.items);
 let seed=hash16(q.cue),items=shuffled17(family.items,seed);
 return {...q,voice:[family.name],object21:{image:items[0].image,label:[family.name]},correct21:items,
  targets21:shuffled17(pool,seed),audio21:()=>[family.name]}
}
// Early readers start with shorter words. Ongoing checks remain keyed by the full spoken word.
const sessions21=book19;
book19=function(m){
 let d=sessions21(m);
 if(letters21.has(m.id)&&age()<7)d.bank16.sort((x,y)=>(x.whole21?.length||0)-(y.whole21?.length||0));
 return d
};
