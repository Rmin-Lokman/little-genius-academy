// Separate new anatomical concepts from real-world actions. Stable fact IDs
// survive language switching, age changes, app releases and completed sessions.
Object.assign(bundle23,audioBody44);
Object.assign(prompts16,{name44:'Lihat gambar dan pilih anggota badan.|Look at the picture and choose the body part.',hot44:'Sentuh anggota badan yang betul.|Touch the right body part.'});
const body44oldKeys=['head','hair','eye','ear','nose','mouth','neck','shoulder','arm','elbow','hand','tummy','knee','foot'];
const body44labels=new Map(body44names.map(r=>[r[1],r[3]]));
body44oldKeys.forEach((k,i)=>body44labels.set(k,nm9(BODY9[i])));
const body44boards={
 front:{head:[50,14],neck:[50,25],shoulder:[39,32],arm:[34,42],elbow:[34,43],hand:[25,53],chest:[50,34],tummy:[49,46],waist:[49,51],hip:[57,57],thigh:[42,67],knee:[43,77],foot:[43,92]},
 back:{back:[50,39],head:[50,14],hand:[25,53],foot:[43,92],waist:[49,51],knee:[43,77]},
 face:{hair:[49,13],forehead:[50,27],eyebrow:[36,33],eye:[39,46],eyelash:[63,44],ear:[18,53],nose:[50,53],nostril:[48,56],cheek:[67,56],mouth:[50,62],lips:[50,62],chin:[50,72],neck:[50,81]},
 palm:{palm:[50,65],fingers:[50,26],thumb:[19,60],wrist:[49,88]},
 dorsal:{nails:[58,13],knuckles:[55,53],thumb:[21,58],wrist:[51,89],fingers:[53,31]},
 mouth:{teeth:[50,36],gums:[50,21],tongue:[50,66],lips:[50,91]},
 foot:{calf:[35,20],ankle:[35,53],heel:[18,84],toes:[85,85]}
};
const body44views={
 head:'front',hair:'face',eye:'face',ear:'face',nose:'face',mouth:'face',neck:'front',shoulder:'front',arm:'front',elbow:'front',hand:'front',tummy:'front',knee:'front',foot:'front',
 forehead:'face',cheek:'face',chin:'face',eyebrow:'face',eyelash:'face',lips:'face',teeth:'mouth',tongue:'mouth',gums:'mouth',nostril:'face',palm:'palm',fingers:'palm',thumb:'palm',nails:'dorsal',wrist:'palm',knuckles:'dorsal',chest:'front',back:'back',waist:'front',hip:'front',thigh:'front',calf:'foot',ankle:'foot',heel:'foot',toes:'foot'
};
const body44art=(group,i)=>'<i class="body44art" aria-hidden="true" style="background-image:url(./body44-'+group+'.webp);background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
const body44label=k=>body44labels.get(k);
const body44ring=k=>'<span class="body44ring" data-body="'+k+'"></span>';
function body44points(key,seed){
 const view=body44views[key],positions=body44boards[view],correct=positions[key],keys=[key];
 // Exclude overlapping circles and synonymous whole/part distractors.
 const forbid=new Set(({
 mouth:['lips'],lips:['mouth'],head:['hair'],hair:['head'],nose:['nostril'],nostril:['nose'],eye:['eyelash'],eyelash:['eye'],
 hand:['palm','fingers','thumb','nails','knuckles'],fingers:['thumb','nails','knuckles'],thumb:['fingers'],foot:['toes','heel'],toes:['foot'],heel:['foot']
 })[key]||[]);
 const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 for(const k of shuffled17(Object.keys(positions),hash16(seed))){
  if(keys.includes(k)||forbid.has(k)||!keys.every(v=>distance(positions[v],positions[k])>=28&&Math.max(...positions[v].map((x,i)=>Math.abs(x-positions[k][i])))>=23))continue;
  keys.push(k);if(keys.length===3)break
 }
 return {view,keys,positions,target:key}
}
const body44prior=pool20,body44memo=new WeakMap();
pool20=function(m){
 const base=body44prior(m);
 if(!['badanKenal','badanSentuh'].includes(m.id))return base;
 let cache=body44memo.get(base);if(!cache){cache=new Map();body44memo.set(base,cache)}
 const ck=age()+'-'+state.lang+'-'+m.id;if(cache.has(ck))return cache.get(ck);
 let next=[],old=base;
 if(m.id==='badanKenal'){
  const eligible=body44names.filter(r=>r[0]<=age());
  next=eligible.map(([min,k,i,label,line])=>{
   const choices=[eligible.find(r=>r[1]===k),...shuffled17(eligible.filter(r=>r[1]!==k),hash16(k)).slice(0,3)];
   const opts=choices.map(r=>['<span class="body44choice">'+body44art('kenal',r[2])+'<b>'+esc(tx9(r[3]))+'</b></span>',[r[3]]]);
   const q=card24('name44','body44:name:'+k,'<span class="body44scene">'+body44art('kenal',i)+'</span>',[line],opts,Math.max(0,min-4));
   q.body44={min,k,i,kind:'name'};return q
  })
 }else{
  old=base.map(q=>{
   let k=q.motor27!==undefined?body44oldKeys[q.motor27]:q.type==='word'?body44oldKeys[BODY9.findIndex(x=>nm9(x)===q.voice[0])]:null;
   if(!k)return q;
   let hot=body44points(k,q.fact20);if(hot.keys.length<2)return q;
   return {...q,hot44:hot,opts:hot.keys.map(body44ring),right:body44ring(k),audio21:v=>[body44label(hot.keys.find(k=>body44ring(k)===v))],
    cue:q.art33?q.cue:'<span class="body44tip">'+esc(q.type==='word'?tx9(q.voice[0]):T('Sentuh gambar di bawah.','Touch the picture below.'))+'</span>'}
  });
  next=body44actions.filter(r=>r[0]<=age()).map(([min,k,i,line])=>{
   const hot=body44points(k,'action44:'+i);
   const q=card24('hot44','body44:action:'+k,'<span class="body44scene">'+body44art('aksi',i)+'</span>',[line],hot.keys.map(x=>[body44ring(x),[body44label(x)]]),Math.max(0,min-4));
   q.body44={min,k,i,kind:'action'};q.hot44=hot;return q
  })
 }
 const merged=old.concat(next);cache.set(ck,merged);return merged
};
const body44book=book19;
book19=function(m){
 const d=body44book(m);if(!['badanKenal','badanSentuh'].includes(m.id))return d;
 const rank=q=>q.body44?0:q.hot44||q.art33?1:2;
 d.bank16.sort((a,b)=>rank(a)-rank(b));return d
};
const body44prompt=prompt30;
prompt30=function(m,q){
 if(q.body44)return tx9(q.voice[0]);
 if(q.hot44&&q.type==='word')return T('Sentuh ','Touch ')+tx9(q.voice[0])+'.';
 return body44prompt(m,q)
};
const body44engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 body44engine(b,c,g);
 const q=g.current17;if(!q?.body44&&!q?.hot44)return;
 const choices=b.querySelector('.choices16'),cue=b.querySelector('.cue16');
 if(!choices||!cue)return;
 // Replaying the instruction is not a hint or a scored action.
 cue.onclick=e=>{e.stopPropagation();if(voiceOn9())say9(c.voice);else toast(T('Hidupkan suara dahulu.','Turn on sound first.'))};
 if(!q.hot44)return;
 const {view,positions,keys}=q.hot44;
 choices.closest('.stage16')?.classList.add('hot44stage');choices.classList.add('hot44board');choices.style.backgroundImage='url(./body44-'+view+'.webp)';
 choices.setAttribute('role','group');choices.setAttribute('aria-label',T('Sentuh anggota badan pada gambar','Touch a body part on the picture'));
 const buttons=[...choices.querySelectorAll('.answer16')];
 buttons.forEach((el,i)=>{
  const key=keys.find(k=>body44ring(k)===g.lastChoices17[i]),[x,y]=positions[key];
  el.classList.remove('clue27','word16');el.classList.add('hot44point');el.style.left=x+'%';el.style.top=y+'%';
  el.setAttribute('aria-label',tx9(body44label(key)));
  el.innerHTML='<span aria-hidden="true" class="hot44dot"></span>';
 });
};
