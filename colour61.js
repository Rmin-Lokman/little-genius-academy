// Each authored scene and each option is cropped separately from the reviewed atlas.
const colour61scene=n=>'<i class="spatial57art colour61scene" aria-hidden="true" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const colour61item=(n,s)=>'<i class="spatial57mini colour61item" aria-hidden="true" style="background-position:'+((n%5*2+s)*100/9)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const colour61choice=(n,s,l)=>'<span class="spatial57choice">'+colour61item(n,s)+'<b>'+esc(tx9(l))+'</b></span>';
const colour61games=new Set(['selipar','balang','wau','crayon12','warnaPadan','swap14']);
function colour61limited(id){return colour61games.has(id)}
function colour61allowed(m,q){return !colour61games.has(m.id)||!q.real27}
const colour61prior=pool20,colour61memo=new WeakMap();
prompts16.colour61='Sentuh atau seret pilihan yang betul ke gambar.|Tap or drag the right choice to the picture.';
pool20=function(m){
 const base=colour61prior(m),a=age();if(!colour61limited(m.id,a))return base;
 let memo=colour61memo.get(base);if(!memo){memo=new Map();colour61memo.set(base,memo)}
 const key=m.id+'-'+a+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=colour61rows.flatMap(([id,min,source,tag,line,right,wrong,side,why],i)=>{
  if(id!==m.id||min>a)return [];
  const q=card24('colour61','colour61:'+id+':'+tag,colour61scene(i),[line],[[colour61choice(i,side,right),[right]],[colour61choice(i,1-side,wrong),[wrong]]],Math.max(0,min-2));
  q.colour61={id,min,source,tag,i,side,why};return [q]
 });
 const merged=base.filter(q=>colour61allowed(m,q,a)).concat(next);memo.set(key,merged);return merged
};
const colour61book=book19;
book19=function(m){const d=colour61book(m);if(colour61games.has(m.id))d.bank16.sort((a,b)=>Number(!!b.colour61)-Number(!!a.colour61));return d};
const colour61prompt=prompt30;
prompt30=function(m,q){return q.colour61?tx9(q.voice[0]):colour61prompt(m,q)};
const colour61textsBefore=texts9;
const colour61texts=()=>[...new Set([...colour61rows.flatMap(r=>[r[4],r[5],r[6],r[8]]),prompts16.colour61,'Syabas! Pilihan tepat.|Well done! Correct choice.'])];
texts9=()=>[...colour61textsBefore(),...colour61texts()];
const colour61English=new Set(colour61texts().map(t=>t.split('|')[1]).filter(Boolean));
const colour61engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.colour61)return colour61engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage colour61stage" data-game="'+q.colour61.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="young" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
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
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=colour61item(q.colour61.i,q.colour61.side)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.colour61.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.colour61.why,'Syabas! Pilihan tepat.|Well done! Correct choice.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.colour61]);c.demo=()=>[buttons[correct],target]
};
