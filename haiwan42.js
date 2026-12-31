// A short, local introduction to real calls. Do not count existing bird cards as
// new questions: their original identity and solved history remain unchanged.
Object.assign(bundle23,audioCare42);
prompts16.care42='Pilih cara terbaik menjaga haiwan.|Choose the best way to care for the animal.';
const bird42=new Map(bird42rows.map(([id,min,family])=>[id,{min,family}]));
const birdGames42=new Set(['faunaKenal','faunaCari','faunaPadan','faunaBunyi']);
const ageBefore42=basic36;
basic36=function(m,q,a){
 if(a<8&&birdGames42.has(m.id)){
  const id=q.species22||(q.logic26?.kind==='field29'?q.fact20.slice(6):'');
  if(bird42.has(id))return a>=bird42.get(id).min;
 }
 return ageBefore42(m,q,a)
};
const hearing42=new Map();
const prePool42=pool20,cache42=new WeakMap();
const birdLike42=k=>wild22.get(k)?.img===-2||['gagak','itik','ayam betina','ayam jantan','penguin','burung'].includes(k);
const compatible42=(a,b)=>{
 if(a===b)return false;
 if((a==='burung'&&birdLike42(b))||(b==='burung'&&birdLike42(a)))return false;
 if(bird42.has(a)&&bird42.has(b)&&bird42.get(a).family===bird42.get(b).family)return false;
 if(age()<8&&[['lalat','lebah'],['kambing','biri-biri'],['singa','harimau'],['ayam jantan','ayam betina']].some(pair=>pair.includes(a)&&pair.includes(b)))return false;
 return true
};
const art42=i=>'<i class="space39art care42art" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
pool20=function(m){
 const base=prePool42(m);
 if(!birdGames42.has(m.id)&&m.id!=='animal14')return base;
 let memo=cache42.get(base);if(!memo){memo=new Map();cache42.set(base,memo)}
 const key=age()+'-'+state.lang+'-'+m.id;
 if(memo.has(key))return memo.get(key);
 let cards=base;
 if(m.id==='faunaBunyi'){
  const actual=base.filter(q=>q.type==='sound'&&q.voice[0]?.startsWith('♪'));
  for(const q of actual){
   const k=q.voice[0].slice(1),x=wild22.get(k),a=contentPics17.get(q.right);
   const label=x?.label||(a?nm9(a):option17(q,q.right)[0]);
   if(!label||label.startsWith('♪'))throw Error('Sound label '+k);
   hearing42.set(q.right,{k,label});
  }
  const allowed=actual.filter(q=>age()>=8||basic36(m,q,age()));
  cards=base.map(q=>{
   const target=hearing42.get(q.right);if(q.type!=='sound'||!target)return q;
   const eligible=allowed.filter(z=>compatible42(target.k,hearing42.get(z.right).k));
   const local=eligible.filter(z=>q.opts.includes(z.right));
   // Deterministic rotation; each option has a genuine available recording.
   const shift=hash16(q.fact20)%Math.max(1,eligible.length);
   const extras=eligible.slice(shift).concat(eligible.slice(0,shift));
   const choices=[...new Set([q.right,...local.map(z=>z.right),...extras.map(z=>z.right)])].slice(0,6);
   return choices.length>=2?{...q,opts:choices}:q
  })
 }else if(birdGames42.has(m.id)&&age()<8){
  const familiar=[...wild22.values()].filter(x=>x.img!==-2||bird42.has(x.key)&&bird42.get(x.key).min<=age());
  cards=base.map(q=>{
   if(q.logic26?.kind==='field29'){
    const id=q.fact20.slice(6),record=bird42.get(id);
    if(!record||record.min>age())return q;
    const i=birds29.findIndex(x=>x.key===id),hide=m.id==='faunaCari';
    const other=birds29.map((x,j)=>[x,j]).filter(([x])=>bird42.has(x.key)&&bird42.get(x.key).min<=age()&&compatible42(id,x.key)).map(x=>x[1]);
    const shift=hash16(q.fact20)%other.length,ordered=other.slice(shift).concat(other.slice(0,shift));
    const all=[i,ordered[0],ordered[1]];
    if(hide&&age()<5)all.pop();
    const mix=(v,k)=>shuffled17(v,hash16(m.id+id+k));
    const a=mix(hide?all.slice():all.slice(0,2),'a'),b=hide?a.filter(j=>j!==i):mix([i,all[2]],'b');
    const row=xs=>row26(xs.map(j=>birds29[j]));
    const cue='<span class="pair26 nest29">'+row(a)+'<span class="arrow26">'+(hide?'↓':'• • •')+'</span>'+row(b)+'</span>';
    const options=all.map(j=>['<span class="choice26">'+birds29[j].pic+'</span>',[birds29[j].label]]);
    const updated=card24(q.type,q.fact20,cue,q.voice,options,q.level22);
    updated.logic26={kind:'field29',task:hide?'remove':'common',a,b,answer:i,all};
    return updated
   }
   if(!q.species22)return q;
   const items=familiar.filter(x=>compatible42(q.species22,x.key)&&x.pic!==q.right);
   const shift=hash16(q.fact20)%Math.max(1,items.length);
   const opts=[...new Set([q.right,...items.slice(shift).concat(items.slice(0,shift)).map(x=>x.pic)])].slice(0,6);
   return opts.length>=2?{...q,opts}:q
  })
 }
 if(m.id==='animal14'){
  const added=care42rows.filter(r=>r[0]<=age()).map(([min,tag,art,line,...opts])=>{
   const q=card24('care42','care42:'+tag,'<span class="space39scene">'+art42(art)+'</span>',[line],
    opts.map(label=>['<span class="space39choice care42choice"><b>'+esc(tx9(label))+'</b></span>',[label]]),Math.max(0,min-3));
   q.care42={min,tag,art};return q
  });cards=base.concat(added)
 }
 memo.set(key,cards);return cards
};
const promptBefore42=prompt30;
prompt30=function(m,q){return q.care42?tx9(q.voice[0]):promptBefore42(m,q)};
const questBefore42=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 questBefore42(b,c,g);
 const q=g.current17,sound=g.id==='faunaBunyi'&&q?.type==='sound';
 if(!q?.care42&&!sound)return;
 const choices=b.querySelector('.choices16');if(!choices)return;
 const buttons=[...choices.querySelectorAll('.answer16')];
 const group=document.createElement('div');group.className='listen40 audio42';
 group.setAttribute('role','group');group.setAttribute('aria-label',T('Dengar pilihan jawapan','Listen to the answer choices'));
 group.style.setProperty('--choices42',buttons.length);
 if(sound){
  b.dataset.kind='sound';
  const cue=b.querySelector('.cue16 strong');
  if(cue){
   cue.querySelector('.hold22')?.remove();
   cue.insertAdjacentHTML('beforeend','<small class="hold22">'+T('Dengar bunyi misteri','Listen to the mystery sound')+'</small>');
  }
 }
 buttons.forEach((el,i)=>{
  const item=sound?hearing42.get(g.lastChoices17[i]):null;
  const words=item?['♪'+item.k]:option17(q,g.lastChoices17[i]);
  el.insertAdjacentHTML('afterbegin','<span class="number40">'+(i+1)+'</span>');
  if(item){
   el.setAttribute('aria-label',tx9(item.label));
   el.insertAdjacentHTML('beforeend','<span class="name42">'+esc(tx9(item.label))+'</span>');
  }
  const btn=document.createElement('button');btn.type='button';btn.className='hear40 hear42';
  btn.setAttribute('aria-label',T('Dengar pilihan ','Listen to choice ')+(i+1)+(item?' · '+tx9(item.label):''));
  btn.innerHTML=vIcon9()+'<b>'+(i+1)+'</b>';
  btn.onclick=async()=>{
   if(game!==g||!c.alive())return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   group.querySelectorAll('button').forEach(x=>x.classList.remove('speaking42'));
   btn.classList.add('speaking42');wait9();
   await say9(words);btn.classList.remove('speaking42')
  };
  group.append(btn)
 });
 choices.before(group)
};
