/* Original colour workshop: pattern, palette and matching logic with durable IDs and local speech. */
const match128limited=id=>id==='warnaPadan',match128memo=new Map();
const match128hint='Seret atau sentuh pilihan warna yang sepadan.|Drag or tap the matching colour choice.';
const match128hear='Dengar pilihan|Listen to the choice';
const match128good='Syabas! Padanan tepat.|Well done! A perfect match.';
const match128retry='Bagus mencuba. Cuba sekali lagi.|Good try. Have another go.';
const match128art=(r,kind)=>'<span class="match128art match128-'+kind+'" aria-hidden="true" data-art="'+r.i+'" data-kind="'+kind+'" style="background-position:'+(r.i%5*25)+'% '+(Math.floor(r.i/5)*25)+'%"></span>';
const match128choice=(r,kind)=>'<span class="match128face">'+match128art(r,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const match128oldPool=pool20;
pool20=function(m){
 if(!match128limited(m.id))return match128oldPool(m);
 const key=age()+'-'+state.lang;if(match128memo.has(key))return match128memo.get(key);
 const base=match128oldPool(m),fresh=match128rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('match128','match128:'+r.tag,match128art(r,'scene'),[r.prompt],[[match128choice(r,'right'),[r.answer]],[match128choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-2));q.fact20='match128:'+r.tag;q.match128=r;return q
 });
 const out=base.concat(fresh);if(match128memo.size>=6)match128memo.delete(match128memo.keys().next().value);match128memo.set(key,out);return out
};
const match128oldBook=book19;
book19=function(m){const d=match128oldBook(m);if(!match128limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.match128)-Number(!!a.match128))}};
const match128oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.match128?a>=q.match128.min:match128oldAppropriate(m,q,a);
const match128oldPrompt=prompt30;prompt30=(m,q)=>q.match128?tx9(q.match128.prompt):match128oldPrompt(m,q);
const match128texts=()=>[...new Set([...match128rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),match128hint,match128hear,match128good,match128retry])];
const match128English=new Set(match128texts().map(x=>x.split('|')[1]).filter(Boolean)),match128oldTexts=texts9;texts9=()=>[...match128oldTexts(),...match128texts()];
prompts16.match128=match128hint;
const match128start=start9;start9=id=>match128limited(id)?begin17(id):match128start(id);
const match128engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.match128;if(!r)return match128engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const hint=match128hint;
 b.innerHTML='<div class="stage16 match128stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="match128board"><button type="button" class="match128target" data-t="colour-workshop" aria-label="'+esc(tx9(r.prompt))+'">'+match128art(r,'scene')+'<span class="match128replay">'+vIcon9()+'</span><span class="match128result" hidden></span><span class="match128check" hidden aria-hidden="true">✓</span></button><div class="choices16 match128choices">'+opts.map((v,i)=>'<div class="match128tile"><button class="answer16 match128answer" type="button" data-v="'+i+'">'+v+'</button><button class="match128hear" type="button" aria-label="'+esc(tx9(match128hear)+': '+tx9(v===q.right?r.answer:r.wrong))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.match128stage'),target=root.querySelector('.match128target'),buttons=[...root.querySelectorAll('.match128answer')],hears=[...root.querySelectorAll('.match128hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].onclick=()=>say(words)});
 target.onclick=()=>{if(!alive())return;say([...q.voice,hint])};
 function check(el){
  if(!alive())return true;const v=opts[+el.dataset.v];if(v!==q.right){c.bad([match128retry],el);return true}
  locked=true;el.classList.add('yes9');root.classList.add('match128complete');const result=target.querySelector('.match128result');result.innerHTML=match128art(r,'right');result.hidden=false;target.querySelector('.match128check').hidden=false;target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([match128good,r.answer,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='colour-workshop',tap:check,drop:check});c.ask(r.display,[...q.voice,hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
