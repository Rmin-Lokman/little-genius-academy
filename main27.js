// Keep a fact stable across languages, hints and difficulty levels.
Object.assign(prompts16,words27);
Object.assign(bundle23,voice27,talk27,sound27);
const previous27=pool20,cache27=new Map(),formIds27=['bentukKenal','bentukCari','bentukPadan','blocks14','bayang','jig','faunaCantum'];
const clean27=s=>s.split('|')[0].toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const itemView27=(x,label=false)=>'<span class="part23 token27">'+x.pic+(label?'<b>'+esc(tx9(x.label))+'</b>':'')+'</span>';
const choose27=(xs,answer,order,labels=false)=>[answer,...order].map(i=>[itemView27(xs[i],labels),[xs[i].label]]);
const flag27={23:'SG',24:'JP',25:'CA',26:'TR',27:'TH',28:'CN',29:'VN',30:'TN',31:'MA',32:'DE',57:'MY',59:'TH',60:'US',61:'FI',62:'FR',63:'UA',64:'SO',65:'EU',66:'NL',67:'RU',68:'KR',69:'RO',70:'IN',71:'UN',72:'UZ',73:'KZ',108:'MY',109:'MY',111:'BN',112:'VN',113:'BR',114:'SE',115:'UA',116:'CO',117:'BE',118:'CN',119:'ES',120:'EU',183:'IN',184:'PK',185:'IT',186:'MA',187:'SA',188:'BR',189:'HU',190:'MM',218:'IE',219:'AM',220:'NE',221:'CI',222:'BT',345:'DE',347:'BE',348:'BS',349:'EE',350:'KE',351:'EG',428:'CH',429:'JP',430:'SG',434:'FR',435:'ID',436:'NG',437:'EE',438:'AR',439:'KR',440:'AU',441:'PK',473:'NZ',474:'IT',475:'PL',476:'CH',477:'ID',479:'FR',480:'DZ',481:'DK',482:'PH',483:'PT',496:'AM',498:'PH',499:'TD',500:'AU',501:'NZ',503:'SE',504:'MD',505:'BR',507:'IS',508:'EE',522:'RO',525:'MM',526:'LT',527:'GH',528:'BO',529:'GN',530:'CM',531:'BF',533:'GA',534:'JM',535:'BG',536:'NG',539:'SD',540:'ZM',541:'AE',543:'GA',544:'GH',545:'BD',546:'IE',547:'CI',548:'TR',549:'MM',550:'DK',551:'MX',552:'PE',553:'LA',554:'TN',555:'BH',556:'SO',557:'MV',559:'CL',560:'SG',562:'PK'};
const flagIcon27=id=>flag27[id]?[...flag27[id]].map(c=>String.fromCodePoint(127397+c.charCodeAt(0))).join(''):'';
const familiar27={1:'🍉',2:'🍓',3:'🍅',8:'🍒',14:'🌺',18:'🛑',21:'🚒',33:'🧧',34:'🏮',36:'💎',46:'🌤️',47:'🌊',54:'👖',84:'🍌',85:'🍋',87:'🍍',89:'🌽',91:'🌻',97:'🧈',102:'🐥',103:'🐤',126:'🙂',133:'🌱',135:'🌿',138:'🥝',139:'🥑',143:'🥒',144:'🥦',149:'🫛',152:'🥬',155:'🌿',191:'🍊',192:'🥕',193:'🎃',204:'🐅',205:'🦊',211:'🏀',223:'🍆',242:'🦩',246:'🌸',251:'🍨',255:'🥥',269:'🍫',292:'🦒',293:'🐻',315:'🛞',321:'🐼',322:'🐅',323:'🦓',338:'',354:'🥛',356:'',363:'🧄',371:'🍚',392:'☁️',393:'❄️',404:'🐻‍❄️',407:'🦢',416:'🦷',419:'🧻',443:'🐘',444:'🦏',445:'🐨',447:'🐬',455:'🌧️',456:'🌕',471:'🟥'};
function colours27(m){
 const items=sources26('colour',m.id),young=age()<=5;
 const result=previous27(m).filter(q=>!q.logic26);
 const advanced=t=>/bendera|litmus|sulfat|kalium|sulfur|natrium|klorofil|planet|olimpik/i.test(t);
 // Retain familiar, valid illustrated subjects at older levels; age changes must not discard earlier learning.
 const subjects=(age()<7?real27.filter(r=>!advanced(r[1])):real27).concat(little27);
 for(const [k,t,id,icon] of subjects){
  let flag=flagIcon27(id),pic=icon||flag||familiar27[id]||'',line=tx9(t);
  const hard=/bendera|litmus|sulfat|kalium|sulfur|natrium|klorofil|planet|olimpik/i.test(t);
  const lvl=hard?5:pic?0:Math.min(4,1+Math.floor(line.length/12));
  const sample=age()<=6||(!flag&&!/campuran|lampu isyarat|jalur gemilang|kitar semula/i.test(t));
  const chip='<i class="swatch27" style="--ink:'+COLOURS9[k].c+'"></i>';
  const cue='<span class="scene27">'+(pic?'<span class="illustration27">'+pic+'</span>':'')+(sample?chip:'')+'</span><span class="say23">'+esc(line)+'</span>';
  const near=[[4,6,7],[5,10],[4,9],[1],[0,2,7,6],[1,6],[0,4,5],[0,4,8],[7,10],[2,10],[8,9]][k];
  const alt=shuffled17(range24(11).filter(i=>i!==k&&!near.includes(i)),hash16(t+m.id)).slice(0,3);
  let q=card24(sample?'sample27':'hue27','colour-life:'+clean27(t),cue,[t],choose27(items,k,alt,age()>=6),lvl);
  q.real27=[k,id];result.push(q)
 }
 return result
}
function actions27(m){
 const labels=m.id==='badanLabel',items=sources26('body',m.id);
 let out=core21(m).filter(q=>q.type==='word');
 let cases=sensesSet23(m);
 for(const [k,line] of moves27){
  const close=[[0,1,6,7],[0,1,2,3,4,5],[3,6,7],[4,5],[6,7,8,9,10],[8,9,10],[11,12,13],[2,10],[12,13]];
  const skip=new Set(close.filter(g=>g.includes(k)).flat());
  const opts=shuffled17(range24(items.length).filter(i=>i!==k&&!skip.has(i)),hash16(line)).slice(0,4);
  let q=card24('touch27','motor:'+clean27(line),'<span class="say23">'+esc(tx9(line))+'</span>',[line],choose27(items,k,opts,labels),Math.floor(tx9(line).length/17));
  q.motor27=k;out.push(q)
 }
 for(let q of cases){q.level22+=age()<5?2:0;out.push(q)}
 return out
}
function puzzle27(m){
 const slot=formIds27.indexOf(m.id),young=age()<=4;
 const target=shapes27.filter((_,i)=>i%7===slot);
 const hole=['blocks14','jig','faunaCantum'].includes(m.id),shadow=m.id==='bayang';
 const intro=core21(m).filter(q=>q.type==='sort'||q.type==='half17');
 const pieces=target.map((s,i)=>{
  const path=cavity26(s),type=hole?'piece27':shadow?'edge27':'contour23';
  const svg=(code,c)=>svg9('<path d="'+cavity26(code)+'" fill="'+c+'"/>');
  const art=hole?'<rect x="1" y="1" width="98" height="98" rx="9" fill="#0e7e96"/>':'';
  let clue=svg9(art+'<path d="'+path+'" fill="'+(hole?'#fff':shadow?'#203351':young?'#047896':'#e09c39')+'"/>');
  let photo=m.id==='faunaCantum'?pic9(ANIMALS9[i%ANIMALS9.length].p):m.id==='jig'?bags24[i%bags24.length].pic:'';
  const cue='<span class="board27">'+photo+clue+'</span>';
  let options=[s,target[(i+(young?277:1))%target.length],target[(i+59)%target.length]];
  let q=card24(type,'geometry:'+s,cue,[],options.map(code=>['<span class="piece27">'+svg(code,shadow?'#203351':'#047896')+'</span>',[prompts16[type]]]),s.length);
  q.geom27=options;return q
 });
 return intro.concat(pieces)
}
function patterns27(m){
 const odd=m.id==='odd',items=ANIMALS9.slice(0,30);
 return (odd?odd27:cycles27).map((code,i)=>{
  let list=[...code].map(Number),n=Math.max(...list)+1;
  const at=odd?list.findIndex(v=>list.filter(x=>x===v).length===1):age()<6?list.length-1:hash16(code)%list.length;
  const source=shuffled17(items,i+77).slice(0,n);
  const tile=k=>pic9(source[k].p);
  let row=(mask)=>'<span class="line27" style="--cols:'+Math.min(odd?Math.ceil(list.length/2):7,list.length)+'">'+list.map((k,j)=>'<i class="'+(!odd&&at===j&&age()<6?'guide27':'')+'">'+(mask&&at===j?'?':tile(k))+'</i>').join('')+'</span>';
  const cue='<span class="plan27">'+row(false)+(odd?'':row(true))+'</span>';
  let order=[list[at],...range24(n).filter(v=>v!==list[at])];
  let q=card24(odd?'single27':'trail27','structure:'+code,cue,[],order.map(k=>[tile(k),[nm9(source[k])]]),code.length*2+n);
  q.rule27={code,at,order};return q
 })
}
const trim27=new WeakMap();
const meaningBefore27=meaning25;
meaning25=function(m,q){return q.rule27?q.fact20:meaningBefore27(m,q)};
pool20=function(m){
 if(m.id==='maze'||m.id==='science'){
   const raw=previous27(m);
   if(trim27.has(raw))return trim27.get(raw);
   const used=new Set(),out=raw.filter(q=>{
     let k;
     if(q.type==='route17')k=q.cue.includes('➜')?'right':'left';
     else if(q.type==='q18n1')k=q.right;
     else return true;
     if(used.has(k))return false;
     used.add(k);return true
   });
   if(m.id==='science'&&!out.some(q=>q.type==='sense23'))out.push(...sensesSet23({id:'sense'}));
   trim27.set(raw,out);return out
 }
 const id=m.id,kind=modes26[id]?.split(' ')[0];
 if(!['colour','body','job'].includes(kind)&&!formIds27.includes(id)&&!['pattern','odd'].includes(id))return previous27(m);
 const key=[id,age(),state.lang].join('|');
 if(cache27.has(key))return cache27.get(key);
 let rows;
 if(kind==='colour')rows=colours27(m);
 else if(kind==='body')rows=actions27(m);
 else if(kind==='job')rows=core21(m).filter(q=>q.type==='match').concat(occupations23(m).map(q=>({...q,type:'help27',level22:Math.floor(tx9(q.voice[0]).length/9)})));
 else if(formIds27.includes(id))rows=puzzle27(m);
 else rows=patterns27(m);
 if(cache27.size>=6)cache27.delete(cache27.keys().next().value);
 cache27.set(key,rows);return rows
};
// Defer content already seen in a sister activity until other material is exhausted.
const bookBefore27=book19;
const families27=[Object.keys(modes26).filter(k=>modes26[k].startsWith('colour')),['kerjaCari','kerjaKenal','kerjaTeka','kerjaSiapa','shift14'],['badanKenal','badanLabel','bodyPair12','badanSentuh','sense14','sense','science'],['abcTulis','abcKebun','abcKenal'],['abcJambatan','abcCari'],['eja','post14','abcTren'],['sukuKenal','sukuSambung','sukuPadan'],['planetKuiz','old:orbit']];
book19=function(m){
 const d=bookBefore27(m);
 const family=families27.find(a=>a.includes(m.id));
 if(!family||!d.bank16.length)return d;
 const used=new Set(family.filter(k=>k!==m.id).flatMap(k=>reads20(k)));
 if(!used.size)return d;
 const fresh=[],later=[];
 for(const q of d.bank16)(used.has(identity17(m,q))?later:fresh).push(q);
 d.bank16=fresh.concat(later);return d
};
// A younger player can ask for a visual hint by touching the clue.
const oldDraw27=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 oldDraw27(b,c,g);
 const q=g.current17;
 if(!q||!(q.real27||q.job23!==undefined||q.motor27!==undefined||q.sense23!==undefined||q.geom27||q.rule27))return;
 const cue=b.querySelector('.cue16');
 if(!cue)return;
 const guide=()=>{
  if(!c.alive()||g.current17!==q||busy9)return;
  const answer=c.demo()?.[0];if(!answer)return;
  answer.classList.remove('clue27');void answer.offsetWidth;answer.classList.add('clue27');
  if(voiceOn9())say9([prompts16[q.type],...q.voice,...option17(q,q.right)])
 };
 cue.onclick=e=>{e.stopPropagation();guide()};
 if(age()<=3&&(q.job23!==undefined||q.motor27!==undefined||q.sense23!==undefined))c.demo()?.[0]?.classList.add('clue27')
};
// WebKit can fail to allocate the speech session after a long run of image and sound decoding.
// Release rebuildable collections, retaining profile history and all offline files.
const launchVoice27=yatiKerja9;
function release27(){
 for(const index of [cache27,store26,bankCache17,bank23,media22,banks25])index.clear()
}
yatiKerja9=async function(cacheOnly=false){
 for(let pass=0;pass<3;pass++){
  try{return await launchVoice27(cacheOnly)}
  catch(error){
   if(pass===2||!/memory|bounds|allocate|wasm|OrtCreateSession|^Error: \d+$/i.test(String(error)))throw error;
   release27();
   await new Promise(done=>setTimeout(done,pass?1400:450))
  }
 }
};
