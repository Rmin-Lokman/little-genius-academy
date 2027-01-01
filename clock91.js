// A tactile analogue clock. The geometry encodes actual times; it is not a
// substitute claim for 500 individually authored 3D illustration assets.
const clock91limited=id=>id==='jam',clock91memo=new Map();
const clock91fmt=n=>((Math.floor(n/60)%12)||12)+':'+String(n%60).padStart(2,'0');
const clock91parse=s=>{const [h,m]=s.split(':').map(Number);return (h%12)*60+m};
const clock91spoken=n=>{
 const h=Math.floor(n/60)%12||12,m=n%60;
 return state.lang==='ms'?['pukul|at',num9(h),...(m?[num9(m),'minit|minutes']:[])]:[num9(h),...(m?[...(m<10?['|oh']:[]),num9(m)]:[])];
};
const clock91SetIntro='Setkan jam pada waktu ini.|Set the clock to this time.';
const clock91Start='Jam menunjukkan|The clock shows';
const clock91Add='Tambah|Move it forward';
const clock91Minutes='minit|minutes';
const clock91New='Tetapkan waktu baharu.|Set the new time.';
const clock91ReadHint='Lihat jarum jam dan pilih jawapan.|Look at the clock hands and choose the answer.';
const clock91SetHint='Pilih jarum, kemudian seret atau sentuh nombor.|Choose a hand, then drag or tap a number.';
const clock91Good='Syabas! Kamu bijak.|Well done! You did it.';
const clock91Retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const clock91SetGood='Jarum menunjukkan waktu yang betul.|The hands show the correct time.';
const clock91Check='Semak jam|Check the clock';
const clock91Hour='Jarum jam|Hour hand',clock91Minute='Jarum minit|Minute hand';
const clock91Hear='Dengar pilihan|Listen to the choice';
const clock91line=(n,d=null)=>d===null?'Setkan jam pada pukul '+clock91fmt(n)+'.|Set the clock to '+clock91fmt(n)+'.':'Jam menunjukkan '+clock91fmt(n)+'. Gerakkan jam '+d+' minit ke hadapan.|The clock shows '+clock91fmt(n)+'. Set it '+d+' minutes later.';
const clock91normalize=n=>(n%720+720)%720;
const clock91timeOptions=n=>[clock91fmt(n)+'|'+clock91fmt(n),clock91fmt(clock91normalize(n+5))+'|'+clock91fmt(clock91normalize(n+5))];
const clock91mathRows=a=>{
 const rows=[],step=a===6?60:a===7?30:5;
 const known=new Set(clock91rows.filter(r=>r[0]<=a).map(r=>r[1]));
 for(let n=0;n<720;n+=step){
  const tag='clock:'+clock91fmt(n);if(known.has(tag))continue;
  rows.push({min:a,tag,mode:'set',line:clock91line(n),target:n,shown:null,labels:clock91timeOptions(n),why:clock91SetGood,kind:'time',voice:()=>[clock91SetIntro,...clock91spoken(n)]})
 }
 if(a>=9)for(let k=0;k<42;k++)for(let j=1;j<=12;j++){
  const start=60+15*k,dur=5*j,target=clock91normalize(start+dur);
  rows.push({min:9,tag:'clock91:add:'+start+'/'+dur,mode:'set',line:clock91line(start,dur),target,shown:start,labels:clock91timeOptions(target),why:clock91SetGood,kind:'addition',start,dur,voice:()=>[clock91Start,...clock91spoken(start),clock91Add,num9(dur),clock91Minutes,clock91New]})
 }
 return rows
};
const clock91handAngles=n=>[(Math.floor(n/60)%12+n%60/60)*30,n%60*6];
function clock91face(n,interactive=false){
 const [h,m]=clock91handAngles(n);
 const numbers=Array.from({length:12},(_,i)=>{const rad=i*Math.PI/6;return '<b class="c91num" style="left:'+(50+39*Math.sin(rad)).toFixed(3)+'%;top:'+(50-39*Math.cos(rad)).toFixed(3)+'%">'+(i||12)+'</b>'}).join('');
 return '<div class="c91dial'+(interactive?' c91adjust':'')+'" data-hour-angle="'+h+'" data-minute-angle="'+m+'" style="--hour:'+h+'deg;--minute:'+m+'deg" aria-hidden="true"><div class="c91tick"></div><div class="c91face"></div>'+numbers+'<i class="c91hand c91h"></i><i class="c91hand c91m"></i><i class="c91pin"></i></div>'
}
// The generated three-quarter cake highlighted one quarter; intentionally
// replace that tile with a mathematically accurate 3/4 diagram.
const clock91art=i=>i===14?'<span class="c91scene c91threeQuarter" data-art="14" aria-hidden="true"><i></i></span>':'<span class="c91scene" data-art="'+i+'" aria-hidden="true" style="background-image:url(./clock91-scenes-'+(i<16?'a':'b')+'.webp);background-position:'+((i%16)%4*100/3)+'% '+(Math.floor((i%16)/4)*100/3)+'%"></span>';
let clock91Preload=null;
function clock91warm(){
 if(typeof warm92Start==='function'){warm92Start('jam');return}
 if(quality15||clock91Preload||typeof Image==='undefined')return;
 clock91Preload=['./clock91-scenes-a.webp','./clock91-scenes-b.webp'].map(src=>{const img=new Image();img.src=src;img.decode?.().catch(()=>{});return img})
}
const clock91warmMenu=warmMenu17;warmMenu17=function(cat){clock91warmMenu(cat);if(cat==='num')clock91warm()};
const clock91labelText=s=>s.split('|')[0];
const clock91optionVoice=s=>/^\d{1,2}:\d{2}$/.test(clock91labelText(s))?clock91spoken(clock91parse(clock91labelText(s))):[s];
const clock91option=s=>['<span class="c91choiceText">'+esc(tx9(s))+'</span>',clock91optionVoice(s)];
const clock91initial=r=>r.shown!==null&&r.shown!==r.target?r.shown:r.target===0?60:0;
const clock91prevPool=pool20;
pool20=function(m){
 if(!clock91limited(m.id))return clock91prevPool(m);
 const a=age(),key=a+'-'+state.lang;if(clock91memo.has(key))return clock91memo.get(key);
 const rows=clock91rows.map(([min,tag,mode,line,target,shown,labels,why],art)=>({min,tag,mode,line,target,shown,labels,why,art,kind:'applied',voice:()=>[line]})).filter(r=>r.min<=a);
 rows.push(...clock91mathRows(a));
 const bank=rows.map(r=>{
  const initial=r.mode==='set'?clock91initial(r):r.shown;
  const cue='<span class="c91audit" data-task="'+esc(r.tag)+'">'+(r.kind==='applied'?clock91art(r.art):'')+clock91face(initial,r.mode==='set')+(r.kind==='addition'?'<span class="c91ticket">'+clock91fmt(r.start)+' + '+r.dur+' '+esc(tx9(clock91Minutes))+'</span>':'')+'</span>';
  const q=card24('clock91',r.tag,cue,r.voice(),r.labels.map(clock91option),Math.max(0,r.min-6));
  q.clock91={...r,initial};return q
 });
 if(clock91memo.size>=4)clock91memo.delete(clock91memo.keys().next().value);
 clock91memo.set(key,bank);return bank
};
const clock91beforeBook=book19;
book19=function(m){const d=clock91beforeBook(m);if(clock91limited(m.id))d.bank16.sort((a,b)=>Number(b.clock91?.kind==='applied')-Number(a.clock91?.kind==='applied'));return d};
const clock91beforePrompt=prompt30;prompt30=(m,q)=>q.clock91?tx9(q.clock91.line):clock91beforePrompt(m,q);
const clock91oldTexts=texts9;
const clock91texts=()=>[...new Set([...clock91rows.flatMap(r=>[r[3],...r[6],r[7]]),clock91SetIntro,clock91Start,clock91Add,clock91Minutes,clock91New,clock91ReadHint,clock91SetHint,clock91Good,clock91Retry,clock91SetGood,clock91Check,clock91Hour,clock91Minute,clock91Hear,'pukul|at','|oh',...Array.from({length:61},(_,i)=>num9(i))])];
texts9=()=>[...clock91oldTexts(),...clock91texts()];
const clock91English=new Set(clock91texts().map(s=>s.split('|')[1]).filter(Boolean));
prompts16.clock91=clock91ReadHint;
const clock91oldStart=start9;start9=id=>{if(clock91limited(id)){clock91warm();return begin17(id)}return clock91oldStart(id)};
const clock91beforeEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.clock91)return clock91beforeEngine(b,c,g);
 const r=q.clock91,set=r.mode==='set',hint=set?clock91SetHint:clock91ReadHint;
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;let locked=false,cur=r.initial,hand='hour',drag=null;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;
 const action=set?'<div class="c91hands"><button type="button" data-hand="hour" aria-pressed="true"><i class="c91color hour"></i>'+esc(tx9(clock91Hour))+'</button><button type="button" data-hand="minute" aria-pressed="false"><i class="c91color minute"></i>'+esc(tx9(clock91Minute))+'</button></div><div class="c91picker" role="group" aria-label="'+esc(tx9(clock91Hour))+'">'+Array.from({length:12},(_,i)=>'<button type="button" data-pos="'+i+'">'+(i||12)+'</button>').join('')+'</div><div class="c91steps"><button type="button" data-step="-1" aria-label="'+esc(tx9('Undur|Back'))+'">−</button><button type="button" data-step="1" aria-label="'+esc(tx9('Maju|Forward'))+'">+</button></div><button type="button" class="answer16 c91confirm">'+esc(tx9(clock91Check))+'</button>':opts.map((s,i)=>'<div class="c91tile"><button type="button" class="answer16 c91answer" data-v="'+i+'">'+s+'</button><button type="button" class="c91listen">'+vIcon9()+'</button></div>').join('');
 b.innerHTML='<div class="stage16 c91stage" data-mode="'+r.mode+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="c91board"><div class="c91clockbox">'+(r.kind==='addition'?'<div class="c91ticket">'+clock91fmt(r.start)+' <b>+</b> '+r.dur+' '+esc(tx9(clock91Minutes))+'</div>':'')+(r.kind==='applied'?'<div class="c91modelPair">'+clock91art(r.art)+clock91face(cur,set)+'</div>':clock91face(cur,set))+(set?'<output class="c91readout" aria-live="polite">'+clock91fmt(cur)+'</output>':'')+'</div><div class="choices16 c91choices">'+action+'</div></div></div>';
 const root=b.querySelector('.c91stage'),dial=root.querySelector('.c91dial'),can=()=>!locked&&!busy9&&c.alive()&&game===g;
 const speak=(words,el)=>{if(!can()||!voiceOn9())return;el?.classList.add('speaking42');wait9();Promise.resolve(say9(words)).finally(()=>el?.classList.remove('speaking42'))};
 function success(el){if(!can())return true;locked=true;root.classList.add('c91complete');el.classList.add('hit16');saveCard17(g,q);g.at16++;
  const tail=r.kind==='applied'?[r.why,clock91Good]:[clock91Good];c.good([...(set?clock91spoken(r.target):option17(q,q.right)),...tail]);return true}
 if(set){
  const readout=root.querySelector('.c91readout'),picker=root.querySelector('.c91picker'),picks=[...picker.querySelectorAll('button')],modes=[...root.querySelectorAll('[data-hand]')],steps=[...root.querySelectorAll('[data-step]')],check=root.querySelector('.c91confirm');
  prepareAudio17(check,[clock91Check]);
  const repaint=()=>{const [h,m]=clock91handAngles(cur);dial.style.setProperty('--hour',h+'deg');dial.style.setProperty('--minute',m+'deg');dial.dataset.hourAngle=h;dial.dataset.minuteAngle=m;readout.textContent=clock91fmt(cur);
   const selected=hand==='hour'?Math.floor(cur/60):Math.round((cur%60)/5)%12;
   for(const [i,el] of picks.entries()){el.textContent=hand==='hour'?(i||12):String(i*5).padStart(2,'0');el.setAttribute('aria-pressed',String(i===selected));el.setAttribute('aria-label',tx9(hand==='hour'?num9(i||12):num9(i*5)));}
   for(const el of modes)el.setAttribute('aria-pressed',String(el.dataset.hand===hand));picker.setAttribute('aria-label',tx9(hand==='hour'?clock91Hour:clock91Minute))
  };
  function choose(i){if(!can())return;cur=hand==='hour'?i*60+cur%60:Math.floor(cur/60)*60+i*5;repaint()}
  for(const el of modes)el.onclick=()=>{if(can()){hand=el.dataset.hand;repaint()}};
  picks.forEach((el,i)=>el.onclick=()=>choose(i));
  steps.forEach(el=>el.onclick=()=>{const i=hand==='hour'?Math.floor(cur/60):Math.round((cur%60)/5)%12;choose((i+Number(el.dataset.step)+12)%12)});
  function pointer(e){const rect=dial.getBoundingClientRect(),dx=e.clientX-(rect.left+rect.width/2),dy=e.clientY-(rect.top+rect.height/2);if(Math.hypot(dx,dy)<rect.width*.09)return;const i=Math.round((Math.atan2(dx,-dy)*180/Math.PI+360)%360/30)%12;choose(i)}
  dial.onpointerdown=e=>{if(!can())return;e.preventDefault();drag=e.pointerId;try{dial.setPointerCapture(drag)}catch{}pointer(e)};
  dial.onpointermove=e=>{if(drag===e.pointerId)pointer(e)};
  dial.onpointerup=e=>{if(drag===e.pointerId){pointer(e);drag=null}};
  dial.onpointercancel=()=>drag=null;
  check.onclick=()=>{if(!can())return;if(cur!==r.target){c.bad([clock91Retry],check);return}success(check)};
  c.demo=()=>{const h=Math.floor(cur/60),th=Math.floor(r.target/60),m=cur%60,tm=r.target%60;
   const move=(from,to)=>picker.getBoundingClientRect().width? picks[to]:steps[(to-from+12)%12<=6?1:0];
   if(h!==th)return [hand==='hour'?move(h,th):modes[0]];
   if(m!==tm)return [hand==='minute'?move(m/5,tm/5):modes[1]];
   return [check]
  };repaint()
 }else{
  const answers=[...root.querySelectorAll('.c91answer')],hears=[...root.querySelectorAll('.c91listen')];
  answers.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);hears[i].setAttribute('aria-label',tx9(clock91Hear)+': '+el.textContent);hears[i].onclick=()=>speak(words,hears[i]);el.onclick=()=>{if(!can())return;if(i!==correct){c.bad([clock91Retry],el);return}success(el)}});
  c.demo=()=>[answers[correct]]
 }
 c.ask(r.line,[...q.voice,hint])
};
