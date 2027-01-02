/* Original body coordination workshop: practical movement and body functions with durable IDs and local speech. */
const body131limited=id=>id==='bodyPair12',body131memo=new Map();
const body131hint='Seret atau sentuh pilihan yang betul.|Drag or tap the correct choice.';
const body131hear='Dengar pilihan|Listen to the choice';
const body131good='Syabas! Kamu bijak.|Well done! Great thinking.';
const body131retry='Bagus mencuba. Cuba sekali lagi.|Good try. Have another go.';
const body131art=(r,kind)=>'<span class="body131art body131-'+kind+'" aria-hidden="true" data-art="'+r.i+'" data-kind="'+kind+'" style="background-position:'+(2+r.i%5*24)+'% '+(2+Math.floor(r.i/5)*24)+'%"></span>';
const body131choice=(r,kind)=>'<span class="body131face">'+body131art(r,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const body131oldPool=pool20;
pool20=function(m){
 if(!body131limited(m.id))return body131oldPool(m);
 const key=age()+'-'+state.lang;if(body131memo.has(key))return body131memo.get(key);
 const base=body131oldPool(m),fresh=body131rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('body131','body131:'+r.tag,body131art(r,'scene'),[r.prompt],[[body131choice(r,'right'),[r.answer]],[body131choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-2));q.fact20='body131:'+r.tag;q.body131=r;return q
 });
 const out=base.concat(fresh);if(body131memo.size>=6)body131memo.delete(body131memo.keys().next().value);body131memo.set(key,out);return out
};
const body131oldBook=book19;
book19=function(m){const d=body131oldBook(m);if(!body131limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.body131)-Number(!!a.body131))}};
const body131oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.body131?a>=q.body131.min:body131oldAppropriate(m,q,a);
const body131oldPrompt=prompt30;prompt30=(m,q)=>q.body131?tx9(q.body131.prompt):body131oldPrompt(m,q);
const body131texts=()=>[...new Set([...body131rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),body131hint,body131hear,body131good,body131retry])];
const body131English=new Set(body131texts().map(x=>x.split('|')[1]).filter(Boolean)),body131oldTexts=texts9;texts9=()=>[...body131oldTexts(),...body131texts()];
prompts16.body131=body131hint;
const body131start=start9;start9=id=>body131limited(id)?begin17(id):body131start(id);
const body131engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.body131;if(!r)return body131engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const hint=body131hint;
 b.innerHTML='<div class="stage16 body131stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="body131board"><button type="button" class="body131target" data-t="body-coordination" aria-label="'+esc(tx9(r.prompt))+'">'+body131art(r,'scene')+'<span class="body131replay">'+vIcon9()+'</span><span class="body131result" hidden></span><span class="body131check" hidden aria-hidden="true">✓</span></button><div class="choices16 body131choices">'+opts.map((v,i)=>'<div class="body131tile"><button class="answer16 body131answer" type="button" data-v="'+i+'">'+v+'</button><button class="body131hear" type="button" aria-label="'+esc(tx9(body131hear)+': '+tx9(v===q.right?r.answer:r.wrong))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.body131stage'),target=root.querySelector('.body131target'),buttons=[...root.querySelectorAll('.body131answer')],hears=[...root.querySelectorAll('.body131hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].onclick=()=>say(words)});
 target.onclick=()=>{if(!alive())return;target.classList.remove('body131preview');void target.offsetWidth;target.classList.add('body131preview');say([...q.voice,hint])};target.addEventListener('animationend',e=>{if(e.animationName==='body131observe')target.classList.remove('body131preview')});
 function check(el){
  if(!alive())return true;const v=opts[+el.dataset.v];if(v!==q.right){c.bad([body131retry],el);return true}
  locked=true;el.classList.add('yes9');root.classList.add('body131complete');const result=target.querySelector('.body131result');result.innerHTML=body131art(r,'right');result.hidden=false;target.querySelector('.body131check').hidden=false;target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([body131good,r.answer,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='body-coordination',tap:check,drop:check});c.ask(r.display,[...q.voice,hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
