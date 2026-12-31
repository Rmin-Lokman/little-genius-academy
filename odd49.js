// Classification by a genuinely different property or practical function.
// One semantic classifier per question, not reskinned pairs or option-order IDs.
Object.assign(bundle23,audioOdd49);
prompts16.odd49='Pilih benda yang berbeza dan masukkan ke dalam dulang.|Choose the different one and put it in the tray.';
const odd49before=pool20,odd49memo=new WeakMap();
const odd49art=(i,k)=>'<i class="odd49art" aria-hidden="true" style="background-image:url(./odd49-'+k+'.webp);background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
const odd49choice=(i,k,label)=>'<span class="odd49choice">'+odd49art(i,k)+'<b>'+esc(tx9(label))+'</b></span>';
pool20=function(m){
 const base=odd49before(m);if(m.id!=='odd')return base;
 let memo=odd49memo.get(base);if(!memo){memo=new Map();odd49memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const added=odd49rows.filter(r=>r[0]<=age()).map(([min,i,tag,prompt,a,b,c,why])=>{
  const q=card24('odd49','classify49:'+tag,'<span class="odd49instruction">'+esc(tx9(prompts16.odd49))+'</span>',[prompt],[a,b,c].map((l,j)=>[odd49choice(i,'abc'[j],l),[l]]),min-4);
  q.odd49={i,tag,min,why};return q
 });
 const result=base.concat(added);memo.set(key,result);return result
};
const odd49book=book19;
book19=function(m){
 const result=odd49book(m);
 if(m.id==='odd')result.bank16.sort((a,b)=>Number(!!b.odd49)-Number(!!a.odd49));
 return result
};
const odd49prompt=prompt30;
prompt30=function(m,q){return q.odd49?tx9(q.voice[0]):odd49prompt(m,q)};
const odd49texts=texts9;
texts9=()=>[...odd49texts(),...odd49rows.flatMap(r=>r.slice(3)),prompts16.odd49,'Berbeza|Different','Jumpa sudah!|You found it!'];
const odd49engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.odd49)return odd49engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 // All three objects must be visible: two share the named property, one does not.
 const opts=mix9(q.opts);g.lastChoices17=opts;
 const correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 odd49stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="choices16 odd49choices">'+opts.map((s,i)=>'<div class="odd49tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="odd49hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div><button type="button" class="odd49tray" data-t="tray" aria-label="'+T('Dulang benda berbeza','Tray for the different object')+'"><span class="odd49slot" aria-hidden="true">↓</span><b>'+T('Berbeza','Different')+'</b></button></div>';
 const root=b.querySelector('.odd49stage'),tray=root.querySelector('.odd49tray'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.odd49hear')];
 buttons.forEach((el,i)=>{
  const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));
  speakers[i].onclick=async()=>{
   if(locked||!c.alive()||busy9||game!==g)return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   speakers[i].classList.add('speaking42');wait9();await say9(label);speakers[i].classList.remove('speaking42')
  }
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');tray.classList.add('odd49found');
  tray.querySelector('.odd49slot').innerHTML=odd49art(q.odd49.i,'a')+'<span aria-hidden="true">✓</span>';
  tray.querySelector('b').textContent=tx9('Jumpa sudah!|You found it!');
  tray.setAttribute('aria-label',tx9(q.odd49.why));
  saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.odd49.why]);return true
 }
 dnd9(root,{tap:check,drop:check});
 c.ask(q.voice[0],[...q.voice,prompts16.odd49]);c.demo=()=>[buttons[correct],tray]
};
