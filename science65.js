// Each authored scene and each option is cropped separately from the reviewed atlas.
const science65scene=n=>'<i class="spatial57art science65scene" aria-hidden="true" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*20)+'%"></i>';
const science65item=(n,s)=>'<i class="spatial57mini science65item" aria-hidden="true" style="background-position:'+((n%5*2+s)*100/9)+'% '+(Math.floor(n/5)*20)+'%"></i>';
const science65choice=(n,s,l)=>'<span class="spatial57choice">'+science65item(n,s)+'<b>'+esc(tx9(l))+'</b></span>';
const science65games=new Set(['science']);
function science65limited(id){return science65games.has(id)}
function science65allowed(m,q){return !science65games.has(m.id)}
const science65prior=pool20,science65memo=new WeakMap();
prompts16.science65='Fikir dahulu. Seret jawapan ke gambar atau sentuh jawapan.|Think first. Drag your answer to the picture or tap it.';
pool20=function(m){
 const base=science65prior(m),a=age();if(!science65limited(m.id,a))return base;
 let memo=science65memo.get(base);if(!memo){memo=new Map();science65memo.set(base,memo)}
 const key=m.id+'-'+a+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=science65rows.flatMap(([id,min,source,tag,line,right,wrong,side,why],i)=>{
  if(id!==m.id||min>a)return [];
  const q=card24('science65','science65:'+id+':'+tag,science65scene(i),[line],[[science65choice(i,side,right),[right]],[science65choice(i,1-side,wrong),[wrong]]],Math.max(0,min-2));
  q.science65={id,min,source,tag,i,side,why};return [q]
 });
 const merged=base.filter(q=>science65allowed(m,q,a)).concat(next);memo.set(key,merged);return merged
};
const science65book=book19;
book19=function(m){const d=science65book(m);if(science65games.has(m.id))d.bank16.sort((a,b)=>Number(!!b.science65)-Number(!!a.science65));return d};
const science65prompt=prompt30;
prompt30=function(m,q){return q.science65?tx9(q.voice[0]):science65prompt(m,q)};
const science65textsBefore=texts9;
const science65texts=()=>[...new Set([...science65rows.flatMap(r=>[r[4],r[5],r[6],r[8]]),prompts16.science65,'Syabas! Kamu ahli sains cilik!|Well done, little scientist!'])];
texts9=()=>[...science65textsBefore(),...science65texts()];
const science65English=new Set(science65texts().map(t=>t.split('|')[1]).filter(Boolean));
const science65engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.science65)return science65engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage science65stage" data-game="'+q.science65.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.spatial57stage'),target=root.querySelector('.spatial57target'),buttons=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.spatial57hear')];
 target.onclick=()=>{if(!locked&&c.alive()&&game===g&&voiceOn9()){wait9();say9(q.voice)}};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));
  hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+tx9(words[0]));
  hear[i].onclick=async()=>{if(locked||busy9||!c.alive()||game!==g)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}hear[i].classList.add('speaking42');wait9();await say9(words);hear[i].classList.remove('speaking42')}
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('spatial57done');
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=science65item(q.science65.i,q.science65.side)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.science65.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.science65.why,'Syabas! Kamu ahli sains cilik!|Well done, little scientist!']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.science65]);c.demo=()=>[buttons[correct],target]
};
