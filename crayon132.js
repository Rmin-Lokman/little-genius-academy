/* Original crayon workshop: drawing techniques and real-life craft tasks with durable IDs and local speech. */
const crayon132limited=id=>id==='crayon12',crayon132memo=new Map();
const crayon132hint='Seret pilihan ke papan lukis atau sentuh pilihan.|Drag a choice onto the drawing board or tap it.';
const crayon132hear='Dengar pilihan|Listen to the choice';
const crayon132good='Syabas! Kamu bijak.|Well done! Great thinking.';
const crayon132retry='Bagus mencuba. Cuba sekali lagi.|Good try. Have another go.';
const crayon132art=(r,kind)=>'<span class="crayon132art crayon132-'+kind+'" aria-hidden="true" data-art="'+r.i+'" data-kind="'+kind+'" style="background-position:'+(2+r.i%5*24)+'% '+(2+Math.floor(r.i/5)*24)+'%"></span>';
const crayon132choice=(r,kind)=>'<span class="crayon132face">'+crayon132art(r,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const crayon132oldPool=pool20;
pool20=function(m){
 if(!crayon132limited(m.id))return crayon132oldPool(m);
 const key=age()+'-'+state.lang;if(crayon132memo.has(key))return crayon132memo.get(key);
 const base=crayon132oldPool(m),fresh=crayon132rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('crayon132','crayon132:'+r.tag,crayon132art(r,'scene'),[r.prompt],[[crayon132choice(r,'right'),[r.answer]],[crayon132choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-2));q.fact20='crayon132:'+r.tag;q.crayon132=r;return q
 });
 const out=base.concat(fresh);if(crayon132memo.size>=6)crayon132memo.delete(crayon132memo.keys().next().value);crayon132memo.set(key,out);return out
};
const crayon132oldBook=book19;
book19=function(m){const d=crayon132oldBook(m);if(!crayon132limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.crayon132)-Number(!!a.crayon132))}};
const crayon132oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.crayon132?a>=q.crayon132.min:crayon132oldAppropriate(m,q,a);
const crayon132oldPrompt=prompt30;prompt30=(m,q)=>q.crayon132?tx9(q.crayon132.prompt):crayon132oldPrompt(m,q);
const crayon132texts=()=>[...new Set([...crayon132rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),crayon132hint,crayon132hear,crayon132good,crayon132retry])];
const crayon132English=new Set(crayon132texts().map(x=>x.split('|')[1]).filter(Boolean)),crayon132oldTexts=texts9;texts9=()=>[...crayon132oldTexts(),...crayon132texts()];
prompts16.crayon132=crayon132hint;
const crayon132start=start9;start9=id=>crayon132limited(id)?begin17(id):crayon132start(id);
const crayon132engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.crayon132;if(!r)return crayon132engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const hint=crayon132hint;
 b.innerHTML='<div class="stage16 crayon132stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="crayon132board"><button type="button" class="crayon132target" data-t="art-workshop" aria-label="'+esc(tx9(r.prompt))+'">'+crayon132art(r,'scene')+'<span class="crayon132replay">'+vIcon9()+'</span><span class="crayon132result" hidden></span><span class="crayon132check" hidden aria-hidden="true">✓</span></button><div class="choices16 crayon132choices">'+opts.map((v,i)=>'<div class="crayon132tile"><button class="answer16 crayon132answer" type="button" data-v="'+i+'">'+v+'</button><button class="crayon132hear" type="button" aria-label="'+esc(tx9(crayon132hear)+': '+tx9(v===q.right?r.answer:r.wrong))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.crayon132stage'),target=root.querySelector('.crayon132target'),buttons=[...root.querySelectorAll('.crayon132answer')],hears=[...root.querySelectorAll('.crayon132hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].onclick=()=>say(words)});
 target.onclick=()=>{if(!alive())return;target.classList.remove('crayon132preview');void target.offsetWidth;target.classList.add('crayon132preview');say([...q.voice,hint])};target.addEventListener('animationend',e=>{if(e.animationName==='crayon132observe')target.classList.remove('crayon132preview')});
 function check(el){
  if(!alive())return true;const v=opts[+el.dataset.v];if(v!==q.right){c.bad([crayon132retry],el);return true}
  locked=true;el.classList.add('yes9');root.classList.add('crayon132complete');const result=target.querySelector('.crayon132result');result.innerHTML=crayon132art(r,'right');result.hidden=false;target.querySelector('.crayon132check').hidden=false;target.classList.add('crayon132paint');target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([crayon132good,r.answer,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='art-workshop',tap:check,drop:check});c.ask(r.display,[...q.voice,hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
