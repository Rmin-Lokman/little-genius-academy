// Real measuring activity: every canonical task has distinct operation and numeric quantities.
// Small ages work with countable cups. Metric questions start at age 8.
const jar76limited=id=>id==='balang',jar76cache=new Map();
const jar76verbs={
 fill:['Isi hingga tanda sasaran.|Fill to the target mark.','Sekarang|Now','Sasaran|Target','Berapa perlu ditambah?|How much should you add?'],
 remove:['Kurangkan hingga tanda sasaran.|Lower to the target mark.','Sekarang|Now','Sasaran|Target','Berapa perlu dikeluarkan?|How much should you remove?'],
 total:['Gabungkan air daripada dua balang.|Combine the water from both jars.','Balang pertama|First jar','Balang kedua|Second jar','Berapa jumlahnya?|How much is there altogether?']
};
const jar76hint='Sentuh sukatan atau seret cawan ke balang.|Tap a measure or drag the cup to the jar.';
const jar76retry='Cuba lagi. Periksa paras air dan nombor.|Try again. Check the water level and numbers.';
const jar76good='Syabas! Sukatan kamu tepat.|Well done! Your measurement is correct.';
const jar76now='Paras air|Water level',jar76goal='Sasaran|Target';
const jar76unit=(n,u)=>u==='ml'?'mililiter|millilitres':n===1?'cawan|cup':'cawan|cups';
const jar76disp=(n,u)=>n+' '+(u==='ml'?'ml':tx9(jar76unit(n,u)));
const jar76words=(n,u)=>[num9(n),jar76unit(n,u)];
const jar76threshold=n=>n<=3?3:n<=5?4:n<=10?5:n<=20?6:7;
const jar76tasks=[];
for(let y=1;y<=35;y++)for(let x=0;x<y;x++){
 jar76tasks.push({op:'fill',x,y,answer:y-x,min:jar76threshold(y),unit:'cup'});
 // Removal and combining start when children can understand the operation.
 jar76tasks.push({op:'remove',x:y,y:x,answer:y-x,min:Math.max(4,jar76threshold(y)),unit:'cup'});
}
for(let x=1;x<=17;x++)for(let y=x;y+x<=35;y++)jar76tasks.push({op:'total',x,y,answer:x+y,min:Math.max(4,jar76threshold(x+y)),unit:'cup'});
for(let y=10;y<=100;y+=10)for(let x=0;x<y;x+=10){
 jar76tasks.push({op:'fill',x,y,answer:y-x,min:8,unit:'ml'});
 jar76tasks.push({op:'remove',x:y,y:x,answer:y-x,min:8,unit:'ml'});
}
for(let x=10;x<=50;x+=10)for(let y=x;x+y<=100;y+=10)jar76tasks.push({op:'total',x,y,answer:x+y,min:8,unit:'ml'});
const jar76id=r=>'jar76:'+r.unit+':'+r.op+':'+r.x+':'+r.y;
function jar76cap(r){let max=r.op==='total'?r.answer:Math.max(r.x,r.y);return r.unit==='ml'?100:max<=3?3:max<=5?5:max<=10?10:max<=20?20:35}
function jar76opts(r){
 const step=r.unit==='ml'?10:1,cap=jar76cap(r),a=r.answer;
 return [a,...[a-step,a+step,a-2*step,a+2*step,0,cap].filter((n,i,arr)=>n>=0&&n<=cap&&n!==a&&arr.indexOf(n)===i).slice(0,2)]
}
const jar76pct=(v,cap)=>Math.round(v/cap*10000)/100;
function jar76measure(n,u,cap,goal=null){
 const dots=cap<=5?Array.from({length:cap},(_,i)=>'<i class="jar76mark" style="--mark:'+jar76pct(i+1,cap)+'%"></i>').join(''):'';
 return '<span class="jar76measure" style="--level:'+jar76pct(n,cap)+'%;--goal:'+(goal===null?0:jar76pct(goal,cap))+'%"><span class="jar76rim"></span><span class="jar76glass"><i class="jar76water"></i><i class="jar76shine"></i>'+dots+(goal===null?'':'<i class="jar76line"></i>')+'</span><span class="jar76base"></span></span>'
}
const jar76label=(n,u)=>'<b class="jar76num">'+esc(jar76disp(n,u))+'</b>';
function jar76cue(r){
 const cap=jar76cap(r);
 if(r.op==='total')return '<span class="jar76twins"><span class="jar76vessel">'+jar76measure(r.x,r.unit,cap)+jar76label(r.x,r.unit)+'</span><strong class="jar76plus" aria-hidden="true">+</strong><span class="jar76vessel">'+jar76measure(r.y,r.unit,cap)+jar76label(r.y,r.unit)+'</span></span>';
 return '<span class="jar76single"><span class="jar76vessel">'+jar76measure(r.x,r.unit,cap,r.y)+jar76label(r.x,r.unit)+'</span><span class="jar76goal"><span>'+esc(tx9(jar76goal))+'</span>'+jar76label(r.y,r.unit)+'</span></span>'
}
function jar76choice(v,r){
 return '<span class="jar76choice" data-volume="'+v+'">'+jar76measure(v,r.unit,jar76cap(r))+jar76label(v,r.unit)+'</span>'
}
function jar76prompt(r){
 const a=jar76verbs[r.op],x=jar76disp(r.x,r.unit),y=jar76disp(r.y,r.unit);
 return tx9(a[0])+' '+tx9(a[1])+': '+x+'. '+tx9(a[2])+': '+y+'.'
}
function jar76voice(r){const a=jar76verbs[r.op];return [a[0],a[1],...jar76words(r.x,r.unit),a[2],...jar76words(r.y,r.unit),a[3]]}
const jar76oldPool=pool20;
pool20=function(m){
 if(!jar76limited(m.id))return jar76oldPool(m);
 const a=age(),key=a+'-'+state.lang;if(jar76cache.has(key))return jar76cache.get(key);
 const base=jar76oldPool(m),next=jar76tasks.filter(r=>r.min<=a).map(r=>{
  const vals=jar76opts(r);const q=card24('jar76',jar76id(r),jar76cue(r),jar76voice(r),vals.map(v=>[jar76choice(v,r),jar76words(v,r.unit)]),Math.max(0,r.min-2));
  q.jar76={...r,cap:jar76cap(r),vals};return q
 });const result=base.concat(next);jar76cache.set(key,result);if(jar76cache.size>3)jar76cache.delete(jar76cache.keys().next().value);return result
};
const jar76oldBook=book19;
book19=function(m){const r=jar76oldBook(m);if(jar76limited(m.id))r.bank16.sort((a,b)=>Number(!!b.jar76)-Number(!!a.jar76));return r};
const jar76oldPrompt=prompt30;
prompt30=(m,q)=>q.jar76?jar76prompt(q.jar76):jar76oldPrompt(m,q);
const jar76oldTexts=texts9;
const jar76texts=()=>[...new Set([...Object.values(jar76verbs).flat(),jar76hint,jar76retry,jar76good,jar76now,jar76goal,'cawan|cup','cawan|cups','mililiter|millilitres'])];
texts9=()=>[...jar76oldTexts(),...jar76texts()];
const jar76English=new Set(jar76texts().map(x=>x.split('|')[1]));
prompts16.jar76=jar76hint;
const jar76priorStart=start9;start9=id=>jar76limited(id)?begin17(id):jar76priorStart(id);
const jar76priorEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.jar76)return jar76priorEngine(b,c,g);
 const r=q.jar76,opts=choices17(q,g),correct=opts.indexOf(q.right);if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;g.lastChoices17=opts;b.dataset.kind=q.type;let locked=false;
 b.innerHTML='<div class="stage16 jar76stage" data-mode="'+r.op+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="jar76board"><button class="cue16 jar76target" type="button" data-t="jar" aria-label="'+esc(jar76prompt(r))+'">'+q.cue+'<span class="jar76tick" hidden>✓</span><span class="jar76pour" aria-hidden="true"></span></button><div class="choices16 jar76choices" style="--jar-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="jar76tile"><button type="button" class="answer16 jar76answer" data-v="'+i+'">'+s+'</button><button type="button" class="jar76hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.jar76stage'),target=root.querySelector('.jar76target'),buttons=[...root.querySelectorAll('.jar76answer')],hear=[...root.querySelectorAll('.jar76hear')];
 function listen(words){if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}}
 target.onclick=()=>listen(q.voice);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);let name=words.map(tx9).join(' ');el.setAttribute('aria-label',name);hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+name);hear[i].onclick=()=>listen(words)});
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([jar76retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('jar76complete');target.querySelector('.jar76tick').hidden=false;
  const jars=[...target.querySelectorAll('.jar76measure')],labels=[...target.querySelectorAll('.jar76vessel .jar76num')];
  let final=r.op==='total'?r.answer:r.y;
  jars[0].style.setProperty('--level',jar76pct(final,r.cap)+'%');labels[0].textContent=jar76disp(final,r.unit);
  if(r.op==='total'){jars[1].style.setProperty('--level','0%');labels[1].textContent=jar76disp(0,r.unit)}
  saveCard17(g,q);g.at16++;c.good([...jar76words(r.answer,r.unit),jar76good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(jar76prompt(r),[...q.voice,jar76hint]);c.demo=()=>[buttons[correct],target]
};
