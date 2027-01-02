/* Original Malaysian lantern-festival discovery board: independent scenes, local speech, durable card IDs. */
const lantern127limited=id=>id==='tanglung',lantern127memo=new Map();
const lantern127hint='Sentuh atau seret pilihan ke gambar.|Tap or drag your choice to the picture.';
const lantern127hear='Dengar pilihan|Listen to the choice';
const lantern127good='Syabas! Pilihan yang bijak.|Well done! A clever choice.';
const lantern127retry='Bagus mencuba. Cuba sekali lagi.|Good try. Have another go.';
const lantern127art=(r,kind)=>'<span class="lantern127art lantern127-'+kind+'" aria-hidden="true" data-art="'+r.i+'" data-kind="'+kind+'" style="background-position:'+(r.i%5*25)+'% '+(Math.floor(r.i/5)*25)+'%"></span>';
const lantern127choice=(r,kind)=>'<span class="lantern127face">'+lantern127art(r,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const lantern127oldPool=pool20;
pool20=function(m){
 if(!lantern127limited(m.id))return lantern127oldPool(m);
 const key=age()+'-'+state.lang;if(lantern127memo.has(key))return lantern127memo.get(key);
 const base=lantern127oldPool(m),fresh=lantern127rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('lantern127','lantern127:'+r.tag,lantern127art(r,'scene'),[r.prompt],[[lantern127choice(r,'right'),[r.answer]],[lantern127choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-2));q.fact20='lantern127:'+r.tag;q.lantern127=r;return q
 });
 const out=base.concat(fresh);if(lantern127memo.size>=6)lantern127memo.delete(lantern127memo.keys().next().value);lantern127memo.set(key,out);return out
};
const lantern127oldBook=book19;
book19=function(m){const d=lantern127oldBook(m);if(!lantern127limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.lantern127)-Number(!!a.lantern127))}};
const lantern127oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.lantern127?a>=q.lantern127.min:lantern127oldAppropriate(m,q,a);
const lantern127oldPrompt=prompt30;prompt30=(m,q)=>q.lantern127?tx9(q.lantern127.prompt):lantern127oldPrompt(m,q);
const lantern127texts=()=>[...new Set([...lantern127rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),lantern127hint,lantern127hear,lantern127good,lantern127retry])];
const lantern127English=new Set(lantern127texts().map(x=>x.split('|')[1]).filter(Boolean)),lantern127oldTexts=texts9;texts9=()=>[...lantern127oldTexts(),...lantern127texts()];
prompts16.lantern127=lantern127hint;
const lantern127start=start9;start9=id=>lantern127limited(id)?begin17(id):lantern127start(id);
const lantern127engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.lantern127;if(!r)return lantern127engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const hint=lantern127hint;
 b.innerHTML='<div class="stage16 lantern127stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="lantern127board"><button type="button" class="lantern127target" data-t="discovery" aria-label="'+esc(tx9(r.prompt))+'">'+lantern127art(r,'scene')+'<span class="lantern127replay">'+vIcon9()+'</span><span class="lantern127result" hidden></span><span class="lantern127check" hidden aria-hidden="true">✓</span></button><div class="choices16 lantern127choices">'+opts.map((v,i)=>'<div class="lantern127tile"><button class="answer16 lantern127answer" type="button" data-v="'+i+'">'+v+'</button><button class="lantern127hear" type="button" aria-label="'+esc(tx9(lantern127hear)+': '+tx9(v===q.right?r.answer:r.wrong))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.lantern127stage'),target=root.querySelector('.lantern127target'),buttons=[...root.querySelectorAll('.lantern127answer')],hears=[...root.querySelectorAll('.lantern127hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].onclick=()=>say(words)});
 target.onclick=()=>{if(!alive())return;say([...q.voice,hint])};
 function check(el){
  if(!alive())return true;const v=opts[+el.dataset.v];if(v!==q.right){c.bad([lantern127retry],el);return true}
  locked=true;el.classList.add('yes9');root.classList.add('lantern127complete');const result=target.querySelector('.lantern127result');result.innerHTML=lantern127art(r,'right');result.hidden=false;target.querySelector('.lantern127check').hidden=false;target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([lantern127good,r.answer,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='discovery',tap:check,drop:check});c.ask(r.display,[...q.voice,hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
