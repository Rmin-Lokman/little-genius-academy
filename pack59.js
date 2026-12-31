// New purpose-based tasks replace permutations of the same objects.
const pack59scene=n=>'<i class="spatial57art pack59scene" aria-hidden="true" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*100/3)+'%"></i>';
const pack59item=(n,s)=>'<i class="spatial57mini pack59item" aria-hidden="true" style="background-position:'+((n%5*2+s)*100/9)+'% '+(Math.floor(n/5)*100/3)+'%"></i>';
const pack59choice=(n,s,l)=>'<span class="spatial57choice">'+pack59item(n,s)+'<b>'+esc(tx9(l))+'</b></span>';
const pack59prior=pool20,pack59memo=new WeakMap();
prompts16.pack59='Sentuh atau seret barang ke gambar.|Tap or drag the item to the picture.';
pool20=function(m){
 const base=pack59prior(m);if(m.id!=='pack10')return base;
 let memo=pack59memo.get(base);if(!memo){memo=new Map();pack59memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=pack59rows.flatMap(([min,source,tag,line,right,wrong,side,why],i)=>{
  if(min>age())return [];
  const q=card24('pack59','pack59:purpose:'+tag,pack59scene(i),[line],[[pack59choice(i,side,right),[right]],[pack59choice(i,1-side,wrong),[wrong]]],Math.max(0,min-2));
  q.pack59={min,source,tag,i,side,why};return [q]
 });
 // Three-item list permutations are not distinct semantic questions.
 const merged=base.filter(q=>q.type!=='pack1028').concat(next);memo.set(key,merged);return merged
};
const pack59book=book19;
book19=function(m){const d=pack59book(m);if(m.id==='pack10')d.bank16.sort((a,b)=>Number(!!b.pack59)-Number(!!a.pack59));return d};
const pack59prompt=prompt30;
prompt30=function(m,q){return q.pack59?tx9(q.voice[0]):pack59prompt(m,q)};
const pack59textsBefore=texts9;
const pack59texts=()=>[...new Set([...pack59rows.flatMap(r=>[r[3],r[4],r[5],r[7]]),prompts16.pack59,'Syabas! Pilihan tepat.|Well done! Correct choice.'])];
texts9=()=>[...pack59textsBefore(),...pack59texts()];
const pack59English=new Set(pack59texts().map(t=>t.split('|')[1]).filter(Boolean));
const pack59engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.pack59)return pack59engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage pack59stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="purpose" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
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
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=pack59item(q.pack59.i,q.pack59.side)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.pack59.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.pack59.why,'Syabas! Pilihan tepat.|Well done! Correct choice.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.pack59]);c.demo=()=>[buttons[correct],target]
};
