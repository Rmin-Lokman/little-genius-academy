// Each authored scene and each option is cropped separately from the reviewed atlas.
const body64scene=n=>'<i class="spatial57art body64scene" aria-hidden="true" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const body64item=(n,s)=>'<i class="spatial57mini body64item" aria-hidden="true" style="background-position:'+((n%5*2+s)*100/9)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const body64choice=(n,s,l)=>'<span class="spatial57choice">'+body64item(n,s)+'<b>'+esc(tx9(l))+'</b></span>';
const body64new=new Set(['badanLabel','bodyPair12','sense14','sense']);
const body64games=new Set(['badanKenal','badanSentuh',...body64new]);
function body64limited(id){return body64games.has(id)}
function body64allowed(m,q,a=age()){
 if(m.id==='badanKenal')return q.type==='word'||q.body44?.kind==='name';
 if(m.id==='badanSentuh'){
  if(q.body44?.kind==='action')return true;
  if(q.type!=='touch27')return false;
  if(a!==3)return true;
  const i=moves27.findIndex(x=>x[1]===q.voice[0]);
  return young60motor2.has(i)||young60motor3.has(i);
 }
 return !body64new.has(m.id);
}
const body64prior=pool20,body64memo=new WeakMap();
prompts16.body64='Sentuh atau seret pilihan yang betul ke gambar.|Tap or drag the right choice to the picture.';
pool20=function(m){
 const base=body64prior(m),a=age();if(!body64limited(m.id,a))return base;
 let memo=body64memo.get(base);if(!memo){memo=new Map();body64memo.set(base,memo)}
 const key=m.id+'-'+a+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=body64rows.flatMap(([id,min,source,tag,line,right,wrong,side,why],i)=>{
  if(id!==m.id||min>a)return [];
  const q=card24('body64','body64:'+id+':'+tag,body64scene(i),[line],[[body64choice(i,side,right),[right]],[body64choice(i,1-side,wrong),[wrong]]],Math.max(0,min-2));
  q.body64={id,min,source,tag,i,side,why};return [q]
 });
 const merged=base.filter(q=>body64allowed(m,q,a)).concat(next);memo.set(key,merged);return merged
};
const body64book=book19;
book19=function(m){const d=body64book(m);if(body64games.has(m.id))d.bank16.sort((a,b)=>Number(!!b.body64)-Number(!!a.body64));return d};
const body64prompt=prompt30;
prompt30=function(m,q){return q.body64?tx9(q.voice[0]):body64prompt(m,q)};
const body64textsBefore=texts9;
const body64texts=()=>[...new Set([...body64rows.flatMap(r=>[r[4],r[5],r[6],r[8]]),prompts16.body64,'Syabas! Pilihan tepat.|Well done! Correct choice.'])];
texts9=()=>[...body64textsBefore(),...body64texts()];
const body64English=new Set(body64texts().map(t=>t.split('|')[1]).filter(Boolean));
const body64engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.body64)return body64engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage body64stage" data-game="'+q.body64.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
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
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=body64item(q.body64.i,q.body64.side)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.body64.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.body64.why,'Syabas! Pilihan tepat.|Well done! Correct choice.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.body64]);c.demo=()=>[buttons[correct],target]
};
