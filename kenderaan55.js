// A distinct vehicle-purpose question bank, with age-aware real-world scenes.
Object.assign(bundle23,audioRide55);
prompts16.ride55='Sentuh kenderaan atau seret ke bawah.|Tap the vehicle or drag it down.';
const ride55before=pool20,ride55memo=new WeakMap();
// Atlas position can be adjusted for independently checked tile bounds.
const ride55pos=(i,k)=>{
 const x=(i%5+.5)/5,y=(Math.floor(i/5)+.5)/5;
 return [x,y].map(center=>((5.5*center-.5)/4.5*100).toFixed(3)+'%').join(' ')
};
const ride55art=(i,k)=>'<i class="ride55art" aria-hidden="true" style="background-image:url(./ride55-'+k+'.webp);background-position:'+ride55pos(i,k)+'"></i>';
const ride55choice=(i,k,label)=>'<span class="ride55choice">'+ride55art(i,k)+'<b>'+esc(tx9(label))+'</b></span>';
pool20=function(m){
 const base=ride55before(m);if(m.id!=='rideKenal')return base;
 let memo=ride55memo.get(base);if(!memo){memo=new Map();ride55memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const added=ride55rows.filter(r=>r[0]<=age()).map(([min,i,tag,prompt,a,b,why])=>{
  const q=card24('ride55','ride55:'+tag,'<span class="ride55instruction">'+esc(tx9(prompts16.ride55))+'</span>',[prompt],[a,b].map((label,j)=>[ride55choice(i,'ab'[j],label),[label]]),Math.max(0,min-3));
  q.ride55={min,i,tag,why};return q
 });
 const result=base.concat(added);memo.set(key,result);return result
};
const ride55book=book19;
book19=function(m){const result=ride55book(m);if(m.id==='rideKenal')result.bank16.sort((a,b)=>Number(!!b.ride55)-Number(!!a.ride55));return result};
const ride55prompt=prompt30;
prompt30=function(m,q){return q.ride55?tx9(q.voice[0]):ride55prompt(m,q)};
const ride55texts=texts9;
texts9=()=>[...ride55texts(),...ride55rows.flatMap(r=>r.slice(3)),prompts16.ride55,'Hantar kenderaan|Send the vehicle','Bagus, jom jalan!|Great, off it goes!'];
const ride55engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.ride55)return ride55engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 ride55stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="ride55board"><section class="ride55garage"><div class="ride55roof" aria-hidden="true"></div><div class="choices16 ride55choices">'+opts.map((s,i)=>'<div class="ride55tile"><button class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="ride55hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div></section><button type="button" class="ride55target" data-t="mission" aria-label="'+T('Hantar kenderaan','Send the vehicle')+'"><span class="ride55track" aria-hidden="true"></span><span class="ride55slot">↓</span><b>'+T('Hantar kenderaan','Send the vehicle')+'</b></button></div></div>';
 const root=b.querySelector('.ride55stage'),target=root.querySelector('.ride55target'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.ride55hear')];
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
  locked=true;el.classList.add('hit16');target.classList.add('ride55sent');
  target.querySelector('.ride55slot').innerHTML=ride55art(q.ride55.i,'a')+'<span aria-hidden="true">✓</span>';
  target.querySelector('b').textContent=tx9('Bagus, jom jalan!|Great, off it goes!');
  target.setAttribute('aria-label',tx9(q.ride55.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.ride55.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.ride55]);c.demo=()=>[buttons[correct],target]
};
