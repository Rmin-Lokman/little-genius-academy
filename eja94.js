const eja94hint='Susun huruf dari kiri ke kanan.|Put the letters in order from left to right.';
const eja94good='Syabas! Ejaan kamu tepat.|Well done! You spelt it correctly.';
const eja94retry='Bagus mencuba. Cuba huruf yang seterusnya.|Good try. Choose the next letter.';
const eja94hear='Dengar perkataan|Listen to the word';
const eja94rowsByLanguage={ms:new Map(eja94rows.map((r,i)=>[r[0],i])),en:new Map(eja94rows.map((r,i)=>[r[1],i]))};
const eja94memo=new WeakMap();
const eja94oldPool=pool20;
pool20=function(m){
 const bank=eja94oldPool(m);if(m.id!=='eja')return bank;
 const lang=state.lang==='en'?'en':'ms',key=lang+'-'+age();
 let cache=eja94memo.get(bank);if(!cache){cache=new Map();eja94memo.set(bank,cache)}
 if(cache.has(key))return cache.get(key);
 const next=bank.map(q=>{const i=eja94rowsByLanguage[lang].get(q.word20),r=eja94rows[i];if(!r||r[2]>age())return q;
  return {...q,eja94:{i,min:r[2],clue:r[3]+'|'+r[4],word:r[lang==='ms'?0:1],art:r[5]}}
 });cache.set(key,next);return next
};
const eja94oldPrompt=prompt30;
prompt30=(m,q)=>q.eja94?tx9(q.eja94.clue):eja94oldPrompt(m,q);
const eja94texts=()=>[...new Set([...eja94rows.map(r=>r[3]+'|'+r[4]),eja94hint,eja94good,eja94retry,eja94hear])];
const eja94English=new Set(eja94texts().map(x=>x.split('|')[1]).filter(Boolean));
const eja94oldTexts=texts9;
texts9=()=>[...eja94oldTexts(),...eja94texts()];
const eja94art=i=>'<span class="eja94art" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const eja94oldEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(g.id!=='eja'||!q?.eja94)return eja94oldEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 const letters=Array.from(q.word20.toUpperCase()),help=age()<7||!voiceOn9();
 let at=0,locked=false,pack=mix9(letters);if(pack.join('')===letters.join(''))pack.push(pack.shift());
 const picture=q.eja94.art!==null?eja94art(q.eja94.art):q.pic20==null?friend17(avatar17(),'speaker20'):pic9(q.pic20);
 g.current17=q;b.dataset.kind='spell20';
 b.innerHTML='<div class="stage16 eja94stage" data-game="eja">'+(g.single17?'<div class="meter16">'+showCount17(g,q,{})+'</div>':'')+
 '<button class="sayWord20 eja94scene" type="button" aria-label="'+esc(tx9(eja94hear))+'">'+picture+'<i class="play18">'+vIcon9()+'</i><span class="eja94check" hidden aria-hidden="true">✓</span></button>'+
 '<div class="eja94work"><div class="letters20 eja94slots" style="--length:'+letters.length+'">'+letters.map((x,i)=>'<span data-t="'+i+'">'+(help?x:'')+'</span>').join('')+'</div>'+
 '<div class="choices16 keys20 eja94keys">'+pack.map((x,i)=>'<button type="button" class="answer16" data-v="'+i+'">'+x+'</button>').join('')+'</div></div></div>';
 const root=b.querySelector('.eja94stage'),cells=[...root.querySelectorAll('[data-t]')],buttons=[...root.querySelectorAll('[data-v]')],scene=root.querySelector('.eja94scene');
 cells[0].classList.add('next20');
 for(const el of buttons)prepareAudio17(el,[nm9(LETTERS9[el.textContent.charCodeAt(0)-65])]);
 scene.onclick=()=>{if(!locked&&!busy9&&c.alive())say9(q.voice)};
 const target=()=>buttons.find(el=>!el.disabled&&el.textContent===letters[at]);
 c.demo=()=>locked?null:[target(),cells[at]];
 function check(el){
  if(busy9||locked||!c.alive()||el.disabled||g!==game)return true;
  if(el.textContent!==letters[at]){c.bad([eja94retry],el);return true}
  el.disabled=true;el.classList.add('placed20');
  const cell=cells[at++];cell.className='in20';cell.textContent=el.textContent;
  if(at===letters.length){
   locked=true;root.classList.add('eja94complete');scene.querySelector('.eja94check').hidden=false;
   saveCard17({single17:true,id:'eja',meta16:catalog16.find(x=>x.id==='eja')},q);
   if(g.single17)g.at16++;c.good([...q.voice,eja94good])
  }else{cells[at].classList.add('next20');ding9(true);say9(el.hear17);wait9()}
  return true
 }
 dnd9(root,{tap:check,drop:check,can:(el,cell)=>cell===cells[at]});
 c.ask(q.eja94.clue,[q.eja94.clue,...q.voice,eja94hint])
};
