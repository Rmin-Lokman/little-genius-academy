const science83limited=id=>id==='science',science83memo=new Map();
const science83hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const science83good='Syabas! Kamu ahli sains cilik!|Well done, little scientist!';
const science83retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const science83hear='Dengar pilihan|Listen to the choice';
const science83art=i=>'<span class="science83art '+(i>=50?'science83wrongart':i>=25?'science83optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const science83choice=(t,i)=>'<span class="science83choice '+(i===null?'science83words':'')+'">'+(i===null?'':science83art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const science83oldPool=pool20;
pool20=function(m){
 if(!science83limited(m.id))return science83oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(science83memo.has(key))return science83memo.get(key);
 const base=science83oldPool(m),next=science83rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('science83','science83:'+id+':'+tag,science83art(i),[line],[[science83choice(answer,artRight),[answer]],[science83choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.science83={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);science83memo.set(key,merged);return merged
};
const science83oldBook=book19;
book19=function(m){const b=science83oldBook(m);if(science83limited(m.id))b.bank16.sort((a,b)=>Number(!!b.science83)-Number(!!a.science83));return b};
const science83oldPrompt=prompt30;
prompt30=(m,q)=>q.science83?tx9(q.voice[0]):science83oldPrompt(m,q);
const science83oldTexts=texts9;
const science83texts=()=>[...new Set([...science83rows.flatMap(r=>r.slice(4,8)),science83hint,science83good,science83retry,science83hear])];
texts9=()=>[...science83oldTexts(),...science83texts()];
const science83English=new Set(science83texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.science83=science83hint;

const science83engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.science83)return science83engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 science83stage" data-game="'+q.science83.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="science83board"><button class="cue16 science83target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="science83check" hidden aria-hidden="true">✓</span></button><div class="choices16 science83choices">'+opts.map((s,i)=>'<div class="science83tile"><button type="button" class="answer16 science83answer" data-v="'+i+'">'+s+'</button><button type="button" class="science83listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.science83stage'),target=root.querySelector('.science83target'),buttons=[...root.querySelectorAll('.science83answer')],hears=[...root.querySelectorAll('.science83listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(science83hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([science83retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('science83complete');target.querySelector('.science83check').hidden=false;target.setAttribute('aria-label',tx9(q.science83.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.science83.why,science83good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,science83hint]);c.demo=()=>[buttons[correct],target]
};
