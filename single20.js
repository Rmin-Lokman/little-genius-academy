// Semantic identity belongs to the concept being asked, never the arrangement or artwork.
const normalize20=x=>String(x).toLowerCase().trim().replace(/\s+/g,' ');
const digits20=s=>s.replace(/<[^>]*>/g,' ').match(/\d+/g)?.map(Number)||[];
const pair20=(x,y)=>[Math.min(x,y),Math.max(x,y)].join('.');
const wordGames20=new Set(['eja','post14','sukuKenal','sukuSambung','sukuPadan']);
const numTypes20={'add':'+','sub':'-','product17':'*',share:'/',bus17:'-',price:'+',change:'-',save17:'-',before:'?'};
function fact20(m,q){
 if(q.fact20)return q.fact20;
 if(q.duo)throw Error('No composite cards');
 const t=q.type,said=q.voice.map(x=>x.split('|')[0]||x.split('|')[1]),v=said.join('/'),num=digits20(q.cue),id=m.id;
 if(wordGames20.has(id))return 'word:'+normalize20(said[0]);
 if(['shade','colour17','sort','solid17'].includes(t))return 'target:'+said[0];
 if(['time','clock17'].includes(t))return 'clock:'+(t==='time'?q.right:q.cue);
 if(t==='rm17')return 'value:'+(q.right.startsWith('<')?q.cue:q.right);
 if(t==='tower17')return 'tower:'+q.right;
 if(t==='count'||t==='listen'&&m.cat==='num')return 'quantity:'+q.right;
 if(id==='numPair12'&&t==='match')return 'quantity:'+num[0];
 if(t==='large')return 'larger:'+said.sort().join('/');
 if(id==='faunaBunyi')return 'sound:'+v.replace(/^♪/,'');
 if(t==='route17')return 'route:'+said.sort().join('/')+'/'+option17(q,q.right)[0];
 if(t==='odd'||t==='pattern')return t+':'+v;
 if(t==='first17')return 'initial:'+normalize20(said[0]);
 if(t==='letter'||t==='missing17')return t+':'+q.right;
 if(t==='share'&&!num.length)return '/:'+((q.cue.match(/class="pic9/g)||[]).length)+'.2';
 if(t in numTypes20&&num.length>=2){
  let op=numTypes20[t];return op+':'+(['+','*'].includes(op)?pair20(...num):num.join('.'))
 }
 if(t.startsWith('q18n')){
  let k=+t.slice(4),a=q.key.split('/')[2].match(/\d+/g).map(Number),[x,i,y,j]=a;
  if([0,1].includes(k))return 'compare:'+k+'.'+pair20(x,i);
  if([2,3,18,19,20,21,30].includes(k))return 'category:'+k+'.'+x;
  if(k===5)return 'selectCount:'+q.right;
  if(k===4||k===22)return 'amount:'+k+'.'+pair20(i,j);
  if([6,13,23,28].includes(k))return ({6:'less',13:'+',23:'+',28:'diff'})[k]+':'+pair20(i,j);
  if(k===11||k===12)return '*:'+pair20(+q.right/i,i);
  if(k===16)return (a.length===2?'+:'+pair20(x,i):'bus:'+a.join('.'));
  if(k===35)return 'save:'+a.join('.');
  return 'n'+k+':'+a.join('.')
 }
 if(t==='word'||t==='match'||t==='listen')return 'name:'+normalize20(v||q.cue);
 return t+':'+normalize20(v||q.cue)
}
const oldSig20=signature17;
signature17=function(m,q){return q.fact20?'single20.'+q.fact20:oldSig20(m,q)};
const abc20=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
const pictureWords20={ms:new Map(),en:new Map()};
for(const l of ['ms','en']){
 for(const x of spellList15(l,4))pictureWords20[l].set(x.w,x.p)
}
const wordBank20=new Map();
function languageBank20(m){
 const l=state.lang,id=m.id,cache=id+l;
 if(wordBank20.has(cache))return wordBank20.get(cache);
 const syll=m.cat==='suku',words=syll?dict20.syl:dict20[l];
 const parts=words.map(x=>x.split('-'));
 const list=parts.map((a,i)=>{
  const w=a.join(''),W=w.toUpperCase(),p0=pictureWords20[syll?'ms':l].get(w);
  let voice=[syll||l==='ms'?w+'|':'|'+w];
  const pic=p0==null?friend17(avatar17(),'speaker20'):pic9(p0);
  let type='spell',right=W[0],opts=abc20,text='_'+W.slice(1);
  if(syll){
   let first=id==='sukuKenal'||id==='sukuPadan'&&i%2===0;
   type=first?'syllableStart17':'syllableEnd17';
   const at=first?0:a.length-1;
   right=a[at];
   const allowed=[...new Set(parts.map(z=>first?z[0]:z[z.length-1]))];
   opts=[right,...allowed.filter(x=>x!==right&&x.length<=4).slice(0,12)];
   text=a.map((x,j)=>j===at?'__':x).join(' · ')
  }
  const cue='<span class="spell16">'+pic+text+'</span>';
  return {fact20:'word:'+w,word20:w,pic20:p0,voice,type,opts,right,cue,scene:4,key:w}
 });
 wordBank20.set(cache,list);return list
}
function numbers20(m){
 const a=age(),id=m.id,out=[];
 if(!['lazim+','lazim-','tolak','tambah','tambahBaris','calc','balance','duitBayar','save14','change12','cashier12','jam','bus14'].includes(id))return out;
 const cash=m.cat==='duit'||id==='balance',cap=a<6?10:a===6?20:a===7?50:100;
 const N=n=>num9(n),fmt=n=>cash?'RM'+n:String(n),v=n=>cash?[N(n),'ringgit|ringgit']:[N(n)];
 const add=(type,cue,voice,answer,fact20,form=fmt,hi=cap)=>{
  let opts=[0,-1,1,-2,2,-3,3].map(x=>answer+x).filter(n=>n>=0&&n<=hi).map(form);
  out.push({type,cue,voice,right:form(answer),opts,fact20,key:fact20})
 };
 if(id==='jam'){
  if(a<10)return [];
  for(let h=1;h<=12;h++)for(let k=0;k<60;k++){
   let clock=clock9(h+k/60).replace('d="M50 50V20"','d="M50 50V20" transform="rotate('+k*6+' 50 50)"');
   let form=n=>h+':'+String(n).padStart(2,'0');
   add('time',clock,[],k,'clock:'+form(k),form,59)
  }
  return out
 }
 if(id==='bus14'){
  let nmax=a<6?8:a===6?12:a===7?20:36;
  for(let n=2;n<=nmax;n++)for(let off=1;off<=n;off++)for(let on=1;on<=Math.min(8,nmax-n+off);on++){
   if(off===on)continue;
   let cue='<span class="spell16">'+pic9(63)+n+' − '+off+' + '+on+'</span>';
   add('q18n16',cue,[prompts16.q18n17,N(n),prompts16.q18n15,N(off),prompts16.q18n14,N(on)],n-off+on,'bus:'+n+'.'+off+'.'+on);
   if(out.length===900)return out
  }
  return out
 }
 if(id==='change12'){
  for(let tender of [5,10,20,50,100].filter(x=>x<=cap))for(let x=1;x<tender;x++)for(let y=x;x+y<tender;y++){
   let cue='<span class="sum20">'+tx9(prompts16.q18n8)+' RM'+tender+'<br>RM'+x+' + RM'+y+'</span>';
   add('q18n7',cue,[prompts16.q18n8,...v(tender),...v(x),'dan|and',...v(y)],tender-x-y,'n7:'+tender+'.'+x+'.'+y);
   if(out.length===850)return out
  }
  return out
 }
 let sub=['lazim-','tolak','save14'].includes(id);
 for(let i=1;i<=cap;i++)for(let j=1;j<=i;j++){
  let minus=id==='calc'?(i+j)%2===0:sub;
  if(!minus&&i+j>cap)continue;
  let op=minus?'−':'+',x=fmt(i),y=fmt(j);
  let cue=id.startsWith('lazim')?'<span class="column20">'+x+'<br>'+op+' '+y+'</span>':x+' '+op+' '+y;
  let type=cash?(minus?'save17':'price'):(minus?'sub':'add');
  if(id==='tambah'||id==='tolak'||id==='cashier12')cue='<span class="spell16">'+pic9(FRUIT9[(i+j)%FRUIT9.length].p)+cue+'</span>';
  add(type,cue,[...v(i),minus?'tolak|minus':'tambah|plus',...v(j)],minus?i-j:i+j,minus?'-:'+i+'.'+j:'+:'+pair20(i,j));
  if(out.length>=950)return out
 }
 return out
}
const cache20=new WeakMap();
function pool20(m){
 const b=baseDeck19(m);if(cache20.has(b))return cache20.get(b);
 let seen=new Map(),keys=new Set();
 let all=wordGames20.has(m.id)?languageBank20(m):b.concat(numbers20(m));
 for(let q of all){
  let f=fact20(m,q);
  if(seen.has(f))continue;
  let k=JSON.stringify([q.type,q.cue,q.voice]);
  if(keys.has(k))continue;
  keys.add(k);seen.set(f,{...q,fact20:f})
 }
 let out=[...seen.values()];cache20.set(b,out);return out
}
const prefix20=id=>'facts20.'+active+'.'+state.lang+'.'+id;
function reads20(id){
 let key=prefix20(id),past=cache17.get(key)||[];
 if(!quality15)try{
  let raw=localStorage.getItem(key);if(raw)past=[...new Set([...past,...readMarks19(raw)])]
 }catch{}
 cache17.set(key,past);return past
}
function keep20(id,history){
 let key=prefix20(id);cache17.set(key,history);
 if(!quality15)try{localStorage.setItem(key,history.map(packId19).join(''))}catch{toast(T('Storan penuh. Kemajuan sesi ini sahaja.','Storage full. Progress for this session only.'))}
}
const factCode20=f=>code17('single20.'+f);
function migrate20(m){
 const old=history19(m.id);
 if(!old.length)return;
 let key='migrate.'+prefix20(m.id)+'.'+age();
 if(get17(key,0)>=old.length)return;
 const used=new Set(old),h=new Set(reads20(m.id));
 const take=q=>{if(q)h.add(factCode20(fact20(m,q)))};
 let lib=library19(m);
 for(let q of [...lib.original,...lib.more])if(used.has(identity17(m,q))){
  if(q.duo)q.duo.forEach(z=>take(z.source));else take(q)
 }
 keep20(m.id,[...h]);store17(key,old.length)
}
book19=function(m){
 const list=pool20(m),used=new Set(reads20(m.id));
 const available=shuffled17(list,hash16([m.id,state.lang,active].join('-'))).filter(q=>!used.has(identity17(m,q)));
 if(wordGames20.has(m.id))available.sort((x,y)=>x.word20.length-y.word20.length);
 let pos=list.length-available.length;
 return {bank16:available,at16:pos,base17:pos,total17:list.length,single17:true}
};
initDeck17=m=>book19(m);
saveCard17=function(g,q){
 let h=reads20(g.id),key=identity17(g.meta16,q);
 if(!h.includes(key))keep20(g.id,h.concat(key))
};
begin17=function(id){
 const m=catalog16.find(x=>x.id===id);
 if(!m||age()<m.min||limitHit())return hub();
 import19(m);migrate20(m);
 if(!book19(m).bank16.length){toast(tx9(lines17.done));say9(lines17.done);return}
 open19(id,true)
};
const tabs20=barTabs17;
barTabs17=function(){return tabs20().replace('100 sesi','5 soalan').replace('100 rounds','5 questions')};
const catalogPage20=hubPage;
hubPage=function(){
 let h=catalogPage20();if(!menu16||menu16===true||v9.old||selecting17||limitHit())return h;
 let list=catalog16.filter(m=>m.cat===menu16&&m.min<=age()),i=0;
 return h.replace(/<small class="score16">[^<]*<\/small>/g,old=>{
  let m=list[i++];if(!m)return old;
  migrate20(m);let d=book19(m);
  return '<small class="score16">'+(d.bank16.length?d.at16+' / '+d.total17:'✓ '+T('Selesai','Done'))+'</small>'
 })
};
// One word, one score. Children can replay the whole word and move individual letters.
function spell20(b,c,g,q){
 const letters=Array.from(q.word20.toUpperCase()),help=age()<7||!voiceOn9();
 let at=0,locked=false;
 let pack=mix9(letters);
 if(pack.join('')===letters.join(''))pack.push(pack.shift());
 const picture=q.pic20==null?friend17(avatar17(),'speaker20'):pic9(q.pic20);
 b.dataset.kind='spell20';g.current17=q;
 b.innerHTML='<div class="stage16">'+(g.single17?'<div class="meter16">'+showCount17(g,q,{})+'</div>':'')+
 '<button class="sayWord20" aria-label="'+T('Dengar perkataan','Hear the word')+'">'+picture+'<i class="play18">'+vIcon9()+'</i></button>'+
 '<div class="letters20" style="--length:'+letters.length+'">'+letters.map((x,i)=>'<span data-t="'+i+'">'+(help?x:'')+'</span>').join('')+'</div>'+
 '<div class="choices16 keys20">'+pack.map((x,i)=>'<button class="answer16" data-v="'+i+'">'+x+'</button>').join('')+'</div></div>';
 const cells=[...b.querySelectorAll('[data-t]')],buttons=[...b.querySelectorAll('[data-v]')];
 cells[0].classList.add('next20');
 for(let el of buttons)prepareAudio17(el,[nm9(LETTERS9[el.textContent.charCodeAt(0)-65])]);
 b.querySelector('.sayWord20').onclick=()=>say9(q.voice);
 const target=()=>buttons.find(el=>!el.disabled&&el.textContent===letters[at]);
 c.demo=()=>locked?null:[target(),cells[at]];
 function check(el){
  if(busy9||locked||!c.alive()||el.disabled||g!==game)return true;
  if(el.textContent!==letters[at]){c.bad([],el);return true}
  el.disabled=true;el.classList.add('placed20');
  const cell=cells[at++];cell.className='in20';cell.textContent=el.textContent;
  if(at===letters.length){
   locked=true;saveCard17({single17:true,id:'eja',meta16:catalog16.find(x=>x.id==='eja')},q);
   if(g.single17)g.at16++;
   c.good(q.voice)
  }else{cells[at].classList.add('next20');ding9(true);say9(el.hear17);wait9()}
  return true
 }
 dnd9(b,{tap:check,drop:check,can:(el,cell)=>cell===cells[at]});
 c.ask(U9.spell,[U9.spell,...q.voice])
}
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 if(g.id==='eja')return spell20(b,c,g,q);
 launch19(b,c,g);
 if(q.word20&&!voiceOn9()){
  let box=b.querySelector('.spell16');
  if(box){let clue=document.createElement('small');clue.className='hint20';clue.textContent=q.word20;box.append(clue)}
 }
};
const oldStart20=start9;
start9=function(id){
 if(id==='eja'||id==='post14')return begin17(id);
 return oldStart20(id)
};
