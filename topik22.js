// Every new item uses a domain-specific key. The only game allowed to serve a trail is the maze.
const essential22=new WeakMap(),media22=new Map(),wild22=new Map(),index22=new Map();
const allSpecies22=[...local22,...flock22];
function bytes22(part){
 if(!media22.has(part)){
  let src='./nature22/'+String(part).padStart(3,'0')+'.bin';
  let p=fetch(src).then(r=>{if(!r.ok)throw Error('pack');return r.arrayBuffer()}).catch(e=>{media22.delete(part);throw e});
  if(media22.size>=9)media22.delete(media22.keys().next().value);
  media22.set(part,p)
 }
 return media22.get(part)
}
const prevBunyi22=bunyi9,oldClip22=clip9;
for(let [key,ms,en,range,img] of allSpecies22){
 const known=ANIMALS9.find(x=>x.ms===key);
 let label=ms+'|'+(en||known?.en||ms);
 let pic=img===-1?pic9(known.p):img>=0?'<i class="pic9 toy22" style="background-position:'+img%3*50+'% '+Math.floor(img/3)*50+'%"></i>':'<i class="pic9 photo22" data-bird="'+key+'"></i>';
 let x={key,ms,en:en||known?.en,label,pic,range,img};
 wild22.set(key,x);index22.set(pic,x)
}
bunyi9=async function(k,tok){
 let info=wild22.get(k);
 if(!info)return prevBunyi22(k,tok);
 const [part,o,n]=info.range;
 try{let pack=await bytes22(part);return await playBuffer11(pack.slice(o,o+n),'audio/mpeg',n/8,{},tok,4600)}
 catch{if(tok===voiceTok9)toast(T('Rakaman belum tersedia.','Recording unavailable.'));return false}
};
clip9=function(l,t,b,opt,tok){
 let hit=l==="en"&&voiceMap22[t];if(!hit)return oldClip22(l,t,b,opt,tok);
 let [part,o,n]=hit;
 return bytes22(part).then(pack=>playBuffer11(pack.slice(o,o+n),'audio/mpeg',n/4,opt,tok)).catch(()=>false)
};
const photos22=new Map();
async function photo22(el){
 const k=el.dataset.bird;
 const [part,o,n,bytes]=wild22.get(k).range;
 try{
  if(!photos22.has(k)){
   const raw=await bytes22(part);if(!el.isConnected)return;
   if(!bytes||raw.byteLength<o+n+bytes)throw Error('photo');
   if(photos22.size>=42){const last=photos22.keys().next().value;URL.revokeObjectURL(photos22.get(last));photos22.delete(last)}
   if(!photos22.has(k))photos22.set(k,URL.createObjectURL(new Blob([raw.slice(o+n,o+n+bytes)],{type:'image/webp'})))
  }
  el.style.backgroundImage='url('+photos22.get(k)+')';el.classList.add('ready22')
 }catch{el.classList.add('failed22');el.textContent=tx9(wild22.get(k).label)}
}
const sayOld22=option17;
option17=function(q,s){
 const item=index22.get(s);
 if(item)return q.type==='sound'?['♪'+item.key]:[item.label];
 return sayOld22(q,s)
};
Object.assign(prompts16,{
 jawi22:'Cari huruf pertama perkataan Jawi ini.|Find the first letter.',
 flockName22:'Cari haiwan ini.|Find this animal.',
 matchBird22:'Cari gambar yang sama.|Find the matching picture.',
 ring22:'Pilih planet yang lebih dekat dengan bintang.|Which planet is closer to the star?',
 fast22:'Planet mana lebih cepat mengelilingi bintang?|Which planet goes around the star faster?',
 big22:'Planet mana lebih besar?|Which is larger?',
 land22:'Mendarat di planet yang lebih kecil.|Land on the smaller planet.',
 spot22:'Cari planet yang ditunjukkan.|Find the matching picture.',
 numeral22:'Dengar dan cari nombor.|Listen and choose.',
 value22:'Pilih nombor yang sama.|Find the same amount.',
 colour22:'Padankan warna ini.|Match by colour.',
 shadow22:'Cari bayang yang sama.|Find the same shape.',
 remember22:'Ingat gambar. Cari pasangannya.|Remember the picture and find its match.',
 cinema22:'Pilih gambar yang lengkap.|Find the whole picture.'
});
function animalSet22(m,core){
 let sound=m.id==='faunaBunyi',match=['same','faunaPadan','memory'].includes(m.id),cut=['faunaCantum','jig'].includes(m.id);
 const items=[...wild22.values()].filter(x=>sound||x.img!==-1&&x.key!=='lebah');
 let out=[];
 for(let i=0;i<items.length;i++){
  let x=items[i],t=sound?'sound':cut?'cinema22':match?(m.id==='memory'?'remember22':'matchBird22'):'flockName22';
  let opts=[x.pic];
  for(let j=1;j<=items.length&&opts.length<6;j++){
   let other=items[(i+j*(items.length%23?23:1))%items.length];if(!(x.key==='lalat'&&other.key==='lebah'||x.key==='lebah'&&other.key==='lalat')&&other!==x&&other.ms!==x.ms&&other.en!==x.en&&!opts.includes(other.pic))opts.push(other.pic)
  }
  if(opts.length<3)for(let z of ANIMALS9.slice(0,8))if(!opts.includes(pic9(z.p)))opts.push(pic9(z.p));
  let beginner=age()<6||x.img===-2;
  let cue=sound?'♫':cut?'<span class="cut22">'+x.pic+'</span>':match?x.pic:'<span class="name22">'+(beginner?x.pic:'')+'<b>'+esc(tx9(x.label))+'</b></span>';
  let id='species:'+x.key;
  let q=one21(t,id,cue,[sound?'♪'+x.key:x.label],x.pic,opts,{species22:x.key,level22:x.img===-1||x.img>=0?0:x.ms.startsWith('Burung ·')?2:1});
  out.push(q)
 }
 return out
}
function jawiSet22(){
 let out=[],abc=[...new Set(jawi22.map(x=>x[1][0]))];
 for(let [w,j] of jawi22){
  const right=j[0],cue='<span class="jawi22"><b dir="rtl" lang="ms-Arab">'+j+'</b><small>'+w+'</small></span>';
  out.push(one21('jawi22','jawi:'+w,cue,[w+'|'],right,abc,{audio21:v=>[letterNames22[v]+'|'],jawi22:j,level22:w.length<=4?0:1}))
 }
 return out
}
const letterNames22={'ا':'alif','ب':'ba','ت':'ta','ث':'sa','ج':'jim','چ':'ca','ح':'ha pedas','خ':'kha','د':'dal','ذ':'zal','ر':'ra','ز':'zai','س':'sin','ش':'syin','ص':'sad','ض':'dad','ط':'to','ظ':'zo','ع':'ain','غ':'ghain','ڠ':'nga','ف':'fa','ڤ':'pa','ق':'qaf','ک':'kaf','ك':'kaf','ݢ':'ga','ڬ':'ga','گ':'ga','ل':'lam','م':'mim','ن':'nun','و':'wau','ۏ':'va','ه':'ha simpul','ء':'hamzah','ي':'ya','ڽ':'nya'};
const digits22=n=>{
 if(n<=100)return [num9(n)];
 const r=n%100,k=Math.floor(n/100);
 let a=[num9(k).split('|')[0]+' ratus|'+num9(k).split('|')[1]+' hundred'+(r?' and':'')];
 if(k===1)a[0]='seratus|one hundred'+(r?' and':'');
 return r?[...a,num9(r)]:a
};
speakNum21=digits22;
function address22(m){
 let out=[];
 const labels=m.id==='numPair12';
 for(let n=101;n<=700;n++){
  const right=String(n),all=[n,n+3,n-1,n+10,n-10].map(String);
  let cue='♫';
  if(labels){
   let [a,b,c]=[...right].map(Number);
   cue='<span class="digits22">'+[a,b,c].map((v,i)=>'<b>'+v+'<small>× '+[100,10,1][i]+'</small></b>').join('')+'</span>'
  }
  out.push(one21(labels?'value22':'numeral22','quantity:'+n,cue,labels?[]:digits22(n),right,all,{audio21:v=>digits22(+v),level22:Math.floor(n/200)}))
 }
 return out
}
function towers22(){
 const out=[],max=age()<=6?20:age()===7?30:45;
 function visit(a,lo,total){
  if(a.length>=2){
   let width=20*a.length,blocks='';
   a.forEach((n,i)=>{
    let x=i*20,color=['#f69821','#12af98','#478cf0','#ea6997','#986be6','#eaa125'][i];
    for(let j=0;j<n;j++)blocks+='<g transform="translate('+x+' '+(12*(a[a.length-1]-j-1))+')"><path d="M1 4L5 1H19L15 4Z" fill="#fff"/><path d="M15 4L19 1V12L15 16Z" fill="'+color+'"/><path d="M15 4L19 1V12L15 16Z" fill="#172a5160"/><rect x="1" y="4" width="14" height="11" rx="2" fill="'+color+'" stroke="#fff" stroke-width=".65"/></g>'
   });
   let cue='<svg class="towers22" viewBox="0 0 '+width+' '+(a[a.length-1]*12+5)+'">'+blocks+'</svg>';
   let opts=[total,total-1,total+1,total-2].filter(x=>x>0&&x<=max).map(String);
   out.push(one21('tower17','stack:'+a.join('.'),cue,[],String(total),opts,{stack22:a,level22:Math.floor(total/8)}))
  }
  if(a.length>=6||out.length>=760)return;
  for(let i=lo;i<=9&&i+total<=max;i++)visit([...a,i],i,total+i)
 }
 visit([],1,0);return out
}
function logic22(m){
 const odd=m.id==='odd',out=[];
 const imgs=[405,436,437,438,439,460,461,462,463,464,470,472,459,455,456,17,21,170,16,449,431,434,429,489,440,466,428,469,407,485,454,497,490,412,442,174,70,145];
 for(let i=0;i<imgs.length;i++)for(let j=0;j<imgs.length;j++){
  if(i===j||i<15&&j<15)continue;
  let a=imgs[i],b=imgs[j],list=odd?[a,b,a]:[a,b,a,b,a];
  if(odd)list=shuffled17(list,hash16(a+'/'+b));
  let cue='<span class="logic22">'+list.map(p=>pic9(p)).join('')+(odd?'':' ?')+'</span>';
  let opts=[pic9(a),pic9(b)]; if(!odd)opts.push(pic9(imgs.find(x=>x!==a&&x!==b)));
  out.push(one21(odd?'odd':'pattern',(odd?'outlier:':'sequence:')+a+'.'+b,cue,list.map(p=>nm9(contentPics17.get(pic9(p)))),pic9(b),opts,{logic22:list}))
 }
 return out
}
const skyGames22=ids21('planetSaiz planetSusun planetKuiz old:orbit land14 planetKenal');
function skySet22(m){
 let near=m.id==='planetSusun',speed=['old:orbit','planetKuiz'].includes(m.id),small=m.id==='land14',name=m.id==='planetKenal';
 const bank=near||speed?orbitPairs22:sizePairs22.slice(small?550:0,small?1100:550);
 const type=near?'ring22':speed?'fast22':small?'land22':name?'spot22':'big22';
 return bank.map((pair,i)=>{
  const k=near?3:speed?2:1,measure=pair.map(x=>x[k]),hi=Math.max(...measure),lo=Math.min(...measure);
  let choices=pair.map(([label,r,day,dist],j)=>{
   const value=measure[j],num=String(+value.toPrecision(3)),unit=near?'AU':speed?T('hari','days'):'R⊕';
   let model;
   if(near||speed){
    let rad=near?Math.round(12+31*value/hi):39;
    model='<svg class="orbit22" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="'+rad+'" fill="none" stroke="#c6defd" stroke-width="2"/><circle cx="50" cy="50" r="8" fill="#ffbf2e" stroke="#fff3a6" stroke-width="3"/><g style="transform-origin:50px 50px;--orbit:'+Math.max(.9,Math.min(8,1.25*value/lo)).toFixed(2)+'s" class="'+(speed?'spin22':'')+'"><circle cx="50" cy="'+(50-rad)+'" r="6" fill="'+(j?'#77ebda':'#ff9c84')+'"/></g></svg>'
   }else model='<i class="sphere22" style="--diameter:'+Math.round(92*value/hi)+'%;--rock:'+(j?'#1893b1':'#c0613b')+'"></i>';
   return '<span class="world22"><i>'+model+'</i><b>'+esc(label)+'</b><small>'+num+' '+unit+'</small></span>'
  });
  const z=name?((i>>1)%2):measure.indexOf(near||speed||small?lo:hi);
  const fact='exo:'+pair.map(x=>x[0]).sort().join('/');
  let cue='<span class="space22">'+(name?esc(pair[z][0]):near?T('Dekat dengan bintang','Near the star'):speed?T('Orbit lebih singkat','Shorter orbit'):small?T('Lebih kecil','Smaller'):T('Lebih besar','Larger'))+'<small>'+esc(pair.map(x=>x[0]).join(' · '))+'</small></span>';
  return one21(type,fact,cue,[],choices[z],choices,{pair22:pair,reverse22:i%2,kind22:k,sky22:z,audio21:v=>[(choices.indexOf(v)^(i%2))?'kanan|right':'kiri|left']})
 })
}
const shapeGames22=ids21('bentukCari bayang blocks14');
const garment22=ids21('wau selipar sock14');
const wildlife22=ids21('faunaKenal faunaCari faunaPadan faunaBunyi faunaCantum animal14 same memory jig');
const numGames22=ids21('numKenal numCari numPair12 numTulis');
function add22(m,core){
 let id=m.id,a=age();
 if(id==='trip14'&&a>=8)return travel22();
 if(id==='recipe14'&&a>=9)return cook22();
 if(id==='pack10'&&a>=8)return bags22();
 if(tintGames22.has(id))return tones22(m);
 if(id==='solid')return models22();
 if(id==='float'&&a>=9)return float22();
 if(['shop10','plant14','weather10'].includes(id)&&a>=7)return compare22(m);
 if(['numKira','box14'].includes(id))return trays22(m);
 if(wildlife22.has(id))return animalSet22(m,core);
 if(skyGames22.has(id))return skySet22(m);
 if(letters21.has(id))return alphabet21(m,core);
 if(maths21.has(id)||id==='share10'&&a>=9)return arithmetic21(id==='share10'?{id:'division'}:m,core);
 if(id==='old:jawi')return jawiSet22();
 if(id==='odd'||id==='pattern')return logic22(m);
 if(id==='blocks')return towers22();
 if(id==='maze'||shapeGames22.has(id)||garment22.has(id))return reserve21(m,core);
 if(id==='duitKenal'&&a>=7)return purse21();
 if(numGames22.has(id)&&a>=8)return address22(m);
 return []
}
pool20=function(m){
 let core=core21(m);if(essential22.has(core))return essential22.get(core);
 let keep=core.filter(q=>!(m.id==='balance'&&q.type==='price'));
 let facts=new Set(keep.map(x=>x.fact20));
 for(let q of add22(m,keep)){
  if(!q||facts.has(q.fact20))continue;
  if(q.path21&&m.id!=='maze')throw Error('Off-topic path');
  facts.add(q.fact20);keep.push(q)
 }
 essential22.set(core,keep);return keep
};
// Preserve completed words and facts when moving to a new app release.
book19=function(m){
 let d=priorBook21(m);
 if(d.bank16.some(q=>q.extra21))d.bank16.sort((x,y)=>priority(x)-priority(y));
 function priority(q){
  if(!q.extra21)return 0;
  if(q.whole21&&age()<7)return q.whole21.length;
  return 1+(q.level22||0)
 }
 return d
};
hubPage=menu21;
const normalPlay22=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 let q=g.bank16[g.at16-g.base17];
 normalPlay22(b,c,g);
 if(!q)return;
 for(let el of b.querySelectorAll('[data-bird]'))photo22(el);
 if(q.type==='sound'){
  const clue=b.querySelector('.cue16 strong');
  if(clue&&voiceOn9())clue.insertAdjacentHTML('beforeend','<small class="hold22">'+T('Tekan lama gambar untuk dengar.','Hold a picture to listen.')+'</small>');
  for(let el of b.querySelectorAll('.answer16')){
   let k=el.hear17?.[0]?.slice(1);if(wild22.has(k)){let ani=wild22.get(k);el.setAttribute('aria-label',tx9(ani.label));el.hear17=['♪'+k,ani.label]}
   if(!el.hear17?.[0]?.startsWith('♪')){
    let src=contentPics17.get(el.innerHTML);if(src&&localSpecies11.has(src.ms))prepareAudio17(el,['♪'+src.ms,nm9(src)])
   }
  }
 }
 if(q.type==='remember22'){
  const target=b.querySelector('.cue16 strong');
  let t;const cover=()=>{clearTimeout(t);target.classList.remove('hide22');t=setTimeout(()=>{if(c.alive())target.classList.add('hide22')},age()<=5?4000:2500)};
  cover();b.querySelector('.cue16').onclick=()=>{cover();say9(c.voice)}
 }
};
const startOld22=start9;
start9=function(id){if(id==='faunaBunyi')return begin17(id);return startOld22(id)};
const label22=clue17;
clue17=function(q){
 if(q.type==='numeral22'&&!voiceOn9())return q.right;
 if(q.type==='sound'&&!voiceOn9()){
  let item=wild22.get(q.species22);
  if(item)return esc(tx9(item.label))
 }
 return label22(q)
};

const choicesBase22=choices17;
choices17=function(q,g){return q.pair22?(q.reverse22?[q.opts[1],q.opts[0]]:q.opts):choicesBase22(q,g)};
Object.assign(prompts16,{
 tint22:'Pilih warna yang sama.|Match the colour.',
 tank22:'Blok ini lebih ringan atau lebih berat daripada air yang sama isi padu? Terapung atau tenggelam?|Will the block float or sink? Compare its mass with the same volume of water.',
 tray22:'Kira semuanya.|Count them all.',
 market22:'Berapakah jumlah harga?|How much altogether?',
 weather22:'Hari mana lebih panas?|Which day is hotter?',
 rain22:'Hari mana lebih banyak hujan?|Which day has more rain?',
 growing22:'Pokok mana lebih tinggi?|Which plant is taller?',
 solid22:'Padankan binaan ini.|Match the model.'
});
const tintGames22=ids21('warnaCari warnaPadan balang tanglung crayon12 pop14 swap14');
function tones22(m){
 const outline={
  balang:'M19 24H81L78 79Q78 90 66 90H34Q22 90 22 79Z',
  tanglung:'M35 10H65Q100 46 65 82H35Q0 46 35 10Z',
  crayon12:'M34 30L50 5L66 30V90H34Z',
  pop14:'M50 79C1 65 8 5 50 5S99 65 50 79L57 87H43Z',
  swap14:'M12 48Q26 46 29 23T68 18Q72 32 86 40T80 74Q66 67 53 84T24 80Q8 76 12 48Z'
 }[m.id]||'M10 24Q10 10 24 10H76Q90 10 90 24V76Q90 90 76 90H24Q10 90 10 76Z';
 let draw=c=>svg21((m.id==='tanglung'?'<path d="M50 76V98M33 9H67M33 83H67" stroke="#9c5632" stroke-width="5"/>':m.id==='pop14'?'<path d="M50 87Q43 91 50 100" fill="none" stroke="#346087" stroke-width="2"/>':'')+'<path d="'+outline+'" fill="'+c+'" stroke="#214059" stroke-width="2.6"/><path d="M36 27Q40 20 51 20" stroke="white" stroke-opacity=".6" stroke-width="5" stroke-linecap="round" fill="none"/>'+(m.id==='crayon12'?'<path d="M35 33H65M35 78H65" stroke="#244673" stroke-width="4"/>':''));
 const out=[];
 for(let h=0;h<360;h+=10)for(let sat of [54,68,82,96])for(let light of [36,48,60,72]){
  const tint=(d=0)=>'hsl('+((h+d)%360)+','+sat+'%,'+light+'%)',key=tint();
  out.push(one21('tint22','tint:'+key,key,[],key,[key,tint(120),tint(240)],{draw21:draw,audio21:()=>[prompts16.tint22]}))
 }
 return out
}
function float22(){
 let out=[];
 for(let volume=20;volume<=80;volume+=5)for(let mass=5;mass<=99;mass++){
  if(Math.abs(mass-volume)<5||mass>2*volume||mass*3<volume)continue;
  let choices=['<span>⬇<br>'+T('Tenggelam','Sink')+'</span>','<span>⬆<br>'+T('Terapung','Float')+'</span>'];
  let cue='<span class="compare22"><span><b class="brick22"></b>'+T('Blok','Block')+'<strong>'+mass+' g</strong></span><span><b class="water22"></b>'+T('Air','Water')+'<strong>'+volume+' g</strong></span></span><small>'+T('Isi padu sama','Same volume')+' · '+volume+' mL</small>';
  out.push(one21('tank22','float:'+mass+'/'+volume,cue,[...digits22(mass),'gram|grams',...digits22(volume),'gram|grams'],choices[+(mass<volume)],choices,{audio21:v=>[v===choices[0]?'Tenggelam|Sink':'Terapung|Float']}))
 }
 return out
}
function trays22(m){
 // Base-ten packs. A different total, never the same set moved around.
 const out=[],max=age()<5?10:age()===5?15:age()===6?20:age()===7?100:600;
 const food=m.id==='box14';
 for(let n=11;n<=max;n++){
  let boxes=Math.floor(n/100),packs=Math.floor(n%100/10),ones=n%10;
  const pack=(k,t,color)=>k?'<i style="--ink:'+color+'"><b>'+k+' × '+t+'</b><span>'+Array(k).fill('<u>'+t+'</u>').join('')+'</span></i>':'';
  let cue='<span class="packs22">'+pack(boxes,100,'#923487')+pack(packs,10,'#085e86')+(ones?'<i><span>'+pic9(food?17:405).repeat(ones)+'</span></i>':'')+'</span>';
  if(n<=20)cue='<span class="trays22">'+Array.from({length:Math.ceil(n/5)},(_,i)=>'<i>'+pic9(food?17:405).repeat(Math.min(5,n-i*5))+'</i>').join('')+'</span>';
  let opts=[n,n+1,n-1,n+10].map(String);
  out.push(one21('tray22','quantity:'+n,cue,[],String(n),opts,{level22:Math.floor(n/10),audio21:v=>digits22(+v)}))
 }
 return out
}
function compare22(m){
 let market=m.id==='shop10',garden=m.id==='plant14',out=[];
 if(market){
  for(let a=1;a<=36;a++)for(let b=a+1;b<=36;b++){
   let cue='<span class="compare22"><span>'+pic9(170)+'RM'+a+'</span><span>'+pic9(171)+'RM'+b+'</span></span>';
   out.push(one21('market22','shop:'+a+'+'+b,cue,[num9(a),'ringgit|ringgit',num9(b),'ringgit|ringgit'],'RM'+(a+b),[a+b,a+b+1,a+b-1,a+b+2].map(x=>'RM'+x),{audio21:v=>[num9(+v.slice(2)),'ringgit|ringgit']}))
  }return out
 }
 for(let rain of garden?[false]:[false,true]){
  let unit=garden?'cm':rain?'mm':'°C',start=garden?5:rain?0:18,end=garden?45:rain?36:37;
  for(let a=start;a<end;a++)for(let b=a+2;b<=end;b++){
   let draw=x=>'<span class="measure22">'+svg21(garden?'<path d="M20 79H80L72 98H28Z" fill="#c56d3b"/><path d="M50 80V'+(81-1.45*x)+'" stroke="#18934d" stroke-width="5"/><g transform="translate(50 '+(81-1.45*x)+')"><path d="M0 0Q-31 7 -32 -13Q-5 -15 0 0Q14 -18 32 -12Q30 3 0 0" fill="#0bad5e"/></g>':rain?'<path d="M24 6V94H76V6" stroke="#114980" stroke-width="4" fill="#e6f6ff"/><rect x="26" y="'+(92-x*2.25)+'" width="48" height="'+(x*2.25)+'" fill="#259eeb"/>':'<rect x="41" y="6" width="18" height="73" rx="9" fill="#fff" stroke="#164065" stroke-width="3"/><circle cx="50" cy="80" r="15" fill="#e54d27"/><path d="M50 80V'+(74-3*(x-18))+'" stroke="#e54d27" stroke-width="10" stroke-linecap="round"/>')+x+' '+unit+'</span>';
   let opts=[draw(a),draw(b)],k=unit+':'+a+'.'+b;
   out.push(one21(garden?'growing22':rain?'rain22':'weather22',k,a+' '+unit+' · '+b+' '+unit,[num9(a),num9(b)],opts[1],opts,{audio21:v=>[num9(v===opts[1]?b:a)]}))
  }
 }
 return out
}
function models22(){
 // Three visible stacks, shown side by side. Include the connecting base, never change the camera.
 const keys=[];
 for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=a+1;c<=11;c++)if(a!==b||b!==c)keys.push([a,b,c].join('.'));
 function draw(k){
  let [a,b,c]=k.split('.').map(Number),body='';
  [a,b,c].forEach((height,i)=>{
   for(let n=0;n<height;n++){
    let x=8+27*i,y=92-n*7;
    body+='<g transform="translate('+x+' '+y+')"><path fill="#008390" stroke="white" stroke-width=".6" d="M0 0h21v-7H0Z"/><path fill="#075083" d="M21 0l5 -4v-7l-5 4Z"/><path fill="#4cdeda" d="M0 -7l5 -4h21l-5 4Z"/></g>'
   }
  });
  return svg21(body)
 }
 return keys.map((key,i)=>{
  const dist=v=>Math.max(...v.split('.').map((x,j)=>Math.abs(+x-key.split('.')[j])));
  let opts=[key];for(let j=1;opts.length<3&&j<keys.length;j++){
   let v=keys[(i+j*137)%keys.length];if(dist(v)>=4&&opts.every(u=>v.split('.').some((x,k)=>Math.abs(x-u.split('.')[k])>=4)))opts.push(v)
  }
  return one21('solid22','model:'+key,key,[],key,opts,{draw21:draw,audio21:()=>[prompts16.solid22]})
 })
}
const meterOld22=showCount17;
showCount17=function(g,q,t){return q.type==='tint22'?show21(g,q,t):meterOld22(g,q,t)};
// A child can listen before attempting the quiz. This album never awards points.
const album22=()=>{
 const entries=[...Object.keys(BUNYI9).map(key=>{let x=ANIMALS9.find(a=>a.ms===key);return x&&{key,pic:pic9(x.p),label:nm9(x)}}).filter(Boolean),...wild22.values()];
 let index=0,origin=0;
 const sheet=document.createElement('dialog');sheet.className='album22 k9';document.body.appendChild(sheet);
 function show(){
  let x=entries[index],name=tx9(x.label);
  sheet.innerHTML='<div class="top22"><button data-exit aria-label="'+T('Tutup','Close')+'">×</button><b>'+(index+1)+' / '+entries.length+'</b><button data-random aria-label="'+T('Pilih secara rawak','Shuffle')+'">⤨</button></div><button class="listen22" data-play>'+x.pic+'<strong>'+esc(name)+'</strong><em>▶ '+T('Dengar bunyi','Play sound')+'</em></button><div class="step22"><button data-back aria-label="'+T('Sebelum','Previous')+'">‹</button><button data-quiz>'+T('Jom teka','Play quiz')+'</button><button data-next aria-label="'+T('Seterusnya','Next')+'">›</button></div>';
  for(let el of sheet.querySelectorAll('[data-bird]'))photo22(el);
  sheet.querySelector('[data-exit]').onclick=()=>sheet.close();
  sheet.querySelector('[data-play]').onclick=listen;
  sheet.querySelector('[data-random]').onclick=()=>go(1+Math.floor(Math.random()*(entries.length-1)));
  sheet.querySelector('[data-back]').onclick=()=>go(-1);
  sheet.querySelector('[data-next]').onclick=()=>go(1);
  sheet.querySelector('[data-quiz]').onclick=()=>{sheet.close();begin17('faunaBunyi')}
 }
 function listen(){
  if(!voiceOn9()){toast(T('Hidupkan suara untuk mendengar.','Turn on sound to listen.'));return}
  let x=entries[index];say9([x.label,'♪'+x.key])
 }
 function go(step){index=(index+step+entries.length)%entries.length;show();listen()}
 sheet.onclose=()=>{if(screen==='hub')hush9();sheet.remove()};
 sheet.onpointerdown=e=>{origin=e.clientX};
 sheet.onpointerup=e=>{let dx=e.clientX-origin;if(Math.abs(dx)>65){e.preventDefault();go(dx>0?-1:1)}};
 sheet.showModal();show();listen()
};
hubPage=function(){
 let html=menu21();
 if(v9.old||selecting17||menu16!==catalog16.find(m=>m.id==='faunaBunyi').cat)return html;
 return html.replace('<div class="grid9">','<button class="albumOpen22" onclick="album22()">'+pic9(ANIMALS9[0].p)+'<span>'+T('Album bunyi haiwan','Animal sounds')+'</span> ▶</button><div class="grid9">')
};
Object.assign(prompts16,{
 trip22:'Tiket mana yang betul? Kira masa tiba.|Which ticket shows the correct arrival time?',
 pack22:'Beg dan buku mesti cukup satu kilogram. Pilih buku terakhir.|Choose the last book to make exactly one kilogram.',
 recipe22:'Pilih sukatan susu untuk semua hidangan.|Choose enough milk for all the servings.'
});
const timeLabel22=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
function clockAudio22(n){
 const h=Math.floor(n/60),minutes=n%60;
 return ['pukul|at',num9(h),...(minutes?[num9(minutes),'minit|minutes']:[])];
}
function travel22(){
 let out=[];
 for(let start=360;start<=660;start+=5)for(let length=10;length<=55;length+=5){
  const end=start+length;if(end>=720)continue;
  let cue='<span class="ticket22">'+pic9(27)+'<span>'+timeLabel22(start)+'<br>+ '+length+' '+T('minit','min')+'</span></span>';
  const opts=[end,end-5,end+5,end-10];
  out.push(one21('trip22','departure:'+start+'+'+length,cue,[...clockAudio22(start),'tambah|plus',num9(length),'minit|minutes'],timeLabel22(end),opts.map(timeLabel22),{audio21:v=>clockAudio22(opts.find(n=>timeLabel22(n)===v)),level22:Math.floor(start/60)!==Math.floor(end/60)?1:0}))
 }
 return out
}
function bags22(){
 const out=[];
 for(let mass=100;mass<=460;mass+=10)for(let weight=mass+10;weight<=900-mass;weight+=10){
  let cue='<span class="ticket22">'+pic9(407)+'<span>'+mass+' g<br>+ '+weight+' g<br><small>→ 1 kg</small></span></span>';
  const limit=1000-mass-weight,options=[limit,limit+50,limit-50],opts=options.map(n=>'<span class="book22">'+pic9(425)+'<b>'+n+' g</b></span>');
  out.push(one21('pack22','bag:'+mass+'+'+weight,cue,[...digits22(mass),'gram|grams','tambah|plus',...digits22(weight),'gram|grams'],opts[0],opts,{audio21:v=>[...digits22(options[opts.indexOf(v)]),'gram|grams']}))
 }
 return out
}
function cook22(){
 let out=[];
 for(let count=2;count<=10;count++)for(let ml=15;ml<=80;ml++){
  const total=ml*count,arr=[total,total+ml,total-ml,total+5];
  let cue='<span class="ticket22">'+pic9(403)+'<span>'+ml+' mL<br>× '+count+'</span></span>';
  out.push(one21('recipe22','milk:'+ml+'x'+count,cue,[num9(ml),'mililiter|millilitres','darab|times',num9(count)],total+' mL',arr.map(n=>n+' mL'),{audio21:v=>[...digits22(parseInt(v)),'mililiter|millilitres'],level22:count}))
 }
 return out
}
// Retry only missing assets. A full device should never show a false ready status.
const statusBefore22=panel11;
let saving22=false,remaining22='',space22=false;
panel11=function(){
 let text=statusBefore22();
 const status=remaining22||(space22?T('Storan tidak mencukupi. Kosongkan ruang peranti dan cuba lagi. Jangan padam data laman ini.','Not enough storage. Free device space and retry. Do not clear this site’s data.'):'');
 return status?text.replace(msg11(),status):text
};
retry11=async function(){
 if(saving22)return;
 saving22=true;space22=false;check11='loading';offlineProblem45='';show11();
 try{
  const sw=navigator.serviceWorker;
  if(!sw)throw Error('offline unsupported');
  registration8=await sw.getRegistration();
  if(!registration8?.active)registration8=await sw.register('./sw.js',{updateViaCache:'none'});
  else if(navigator.onLine)await registration8.update().catch(()=>{});
  offlineProblem45='update';
  await waitForPack31(registration8);
  offlineProblem45='files';
  const worker=sw.controller;
  if(!worker)throw Error('offline worker not controlling');
  const priority61=new Set(COMPACT_PRIORITY61),order61=xs=>xs.sort((a,b)=>Number(priority61.has(b))-Number(priority61.has(a)));
  let gaps=order61(await unavailable21());
  missingCount45=gaps.length;
  if(gaps.length){
   remaining22=T('Menyemak salinan fail offline…','Checking offline file copies…');show11();
   // Worker compacts only byte-identical shipped assets; never children's data.
   // A separate request allows extra time for a large existing offline store.
   await probeWorker45(worker,{repairOffline48:[],compact:true,replaceCompact61:true},120000);
   gaps=order61(await unavailable21());
   let fullBatches=0,recovered58=false;
   for(let i=0;i<gaps.length;i+=3){
    if(worker!==sw.controller)throw Error('Version changed');
    remaining22=T('Menyimpan fail ','Saving files ')+Math.min(i+3,gaps.length)+' / '+gaps.length;show11();
    const result=await probeWorker45(worker,{repairOffline48:gaps.slice(i,i+3),replaceCompact61:true},50000);
    if(result?.release!==OFFLINE_CACHE)throw Error('Repair is not available for this release');
    const statuses=(result.results||[]).map(row=>row[1]);
    if(statuses.length!==Math.min(3,gaps.length-i))throw Error('Repair response incomplete');
    if(statuses.includes('full'))space22=true;
    fullBatches=statuses.every(s=>s==='full'||s==='storage')?fullBatches+1:0;
    // Continue despite individual network or invalid-file errors. Stop when
    // repeated storage failures indicate that further writes will not fit.
    
    if(fullBatches>=2){
     // The complete replacement check can deadlock at a hard quota. Reclaim
     // only shipped EN assets retired from this release, with network proof.
     if(recovered58||!statuses.includes('full')||!navigator.onLine)break;
     recovered58=true;
     remaining22=T('Mengosongkan salinan suara lama…','Reclaiming old voice downloads…');show11();
     const rescued=await probeWorker45(worker,{rescueLegacy58:OFFLINE_CACHE},120000);
     if(rescued?.release!==OFFLINE_CACHE||!rescued.freed)break;
     gaps=order61(await unavailable21());missingCount45=gaps.length;
     i=-3;fullBatches=0;
    }
   }
  }
  missingCount45=(await unavailable21()).length;
  offlineReady=!missingCount45;
  if(offlineReady)space22=false;
  if(!offlineReady)throw Error('Offline media incomplete');
  remaining22='';yatiGagal9=0;await checkSound11()
 }catch(e){console.warn('Offline retry',e.message);offlineReady=false;check11='failed'}
 finally{saving22=false;remaining22='';show11()}
};
