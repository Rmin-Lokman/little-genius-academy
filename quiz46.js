// Individually reviewed astronomy observations. One fact and scene per item.
Object.assign(bundle23,audioQuiz46);
prompts16.quiz46='Pilih jawapan.|Choose the answer.';
const quiz46before=pool20,quiz46memo=new WeakMap();
const quiz46art=i=>'<i class="quiz46art" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
pool20=function(m){
 const base=quiz46before(m);if(m.id!=='planetKuiz')return base;
 let memo=quiz46memo.get(base);if(!memo){memo=new Map();quiz46memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const add=quiz46rows.filter(r=>r[0]<=age()).map(([min,i,key,prompt,...opts])=>{
  const q=card24('quiz46','quiz46:'+key,'<span class="quiz46scene">'+quiz46art(i)+'</span>',[prompt],opts.map(label=>['<b class="quiz46label">'+esc(tx9(label))+'</b>',[label]]),Math.max(0,min-5));
  q.quiz46={min,i,key};return q
 });
 const result=base.concat(add);memo.set(key,result);return result
};
const quiz46book=book19;
book19=function(m){
 const result=quiz46book(m);
 if(m.id==='planetKuiz')result.bank16.sort((a,b)=>Number(!!b.quiz46)-Number(!!a.quiz46));
 return result
};
const quiz46prompt=prompt30;
prompt30=function(m,q){return q.quiz46?tx9(q.voice[0]):quiz46prompt(m,q)};
const quiz46engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.quiz46)return quiz46engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);
 let locked=false;
 b.innerHTML='<div class="stage16 quiz46stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="quiz46board"><button class="cue16 quiz46observe" type="button" aria-label="'+T('Lihat gambar dari dekat','Take a closer look')+'">'+q.cue+'<span aria-hidden="true">🔍</span></button><div class="choices16 quiz46rows">'+opts.map((s,i)=>'<div class="quiz46row"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="quiz46hear" data-hear="'+i+'">'+vIcon9()+'</button></div>').join('')+'</div></div><div class="quiz46zoom" hidden><section role="dialog" aria-modal="true" aria-label="'+T('Lihat gambar','Look at the picture')+'">'+quiz46art(q.quiz46.i)+'<button class="quiz46close">'+T('Tutup','Close')+' ×</button></section></div></div>';
 const root=b.querySelector('.quiz46stage'),observe=root.querySelector('.quiz46observe'),zoom=root.querySelector('.quiz46zoom'),close=zoom.querySelector('.quiz46close'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.quiz46hear')];
 const closeZoom=()=>{zoom.hidden=true;observe.focus()};
 observe.onclick=()=>{if(c.alive()&&game===g&&!locked){zoom.hidden=false;close.focus();wait9()}};
 close.onclick=closeZoom;zoom.onclick=e=>{if(e.target===zoom)closeZoom()};zoom.onkeydown=e=>{if(e.key==='Escape')closeZoom()};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);
  el.setAttribute('aria-label',tx9(words[0]));prepareAudio17(el,words);
  speakers[i].setAttribute('aria-label',T('Dengar: ','Hear: ')+tx9(words[0]));
  speakers[i].onclick=async()=>{
   if(locked||!c.alive()||game!==g)return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   speakers.forEach(x=>x.classList.remove('speaking42'));speakers[i].classList.add('speaking42');wait9();await say9(words);speakers[i].classList.remove('speaking42')
  };
  el.onclick=()=>{
   if(locked||busy9||!c.alive()||game!==g)return;
   if(i!==correct){c.bad([],el);return}
   locked=true;el.classList.add('hit16');observe.classList.add('quiz46found');saveCard17(g,q);g.at16++;c.good(words)
  }
 });
 c.ask(q.voice[0],[...q.voice,prompts16.quiz46]);c.demo=()=>[buttons[correct]]
};
