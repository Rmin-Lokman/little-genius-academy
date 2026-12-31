// Distinct mission decisions with one original scene per question and explanations.
Object.assign(bundle23,audioMission51);
prompts16.mission51='Pilih tindakan terbaik.|Choose the best action.';
const mission51before=pool20,mission51memo=new WeakMap();
const mission51art=i=>'<i class="mission51art" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
pool20=function(m){
 const base=mission51before(m);if(m.id!=='land14')return base;
 let memo=mission51memo.get(base);if(!memo){memo=new Map();mission51memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const add=mission51rows.filter(r=>r[0]<=age()).map(([min,i,tag,prompt,a,b,c,why])=>{
  const q=card24('mission51','space-mission51:'+tag,'<span class="mission51scene">'+mission51art(i)+'</span>',[prompt],[a,b,c].map(label=>['<b class="mission51label">'+esc(tx9(label))+'</b>',[label]]),Math.max(0,min-5));
  q.mission51={min,i,tag,why};return q
 });
 const result=base.concat(add);memo.set(key,result);return result
};
const mission51book=book19;
book19=function(m){const result=mission51book(m);if(m.id==='land14')result.bank16.sort((a,b)=>Number(!!b.mission51)-Number(!!a.mission51));return result};
const mission51prompt=prompt30;
prompt30=function(m,q){return q.mission51?tx9(q.voice[0]):mission51prompt(m,q)};
const mission51texts=texts9;
texts9=()=>[...mission51texts(),...mission51rows.flatMap(r=>r.slice(3)),prompts16.mission51,'Misi berjaya!|Mission complete!'];
const mission51engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.mission51)return mission51engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=mix9(q.opts),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 mission51stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="mission51board"><button class="cue16 mission51observe" type="button" data-t="mission" aria-label="'+T('Lihat misi dari dekat','Look closely at the mission')+'">'+q.cue+'<span class="mission51lens" aria-hidden="true">＋</span><span class="mission51done" hidden>✓ '+T('Misi berjaya!','Mission complete!')+'</span></button><div class="choices16 mission51rows">'+opts.map((s,i)=>'<div class="mission51row"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="mission51hear" data-hear="'+i+'">'+vIcon9()+'</button></div>').join('')+'</div></div><div class="mission51zoom" hidden><section role="dialog" aria-modal="true" aria-label="'+T('Lihat gambar','Look at the picture')+'">'+mission51art(q.mission51.i)+'<button class="mission51close">'+T('Tutup','Close')+' ×</button></section></div></div>';
 const root=b.querySelector('.mission51stage'),observe=root.querySelector('.mission51observe'),zoom=root.querySelector('.mission51zoom'),close=zoom.querySelector('.mission51close'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.mission51hear')];
 const closeZoom=()=>{zoom.hidden=true;observe.focus()};
 observe.onclick=()=>{if(c.alive()&&game===g&&!locked){zoom.hidden=false;close.focus();wait9()}};
 close.onclick=closeZoom;zoom.onclick=e=>{if(e.target===zoom)closeZoom()};zoom.onkeydown=e=>{if(e.key==='Escape')closeZoom()};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);el.setAttribute('aria-label',tx9(words[0]));prepareAudio17(el,words);
  speakers[i].setAttribute('aria-label',T('Dengar: ','Listen to: ')+tx9(words[0]));
  speakers[i].onclick=async()=>{
   if(locked||!c.alive()||game!==g||busy9)return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   speakers.forEach(x=>x.classList.remove('speaking42'));speakers[i].classList.add('speaking42');wait9();await say9(words);speakers[i].classList.remove('speaking42')
  }
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');observe.classList.add('mission51found');
  root.querySelector('.mission51done').hidden=false;observe.setAttribute('aria-label',tx9(q.mission51.why));
  saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.mission51.why]);return true
 }
 dnd9(root,{tap:check,drop:check});
 c.ask(q.voice[0],[...q.voice,prompts16.mission51]);c.demo=()=>[buttons[correct],observe]
};
