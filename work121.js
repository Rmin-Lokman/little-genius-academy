const work121limited=id=>id==='shift14',work121memo=new Map();
const work121hint='Pilih tempat kerja atau seret gambarnya kepada pekerja.|Choose the workplace or drag its picture to the worker.';
const work121good='Syabas! Kamu bijak.|Well done! You did it.';
const work121retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const work121hear='Dengar pilihan|Listen to the choice';
const work121art=i=>'<span class="work121art '+(i>=50?'work121wrongart':i>=25?'work121optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const work121choice=(t,i)=>'<span class="work121choice '+(i===null?'work121words':'')+'">'+(i===null?'':work121art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const work121oldPool=pool20;
pool20=function(m){
 if(!work121limited(m.id))return work121oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(work121memo.has(key))return work121memo.get(key);
 const next=work121rows.flatMap(([min,tag,line,display,answer,wrong,why],i)=>{
  if(min>age())return [];const id=m.id,artRight=i+25,artWrong=i+50,stable='work121:'+tag;
  const q=card24('work121',stable,work121art(i),[line],[[work121choice(answer,artRight),[answer]],[work121choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.fact20=stable;q.work121={id,min,i,tag,display,answer,wrong,why,artRight,artWrong,stable};return [q]
 });
 work121memo.set(key,next);return next
};
const work121oldBook=book19;
book19=function(m){const b=work121oldBook(m);if(work121limited(m.id))b.bank16.sort((a,b)=>Number(!!b.work121)-Number(!!a.work121));return b};
const work121oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.work121?a>=q.work121.min:work121oldAppropriate(m,q,a);
const work121oldPrompt=prompt30;
prompt30=(m,q)=>q.work121?tx9(q.voice[0]):work121oldPrompt(m,q);
const work121oldTexts=texts9;
const work121texts=()=>[...new Set([...work121rows.flatMap(r=>r.slice(2,7)),work121hint,work121good,work121retry,work121hear])];
texts9=()=>[...work121oldTexts(),...work121texts()];
const work121English=new Set(work121texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.work121=work121hint;
const work121start=start9;start9=id=>work121limited(id)?begin17(id):work121start(id);
const work121engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.work121)return work121engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 work121stage" data-game="'+q.work121.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="work121board"><button class="cue16 work121target" type="button" data-t="workplace" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="work121result" hidden aria-hidden="true"></span><span class="work121check" hidden aria-hidden="true">✓</span></button><div class="choices16 work121choices">'+opts.map((s,i)=>'<div class="work121tile"><button type="button" class="answer16 work121answer" data-v="'+i+'">'+s+'</button><button type="button" class="work121listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.work121stage'),target=root.querySelector('.work121target'),buttons=[...root.querySelectorAll('.work121answer')],hears=[...root.querySelectorAll('.work121listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(work121hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([work121retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('work121complete');target.querySelector('.work121check').hidden=false;const result=target.querySelector('.work121result');result.innerHTML=work121art(q.work121.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.work121.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.work121.why,work121good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.work121.display,[...q.voice,work121hint]);c.demo=()=>[buttons[correct],target]
};
