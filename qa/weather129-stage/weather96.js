const weather96limited=id=>id==='weather10',weather96memo=new Map();
const weather96hint='Pilih atau seret jawapan ke gambar.|Choose or drag the answer to the picture.';
const weather96good='Syabas! Kamu bijak.|Well done! You did it.';
const weather96retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const weather96hear='Dengar pilihan|Listen to the choice';
// Use exact diagrams instead of relying on generated numbers or compass arrows.
const weather96art=i=>{
 const n=i%25;
 const shell=(html,cls)=>'<span class="weather96art '+cls+'" data-art="'+i+'" aria-hidden="true">'+html+'</span>';
 if(i===10||i===11)return shell('<span class="weather96measurement"><i>'+ (i===10?'12 mm':'28°C')+'</i><i>'+(i===10?'4 mm':'33°C')+'</i></span>','weather96measure');
 if([35,60,36,61].includes(i))return shell('<strong>'+({35:'8 mm',60:'16 mm',36:'5°C',61:'61°C'}[i])+'</strong>','weather96number');
 if([45,70,47,72].includes(i)){
  const east=state.lang==='ms'?'T':'E',west=state.lang==='ms'?'B':'W',sun=i===45||i===70;
  return shell('<span class="weather96compass"><b>'+west+'</b><i class="'+(sun?(i===45?'sunEast':'sunWest'):'windArrow')+'">'+(sun?'':i===47?'←':'→')+'</i><b>'+east+'</b></span>','weather96direction');
 }
 return '<span class="weather96art '+(i>=50?'weather96wrongart':i>=25?'weather96optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i>=25?2+n%5*24:n%5*25)+'% '+(i>=25?2+Math.floor(n/5)*24:Math.floor(n/5)*25)+'%"></span>';
};
const weather96numberLabels={35:'8 mm',60:'16 mm',36:'5°C',61:'61°C'};
const weather96choice=(t,i)=>weather96numberLabels[i]?'<span class="weather96choice weather96mathchoice"><b class="weather96art weather96number" data-art="'+i+'">'+weather96numberLabels[i]+'</b></span>':'<span class="weather96choice '+(i===null?'weather96words':'')+'">'+(i===null?'':weather96art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const weather96oldPool=pool20;
pool20=function(m){
 if(!weather96limited(m.id))return weather96oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(weather96memo.has(key))return weather96memo.get(key);
 const former=weather96oldPool(m).filter(q=>q.weather40);
 const next=weather96rows.flatMap(([min,tag,line,answer,wrong,why],i)=>{
  if(min>age())return [];const id=m.id,artRight=i+25,artWrong=i+50,stable='weather96:'+tag;
  const q=card24('weather96',stable,weather96art(i),[line],[[weather96choice(answer,artRight),[answer]],[weather96choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.weather96={id,min,i,tag,answer,wrong,why,artRight,artWrong,stable};return [q]
 });
 const bank=[...former,...next];if(weather96memo.size>=6)weather96memo.delete(weather96memo.keys().next().value);weather96memo.set(key,bank);return bank
};
const weather96oldBook=book19;
book19=function(m){const b=weather96oldBook(m);if(weather96limited(m.id))b.bank16.sort((a,b)=>Number(!!b.weather96)-Number(!!a.weather96));return b};
const weather96oldPrompt=prompt30;
prompt30=(m,q)=>q.weather96?tx9(q.voice[0]):weather96oldPrompt(m,q);
const weather96oldTexts=texts9;
const weather96texts=()=>[...new Set([...weather96rows.flatMap(r=>r.slice(2,6)),weather96hint,weather96good,weather96retry,weather96hear])];
texts9=()=>[...weather96oldTexts(),...weather96texts()];
const weather96English=new Set(weather96texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.weather96=weather96hint;
const weather96start=start9;start9=id=>weather96limited(id)?begin17(id):weather96start(id);
const weather96engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.weather96)return weather96engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 weather96stage" data-game="'+q.weather96.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="weather96board"><button class="cue16 weather96target" type="button" data-t="weather" data-observation="'+q.weather96.tag+'" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="weather96result" hidden aria-hidden="true"></span><span class="weather96check" hidden aria-hidden="true">✓</span></button><div class="choices16 weather96choices">'+opts.map((s,i)=>'<div class="weather96tile"><button type="button" class="answer16 weather96answer" data-v="'+i+'">'+s+'</button><button type="button" class="weather96listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.weather96stage'),target=root.querySelector('.weather96target'),buttons=[...root.querySelectorAll('.weather96answer')],hears=[...root.querySelectorAll('.weather96listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>{target.classList.remove('weather96preview');void target.offsetWidth;target.classList.add('weather96preview');read(q.voice,target)};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(weather96hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([weather96retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('weather96complete');target.querySelector('.weather96check').hidden=false;const result=target.querySelector('.weather96result');result.innerHTML=weather96art(q.weather96.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.weather96.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.weather96.why,weather96good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,weather96hint]);c.demo=()=>[buttons[correct],target]
};
