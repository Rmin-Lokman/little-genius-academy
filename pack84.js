const pack84limited=id=>id==='pack10',pack84memo=new Map();
const pack84hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const pack84good='Syabas! Kamu bijak.|Well done! You did it.';
const pack84retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const pack84hear='Dengar pilihan|Listen to the choice';
const pack84art=i=>'<span class="pack84art '+(i>=50?'pack84wrongart':i>=25?'pack84optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const pack84choice=(t,i)=>'<span class="pack84choice '+(i===null?'pack84words':'')+'">'+(i===null?'':pack84art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const pack84oldPool=pool20;
pool20=function(m){
 if(!pack84limited(m.id))return pack84oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(pack84memo.has(key))return pack84memo.get(key);
 const base=pack84oldPool(m),next=pack84rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('pack84','pack84:'+id+':'+tag,pack84art(i),[line],[[pack84choice(answer,artRight),[answer]],[pack84choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.pack84={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);pack84memo.set(key,merged);return merged
};
const pack84oldBook=book19;
book19=function(m){const b=pack84oldBook(m);if(pack84limited(m.id))b.bank16.sort((a,b)=>Number(!!b.pack84)-Number(!!a.pack84));return b};
const pack84oldPrompt=prompt30;
prompt30=(m,q)=>q.pack84?tx9(q.voice[0]):pack84oldPrompt(m,q);
const pack84oldTexts=texts9;
const pack84texts=()=>[...new Set([...pack84rows.flatMap(r=>r.slice(4,8)),pack84hint,pack84good,pack84retry,pack84hear])];
texts9=()=>[...pack84oldTexts(),...pack84texts()];
const pack84English=new Set(pack84texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.pack84=pack84hint;
const pack84start=start9;start9=id=>pack84limited(id)?begin17(id):pack84start(id);
const pack84engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.pack84)return pack84engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 pack84stage" data-game="'+q.pack84.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pack84board"><button class="cue16 pack84target" type="button" data-t="bag" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="pack84result" hidden aria-hidden="true"></span><span class="pack84check" hidden aria-hidden="true">✓</span></button><div class="choices16 pack84choices">'+opts.map((s,i)=>'<div class="pack84tile"><button type="button" class="answer16 pack84answer" data-v="'+i+'">'+s+'</button><button type="button" class="pack84listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.pack84stage'),target=root.querySelector('.pack84target'),buttons=[...root.querySelectorAll('.pack84answer')],hears=[...root.querySelectorAll('.pack84listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(pack84hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([pack84retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('pack84complete');target.querySelector('.pack84check').hidden=false;const result=target.querySelector('.pack84result');result.innerHTML=pack84art(q.pack84.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.pack84.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.pack84.why,pack84good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,pack84hint]);c.demo=()=>[buttons[correct],target]
};
