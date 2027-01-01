const ride114limited=id=>id==='rideAsing',ride114memo=new Map();
const ride114labels=['Darat|Land','Air|Water','Udara|Air'];
const ride114hint='Seret kenderaan ke tempat yang betul atau sentuh pilihan.|Drag the vehicle to the right place or tap a choice.';
const ride114good='Syabas! Kamu bijak.|Well done! You did it.';
const ride114retry='Bagus mencuba! Lihat kenderaan dan cuba lagi.|Good try! Look at the vehicle and try again.';
const ride114hear='Dengar pilihan|Listen to the choice';
const ride114vehicle=i=>'<span class="ride114vehicle" data-ride-i="'+i+'" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></span>';
const ride114dest=(m,i)=>{const r=ride114rows[i],v=m===r.medium?r.variant:i%3;return '<span class="ride114destination '+(m===0&&v===3?'ride114rail':'')+'" data-medium="'+m+'" aria-hidden="true" style="background-position:'+(v%3*50)+'% '+(m*50)+'%"></span>'};
const ride114choice=(m,i)=>'<span class="ride114choice">'+ride114dest(m,i)+'<b>'+esc(tx9(ride114labels[m]))+'</b></span>';
const ride114prior=pool20;
pool20=function(m){
 if(!ride114limited(m.id))return ride114prior(m);
 const key=age()+'-'+state.lang;if(ride114memo.has(key))return ride114memo.get(key);
 const rows=ride114rows.map((r,i)=>({r,i})).filter(({r})=>r.min<=age()).map(({r,i})=>{
  const wrong=[0,1,2].filter(x=>x!==r.medium);
  const ids=[r.medium,...(age()<5?[wrong[i%2]]:wrong)];
  const q=card24('ride114','ride114:'+r.tag,ride114vehicle(i),[r.prompt],ids.map(k=>[ride114choice(k,i),[ride114labels[k]]]),r.min-3);
  q.fact20='ride114:'+r.tag;q.ride114={...r,i,ids};return q
 });
 ride114memo.set(key,rows);return rows
};
const ride114oldAppropriate=appropriate34;
appropriate34=(m,q,a)=>q.ride114?a>=q.ride114.min:ride114oldAppropriate(m,q,a);
const ride114oldPrompt=prompt30;
prompt30=(m,q)=>q.ride114?tx9(q.ride114.display):ride114oldPrompt(m,q);
const ride114texts=()=>[...new Set([...ride114rows.flatMap(r=>[r.name,r.prompt,r.display,r.why]),...ride114labels,ride114hint,ride114good,ride114retry,ride114hear])];
const ride114English=new Set(ride114texts().map(x=>x.split('|')[1]));
const ride114oldTexts=texts9;texts9=()=>[...ride114oldTexts(),...ride114texts()];
prompts16.ride114=ride114hint;
const ride114oldStart=start9;start9=id=>ride114limited(id)?begin17(id):ride114oldStart(id);
const ride114oldChoices=choices17;choices17=function(q,g){return q.ride114?(g.lastChoices17=mix9(q.opts.slice())):ride114oldChoices(q,g)};
const ride114engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.ride114;if(!r)return ride114engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),right=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 ride114stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="ride114board"><div class="ride114sourceTile"><button type="button" class="ride114source" data-v="vehicle" aria-label="'+esc(tx9(r.name))+'">'+q.cue+'<b>'+esc(tx9(r.name))+'</b></button><button type="button" class="ride114hear ride114hearSource">'+vIcon9()+'</button></div><div class="choices16 ride114choices" data-count="'+opts.length+'">'+opts.map((s,i)=>'<div class="ride114tile"><button type="button" data-t="'+i+'" class="answer16 ride114answer">'+s+'<span class="ride114arrival" hidden aria-hidden="true"></span></button><button type="button" class="ride114hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.ride114stage'),source=root.querySelector('.ride114source'),sourceHear=root.querySelector('.ride114hearSource'),buttons=[...root.querySelectorAll('.ride114answer')],speakers=[...root.querySelectorAll('.ride114tile .ride114hear')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 async function listen(words,el){if(!can()||!voiceOn9())return;el.classList.add('speaking42');wait9();await say9(words);el.classList.remove('speaking42')}
 sourceHear.setAttribute('aria-label',tx9(ride114hear)+': '+tx9(r.name));sourceHear.onclick=()=>listen([r.name],sourceHear);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);el.setAttribute('aria-label',tx9(words[0]));prepareAudio17(el,words);speakers[i].setAttribute('aria-label',tx9(ride114hear)+': '+tx9(words[0]));speakers[i].onclick=()=>listen(words,speakers[i]);el.onclick=e=>{e.stopPropagation();check(el)}});
 function check(el){
  if(!can())return true;
  if(+el.dataset.t!==right){c.bad([ride114retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('ride114done');const arrival=el.querySelector('.ride114arrival');arrival.innerHTML=ride114vehicle(r.i);arrival.hidden=false;source.classList.remove('sel9');el.setAttribute('aria-label',tx9(r.why));saveCard17(g,q);g.at16++;c.good([ride114good,...option17(q,q.right),r.why]);return true
 }
 dnd9(root,{name:()=>[r.name],drop:(a,t)=>check(t)});
 c.ask(r.display,[r.prompt,ride114hint]);c.demo=()=>[buttons[right]]
};

const ride114fit=fitBoard29;fitBoard29=function(){const page=document.querySelector('.play9.quest18'),board=page?.querySelector('.board9'),stage=board?.querySelector('.ride114stage');if(!stage)return ride114fit();board.style.zoom='';page.classList.remove('fit29','compact29');stage.style.removeProperty('--scale29');board.style.removeProperty('--height29')};
