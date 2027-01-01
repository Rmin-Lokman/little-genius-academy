const shape72limited=id=>id==='bentukKenal'||id==='bentukCari',shape72cache=new Map();
const shape72hint='Sentuh atau seret bentuk yang betul.|Tap or drag the correct shape.';
const shape72good='Syabas! Pilihan kamu tepat.|Well done! You chose correctly.';
const shape72retry='Lihat bentuk dan cuba lagi.|Look at the shape and try again.';
const shape72hear='Dengar nama bentuk|Listen to the shape name';
const shape72art=i=>'<span class="shape72art" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const shape72label=id=>shape72forms[id][0];
const shape72symbol=id=>shape72forms[id][1]==='solid'?'<span class="shape72solid">'+shape72art(shape72forms[id][3])+'</span>':'<span class="shape72symbol shape72-'+id+'" aria-hidden="true"></span>';
const shape72choice=id=>'<span class="shape72choice" data-shape="'+id+'">'+shape72symbol(id)+'<b>'+esc(tx9(shape72label(id)))+'</b></span>';
function shape72proof(kind,n,tag){
 const tokens=(part,count=n)=>Array.from({length:count},(_,i)=>'<i class="shape72token '+part+'" style="--token-i:'+i+'"></i>').join('');
 const number='<strong class="shape72digit">'+n+'</strong>';
 let child='';
 switch(kind){
 case 'count': child=number+'<span class="shape72tokens">'+tokens('corner')+'</span>';break;
 case 'sides': child='<span class="shape72tokens sticks">'+tokens('stick')+'</span>'+number;break;
 case 'bars': child='<span class="shape72tokens longshort">'+tokens('stick')+'</span>';break;
 case 'oval': child='<span class="shape72wide"><i></i><i></i></span>';break;
 case 'rays': child='<span class="shape72tokens rays">'+tokens('stick')+'</span>'+number;break;
 case 'lobes': child='<span class="shape72lobes"><i></i><i></i></span>';break;
 case 'curve': child='<span class="shape72curve"></span>';break;
 case 'roll': child='<span class="shape72roll"><i></i><i></i><i></i></span>';break;
 case 'faces': child=number+'<span class="shape72tokens">'+tokens('face')+'</span>';break;
 case 'longbox': child=number+'<span class="shape72tokens">'+tokens('longface')+'</span>';break;
 case 'roundfaces': child='<span class="shape72tokens">'+tokens('round')+'</span>';break;
 case 'apex': child='<span class="shape72apex"><i></i><i></i></span>';break;
 case 'no-flat': child=number+'<span class="shape72curve"></span>';break;
 case 'vertices': child=number+'<span class="shape72tokens">'+tokens('corner')+'</span>';break;
 case 'stack': child='<span class="shape72stack"><i></i><i></i></span>';break;
 case 'sticks': child=number+'<span class="shape72tokens sticks">'+tokens('stick')+'</span>';break;
 case 'netprism': child='<span class="shape72net prismnet"><i></i><i></i><i></i><i></i><i></i></span>';break;
 case 'netpyramid': child='<span class="shape72net pyramidnet"><i></i><i></i><i></i><i></i><i></i></span>';break;
 case 'netcube': child='<span class="shape72net cubenet">'+tokens('netcell',6)+'</span>';break;
 case 'equal-slant': child='<span class="shape72tokens sticks">'+tokens('stick',4)+'</span>';break;
 case 'parallel': child='<span class="shape72parallel p'+n+'"><i></i><i></i>'+ (n===2?'<i></i><i></i>':'')+'</span>';break;
 case 'symmetry': child='<span class="shape72symmetry sym'+n+'"><i></i><i></i>'+(n===4?'<i></i><i></i>':'')+'</span>';break;
 case 'cross': child='<span class="shape72section"><i></i></span>';break;
 case 'units': child='<span class="shape72units"><i>3</i><i>3</i><i>3</i></span>';break;
 }
 return '<span class="shape72proof" data-proof="'+tag+'" data-kind="'+kind+'" aria-hidden="true">'+child+'</span>'
}
function shape72wrong(id,i,a){const keys=Object.keys(shape72forms).filter(x=>x!==id&&shape72forms[x][1]===shape72forms[id][1]&&shape72forms[x][2]<=a);const j=i%keys.length;return [keys[j],keys[(j+1)%keys.length]]}
const shape72oldPool=pool20;
pool20=function(m){
 if(!shape72limited(m.id))return shape72oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(shape72cache.has(key))return shape72cache.get(key);
 const know=m.id==='bentukKenal';let bank=(know?shape72rows:shape72facts).flatMap((r,i)=>{
  let [min,tag,answer,line]=r,opts,art;
  if(min>age())return [];
  if(know){opts=[answer,...shape72wrong(answer,i,age())];art=shape72art(i)}
  else{const [_,__,prompt,right,w1,w2,kind,n]=r;line=prompt;answer=right;opts=[right,w1,w2];art=shape72proof(kind,n,tag)}
  const q=card24('shape72','shape72:'+m.id+':'+tag,art,[line],opts.map(v=>[shape72choice(v),[shape72label(v)]]),Math.max(0,min-2));
  q.shape72={id:m.id,i,min,tag,answer,opts};return [q]
 });
 shape72cache.set(key,bank);return bank
};
const shape72oldPrompt=prompt30;
prompt30=(m,q)=>q.shape72?tx9(q.voice[0]):shape72oldPrompt(m,q);
const shape72oldTexts=texts9;
const shape72texts=()=>[...new Set([...shape72rows.map(x=>x[3]),...shape72facts.map(x=>x[2]),...Object.values(shape72forms).map(x=>x[0]),shape72hint,shape72good,shape72retry,shape72hear])];
texts9=()=>[...shape72oldTexts(),...shape72texts()];
const shape72English=new Set(shape72texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.shape72=shape72hint;
const shape72startBefore=start9;start9=id=>shape72limited(id)?begin17(id):shape72startBefore(id);
const shape72engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.shape72)return shape72engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 shape72stage" data-game="'+q.shape72.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="shape72board"><button class="cue16 shape72target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="shape72check" hidden aria-hidden="true">✓</span></button><div class="choices16 shape72choices" style="--shape-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="shape72tile"><button type="button" class="answer16 shape72answer" data-v="'+i+'">'+s+'</button><button type="button" class="shape72listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.shape72stage'),target=root.querySelector('.shape72target'),buttons=[...root.querySelectorAll('.shape72answer')],hears=[...root.querySelectorAll('.shape72listen')];
 function read(words){if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}}
 target.onclick=()=>read(q.voice);
 buttons.forEach((el,i)=>{let words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(shape72hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words)});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([shape72retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('shape72complete');target.querySelector('.shape72check').hidden=false;saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),shape72good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,shape72hint]);c.demo=()=>[buttons[correct],target]
};
