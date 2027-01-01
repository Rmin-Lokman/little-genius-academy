const body75limited=id=>id==='badanLabel'||id==='bodyPair12',body75memo=new Map();
const body75hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const body75good='Syabas! Kamu bijak.|Well done! You did it.';
const body75retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const body75hear='Dengar pilihan|Listen to the choice';
const body75art=i=>'<span class="body75art '+(i>=25?'body75optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const body75choice=(t,i)=>'<span class="body75choice '+(i===null?'body75words':'')+'">'+(i===null?'':body75art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const body75oldPool=pool20;
pool20=function(m){
 if(!body75limited(m.id))return body75oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(body75memo.has(key))return body75memo.get(key);
 const base=body75oldPool(m),next=body75rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('body75','body75:'+id+':'+tag,body75art(i),[line],[[body75choice(answer,artRight),[answer]],[body75choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.body75={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);body75memo.set(key,merged);return merged
};
const body75oldBook=book19;
book19=function(m){const b=body75oldBook(m);if(body75limited(m.id))b.bank16.sort((a,b)=>Number(!!b.body75)-Number(!!a.body75));return b};
const body75oldPrompt=prompt30;
prompt30=(m,q)=>q.body75?tx9(q.voice[0]):body75oldPrompt(m,q);
const body75oldTexts=texts9;
const body75texts=()=>[...new Set([...body75rows.flatMap(r=>r.slice(4,8)),body75hint,body75good,body75retry,body75hear])];
texts9=()=>[...body75oldTexts(),...body75texts()];
const body75English=new Set(body75texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.body75=body75hint;
const body75start=start9;start9=id=>body75limited(id)?begin17(id):body75start(id);
const body75engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.body75)return body75engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 body75stage" data-game="'+q.body75.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="body75board"><button class="cue16 body75target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="body75check" hidden aria-hidden="true">✓</span></button><div class="choices16 body75choices">'+opts.map((s,i)=>'<div class="body75tile"><button type="button" class="answer16 body75answer" data-v="'+i+'">'+s+'</button><button type="button" class="body75listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.body75stage'),target=root.querySelector('.body75target'),buttons=[...root.querySelectorAll('.body75answer')],hears=[...root.querySelectorAll('.body75listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(body75hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([body75retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('body75complete');target.querySelector('.body75check').hidden=false;target.setAttribute('aria-label',tx9(q.body75.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.body75.why,body75good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,body75hint]);c.demo=()=>[buttons[correct],target]
};
