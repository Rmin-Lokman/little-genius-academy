// Original spatial construction challenges. Every problem has its own
// reviewed illustration, semantic key, age boundary, correct action and explanation.
const spatial57cols=[0,249,498,748,997,1247],spatial57rowsPx=[0,255,520,762,1007,1261];
const spatial57art=i=>{
 const x=i%5,y=Math.floor(i/5),l=spatial57cols[x]+3,t=spatial57rowsPx[y]+3,w=spatial57cols[x+1]-l-3,h=spatial57rowsPx[y+1]-t-3;
 return '<i class="spatial57art" aria-hidden="true" style="aspect-ratio:'+w+'/'+h+';background-size:'+(1247/w*100).toFixed(4)+'% '+(1261/h*100).toFixed(4)+'%;background-position:'+(l/(1247-w)*100).toFixed(4)+'% '+(t/(1261-h)*100).toFixed(4)+'%"></i>'
};
const s57=(k,x,y,w,h,c='#e6a44e')=>[k,x,y,w,h,c];
const cube57=(x,y,c='#c84a3f')=>s57('block',x,y,23,23,c);
const stack57=(x,n,c='#e7af49')=>Array.from({length:n},(_,i)=>cube57(x,74-i*19,c));
const road57=(x,y,w,h,k='road')=>s57(k,x,y,w,h,'#546678');
const car57=(x,y,c)=>s57('car',x,y,42,28,c);
const shelf57=s57('plank',10,42,80,13,'#b58a56');
const four57=(mark)=>[0,1,2,3].map(i=>s57('block',24+i%2*27,16+Math.floor(i/2)*29,25,26,i===mark?'#43a56f':'#d0e0ed'));
const spatial57mini={
 longplank:[s57('plank',5,37,90,23)],shortplank:[s57('plank',33,37,34,23)],
 lowtower:stack57(38,2,'#e6a44e'),hightower:stack57(38,4,'#438bca'),
 ramp:[s57('ramp',9,24,82,60)],wall:[s57('wall',42,9,17,78)],
 under:[s57('arch',18,12,64,76),car57(29,57,'#e75d51')],
 over:[s57('arch',18,24,64,66),car57(29,0,'#e75d51')],
 onpeg:[s57('peg',46,12,10,71),s57('ring',20,55,60,30,'#d94b5a')],
 besidepeg:[s57('peg',26,12,10,71),s57('ring',51,55,45,30,'#d94b5a')],
 roofpeak:[s57('triangle',13,14,74,70,'#d75449')],roofflat:[s57('plank',10,32,80,24,'#d75449')],
 portrait:[s57('card',32,5,36,90,'#4f9c6c')],landscape:[s57('card',5,31,90,38,'#4f9c6c')],
 tileone:[s57('block',22,16,56,68,'#448fc8')],tiletwo:[s57('block',7,25,42,50,'#448fc8'),s57('block',49,25,42,50,'#448fc8')],
 circle:[s57('circle',17,10,66,80,'#e8bc48')],oval:[s57('circle',7,22,86,52,'#e8bc48')],
 square:[s57('block',17,10,66,80,'#b076d0')],rhombus:[s57('rhombus',6,23,88,54,'#b076d0')],
 rectangle:[s57('block',8,24,84,52,'#df5650')],triangle:[s57('triangle',16,9,68,82,'#df5650')],
 bottomright:four57(3),topleft:four57(0),
 quarter:[s57('quarter',25,18,57,68,'#438cc7')],
 curve:[road57(15,8,70,82,'bend')],straight:[road57(8,38,84,26)],
 below:[shelf57,cube57(38,66,'#488fcc')],above:[shelf57,cube57(38,14,'#488fcc')],
 greenblock:[s57('block',22,16,56,68,'#398f52')],blueblock:[s57('block',22,16,56,68,'#397cc9')],
 bluecar:[car57(28,36,'#448acb')],yellowcar:[car57(28,36,'#edbd2b')],
 redcube:[s57('block',22,16,56,68,'#d7493d')],bluecylinder:[s57('cylinder',28,10,44,77,'#367fc1')],
 twocount:[s57('block',8,25,42,50,'#e5a449'),s57('block',50,25,42,50,'#e5a449')],onecount:[s57('block',28,23,44,54,'#e5a449')],
 smallball:[s57('sphere',36,43,28,34,'#448acb')],bigball:[s57('sphere',12,9,76,83,'#448acb')],
 equaltowers:[...stack57(18,3,'#e5ae45'),...stack57(59,3,'#448acb')],unequaltowers:[...stack57(18,1,'#e5ae45'),...stack57(59,4,'#448acb')],
 viewtop:[s57('cylinder',29,32,42,59,'#448acb'),s57('arrow',35,0,30,31,'#225b70')],
 viewside:[s57('cylinder',49,13,41,76,'#448acb'),s57('arrowright',2,32,39,35,'#225b70')]
};
function spatial57choiceArt(key){return '<span class="spatial57mini" aria-hidden="true">'+spatial57mini[key].map(([kind,x,y,w,h,color])=>'<i class="spatial57piece sp57-'+kind+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;--ink:'+color+'"></i>').join('')+'</span>'}
const spatial57choice=(label,key)=>'<span class="spatial57choice">'+spatial57choiceArt(key)+'<b>'+esc(tx9(label))+'</b></span>';
const spatial57before=pool20,spatial57memo=new WeakMap();
prompts16.spatial57='Sentuh atau seret pilihan ke gambar.|Tap or drag a choice to the picture.';
pool20=function(m){
 const base=spatial57before(m);if(m.id!=='blocks14')return base;
 let memo=spatial57memo.get(base);if(!memo){memo=new Map();spatial57memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const add=spatial57rows.filter(r=>r[0]<=age()).map(([min,i,tag,prompt,a,b,why,ak,bk])=>{
  const q=card24('spatial57','construct57:'+tag,spatial57art(i),[prompt],[[spatial57choice(a,ak),[a]],[spatial57choice(b,bk),[b]]],Math.max(0,min-2));
  q.spatial57={min,i,tag,why,ak};return q
 });
 const merged=base.concat(add);memo.set(key,merged);return merged
};
const spatial57book=book19;
book19=function(m){const v=spatial57book(m);if(m.id==='blocks14')v.bank16.sort((a,b)=>Number(!!b.spatial57)-Number(!!a.spatial57));return v};
const spatial57prompt=prompt30;
prompt30=function(m,q){return q.spatial57?tx9(q.voice[0]):spatial57prompt(m,q)};
const spatial57textsBefore=texts9;
const spatial57texts=()=>[...spatial57rows.flatMap(r=>r.slice(3,7)),prompts16.spatial57,'Bagus! Binaan siap.|Well done! Construction complete.'];
texts9=()=>[...spatial57textsBefore(),...spatial57texts()];
const spatial57English=new Set(spatial57texts().map(t=>t.split('|')[1]).filter(Boolean));
const spatial57engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.spatial57)return spatial57engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="construction" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.spatial57stage'),target=root.querySelector('.spatial57target'),buttons=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.spatial57hear')];
 target.onclick=()=>{if(!locked&&c.alive()&&game===g&&voiceOn9()){wait9();say9(q.voice)}};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));
  hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+tx9(words[0]));
  hear[i].onclick=async()=>{if(locked||busy9||!c.alive()||game!==g)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}hear[i].classList.add('speaking42');wait9();await say9(words);hear[i].classList.remove('speaking42')}
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('spatial57done');
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=spatial57choiceArt(q.spatial57.ak)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.spatial57.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.spatial57.why,'Bagus! Binaan siap.|Well done! Construction complete.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.spatial57]);c.demo=()=>[buttons[correct],target]
};
