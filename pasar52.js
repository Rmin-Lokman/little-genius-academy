// Original produce inspection activities: one meaningful observable property per question.
Object.assign(bundle23,audioProduce52);
prompts16.produce52='Pilih satu dan masukkan ke dalam bakul.|Choose one and put it into the basket.';
const produce52before=pool20,produce52memo=new WeakMap();
const produce52art=(kind,i,k)=>'<i class="produce52art" aria-hidden="true" style="background-image:url(./'+kind+'52-'+k+'.webp);background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
const produce52choice=(kind,i,k,label)=>'<span class="produce52choice">'+produce52art(kind,i,k)+'<b>'+esc(tx9(label))+'</b></span>';
const produce52games={buahKenal:'buah',sayurKenal:'sayur'};
pool20=function(m){
 const base=produce52before(m),kind=produce52games[m.id];if(!kind)return base;
 let memo=produce52memo.get(base);if(!memo){memo=new Map();produce52memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const add=produce52rows.filter(r=>r[0]===kind&&r[1]<=age()).map(([kind,min,i,tag,prompt,a,b,why])=>{
  const q=card24('produce52','produce52:'+kind+':'+tag,'<span class="produce52instruction">'+esc(tx9(prompts16.produce52))+'</span>',[prompt],[a,b].map((label,j)=>[produce52choice(kind,i,'ab'[j],label),[label]]),Math.max(0,min-2));
  q.produce52={kind,min,i,tag,why};return q
 });
 const result=base.concat(add);memo.set(key,result);return result
};
const produce52book=book19;
book19=function(m){const result=produce52book(m);if(produce52games[m.id])result.bank16.sort((a,b)=>Number(!!b.produce52)-Number(!!a.produce52));return result};
const produce52prompt=prompt30;
prompt30=function(m,q){return q.produce52?tx9(q.voice[0]):produce52prompt(m,q)};
const produce52texts=texts9;
texts9=()=>[...produce52texts(),...produce52rows.flatMap(r=>r.slice(4)),prompts16.produce52,'Bagus, sudah masuk bakul!|Great, it is in the basket!','Bakul|Basket'];
const produce52engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.produce52)return produce52engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=mix9(q.opts),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 produce52stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="produce52board"><div class="choices16 produce52choices">'+opts.map((s,i)=>'<div class="produce52tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="produce52hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div><button type="button" class="produce52basket" data-t="basket" aria-label="'+T('Masukkan ke dalam bakul','Put it in the basket')+'"><span class="produce52slot" aria-hidden="true">↓</span><b>'+T('Bakul','Basket')+'</b></button></div></div>';
 const root=b.querySelector('.produce52stage'),basket=root.querySelector('.produce52basket'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.produce52hear')];
 buttons.forEach((el,i)=>{
  const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));
  speakers[i].onclick=async()=>{
   if(locked||!c.alive()||busy9||game!==g)return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   speakers.forEach(x=>x.classList.remove('speaking42'));speakers[i].classList.add('speaking42');wait9();await say9(label);speakers[i].classList.remove('speaking42')
  }
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');basket.classList.add('produce52found');
  basket.querySelector('.produce52slot').innerHTML=produce52art(q.produce52.kind,q.produce52.i,'a')+'<span aria-hidden="true">✓</span>';
  basket.querySelector('b').textContent=tx9('Bagus, sudah masuk bakul!|Great, it is in the basket!');
  basket.setAttribute('aria-label',tx9(q.produce52.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.produce52.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.produce52]);c.demo=()=>[buttons[correct],basket]
};
