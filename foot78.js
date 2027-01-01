const foot78limited=id=>id==='selipar'||id==='sock14',foot78memo=new Map();
const foot78hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const foot78good='Syabas! Kamu bijak.|Well done! You did it.';
const foot78retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const foot78hear='Dengar pilihan|Listen to the choice';
const foot78art=i=>'<span class="foot78art '+(i>=50?'foot78wrongart':i>=25?'foot78optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const foot78choice=(t,i)=>'<span class="foot78choice '+(i===null?'foot78words':'')+'">'+(i===null?'':foot78art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const foot78oldPool=pool20;
pool20=function(m){
 if(!foot78limited(m.id))return foot78oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(foot78memo.has(key))return foot78memo.get(key);
 const base=foot78oldPool(m),next=foot78rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('foot78','foot78:'+id+':'+tag,foot78art(i),[line],[[foot78choice(answer,artRight),[answer]],[foot78choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.foot78={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);foot78memo.set(key,merged);return merged
};
const foot78oldBook=book19;
book19=function(m){const b=foot78oldBook(m);if(foot78limited(m.id))b.bank16.sort((a,b)=>Number(!!b.foot78)-Number(!!a.foot78));return b};
const foot78oldPrompt=prompt30;
prompt30=(m,q)=>q.foot78?tx9(q.voice[0]):foot78oldPrompt(m,q);
const foot78oldTexts=texts9;
const foot78texts=()=>[...new Set([...foot78rows.flatMap(r=>r.slice(4,8)),foot78hint,foot78good,foot78retry,foot78hear])];
texts9=()=>[...foot78oldTexts(),...foot78texts()];
const foot78English=new Set(foot78texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.foot78=foot78hint;
const foot78start=start9;start9=id=>foot78limited(id)?begin17(id):foot78start(id);
const foot78engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.foot78)return foot78engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 foot78stage" data-game="'+q.foot78.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="foot78board"><button class="cue16 foot78target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="foot78check" hidden aria-hidden="true">✓</span></button><div class="choices16 foot78choices">'+opts.map((s,i)=>'<div class="foot78tile"><button type="button" class="answer16 foot78answer" data-v="'+i+'">'+s+'</button><button type="button" class="foot78listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.foot78stage'),target=root.querySelector('.foot78target'),buttons=[...root.querySelectorAll('.foot78answer')],hears=[...root.querySelectorAll('.foot78listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(foot78hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([foot78retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('foot78complete');target.querySelector('.foot78check').hidden=false;target.setAttribute('aria-label',tx9(q.foot78.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.foot78.why,foot78good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,foot78hint]);c.demo=()=>[buttons[correct],target]
};
