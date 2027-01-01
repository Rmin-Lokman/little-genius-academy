const sense74limited=id=>id==='sense14'||id==='sense',sense74memo=new Map();
const sense74hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const sense74good='Syabas! Kamu bijak.|Well done! You did it.';
const sense74retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const sense74hear='Dengar pilihan|Listen to the choice';
const sense74art=i=>'<span class="sense74art '+(i>=25?'sense74optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const sense74choice=(t,i)=>'<span class="sense74choice '+(i===null?'sense74words':'')+'">'+(i===null?'':sense74art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const sense74oldPool=pool20;
pool20=function(m){
 if(!sense74limited(m.id))return sense74oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(sense74memo.has(key))return sense74memo.get(key);
 const base=sense74oldPool(m),next=sense74rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('sense74','sense74:'+id+':'+tag,sense74art(i),[line],[[sense74choice(answer,artRight),[answer]],[sense74choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.sense74={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);sense74memo.set(key,merged);return merged
};
const sense74oldBook=book19;
book19=function(m){const b=sense74oldBook(m);if(sense74limited(m.id))b.bank16.sort((a,b)=>Number(!!b.sense74)-Number(!!a.sense74));return b};
const sense74oldPrompt=prompt30;
prompt30=(m,q)=>q.sense74?tx9(q.voice[0]):sense74oldPrompt(m,q);
const sense74oldTexts=texts9;
const sense74texts=()=>[...new Set([...sense74rows.flatMap(r=>r.slice(4,8)),sense74hint,sense74good,sense74retry,sense74hear])];
texts9=()=>[...sense74oldTexts(),...sense74texts()];
const sense74English=new Set(sense74texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.sense74=sense74hint;
const sense74start=start9;start9=id=>sense74limited(id)?begin17(id):sense74start(id);
const sense74engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.sense74)return sense74engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 sense74stage" data-game="'+q.sense74.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="sense74board"><button class="cue16 sense74target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="sense74check" hidden aria-hidden="true">✓</span></button><div class="choices16 sense74choices">'+opts.map((s,i)=>'<div class="sense74tile"><button type="button" class="answer16 sense74answer" data-v="'+i+'">'+s+'</button><button type="button" class="sense74listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.sense74stage'),target=root.querySelector('.sense74target'),buttons=[...root.querySelectorAll('.sense74answer')],hears=[...root.querySelectorAll('.sense74listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(sense74hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([sense74retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('sense74complete');target.querySelector('.sense74check').hidden=false;target.setAttribute('aria-label',tx9(q.sense74.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.sense74.why,sense74good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,sense74hint]);c.demo=()=>[buttons[correct],target]
};
