const kerja93limited=id=>id==='kerjaSiapa',kerja93memo=new Map();
const kerja93hint='Pilih atau seret pekerja ke gambar.|Choose or drag the worker to the picture.';
const kerja93good='Syabas! Kamu bijak.|Well done! You did it.';
const kerja93retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const kerja93hear='Dengar pilihan|Listen to the choice';
const kerja93art=i=>'<span class="kerja93art '+(i>=50?'kerja93wrongart':i>=25?'kerja93optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const kerja93choice=(t,i)=>'<span class="kerja93choice '+(i===null?'kerja93words':'')+'">'+(i===null?'':kerja93art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const kerja93oldPool=pool20;
pool20=function(m){
 if(!kerja93limited(m.id))return kerja93oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(kerja93memo.has(key))return kerja93memo.get(key);
 const next=kerja93rows.flatMap(([min,tag,line,answer,wrong,why],i)=>{
  if(min>age())return [];const id=m.id,artRight=i+25,artWrong=i+50,stable=kerja93Legacy[tag]||'kerja93:'+tag;
  const q=card24('kerja93',stable,kerja93art(i),[line],[[kerja93choice(answer,artRight),[answer]],[kerja93choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.kerja93={id,min,i,tag,answer,wrong,why,artRight,artWrong,stable};return [q]
 });
 kerja93memo.set(key,next);return next
};
const kerja93oldBook=book19;
book19=function(m){const b=kerja93oldBook(m);if(kerja93limited(m.id))b.bank16.sort((a,b)=>Number(!!b.kerja93)-Number(!!a.kerja93));return b};
const kerja93oldPrompt=prompt30;
prompt30=(m,q)=>q.kerja93?tx9(q.voice[0]):kerja93oldPrompt(m,q);
const kerja93oldTexts=texts9;
const kerja93texts=()=>[...new Set([...kerja93rows.flatMap(r=>r.slice(2,6)),kerja93hint,kerja93good,kerja93retry,kerja93hear])];
texts9=()=>[...kerja93oldTexts(),...kerja93texts()];
const kerja93English=new Set(kerja93texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.kerja93=kerja93hint;
const kerja93start=start9;start9=id=>kerja93limited(id)?begin17(id):kerja93start(id);
const kerja93engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.kerja93)return kerja93engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 kerja93stage" data-game="'+q.kerja93.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="kerja93board"><button class="cue16 kerja93target" type="button" data-t="worker" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="kerja93result" hidden aria-hidden="true"></span><span class="kerja93check" hidden aria-hidden="true">✓</span></button><div class="choices16 kerja93choices">'+opts.map((s,i)=>'<div class="kerja93tile"><button type="button" class="answer16 kerja93answer" data-v="'+i+'">'+s+'</button><button type="button" class="kerja93listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.kerja93stage'),target=root.querySelector('.kerja93target'),buttons=[...root.querySelectorAll('.kerja93answer')],hears=[...root.querySelectorAll('.kerja93listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(kerja93hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([kerja93retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('kerja93complete');target.querySelector('.kerja93check').hidden=false;const result=target.querySelector('.kerja93result');result.innerHTML=kerja93art(q.kerja93.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.kerja93.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.kerja93.why,kerja93good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,kerja93hint]);c.demo=()=>[buttons[correct],target]
};
