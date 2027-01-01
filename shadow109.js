/* Padan bayang — actual silhouette derived from the same original 3D object cutout. */
const shadow109limited=id=>id==='bayang',shadow109memo=new Map();
const shadow109hint='Cari gambar yang sepadan dengan bayang. Seret atau sentuh pilihan.|Find the picture that matches the shadow. Drag or tap your choice.';
const shadow109target='Bayang sasaran. Dengar petunjuk.|Target shadow. Listen to the clue.';
const shadow109good='Bijak! Bentuk gambar dan bayang sepadan.|Well done! The picture and shadow match.';
const shadow109retry='Bagus mencuba. Perhatikan garis luar bayang dan cuba lagi.|Good try. Look at the outline and try again.';
const shadow109name=i=>shadow109rows[i][2]+'|'+shadow109rows[i][3],shadow109short=i=>shadow109rows[i][4]+'|'+shadow109rows[i][5],shadow109full=i=>shadow109rows[i][6]+'|'+shadow109rows[i][7];
const shadow109art=(i,shadow=false)=>'<span class="shadow109art shadow109atlas'+shadow109rows[i][8]+(shadow?' shadow109silhouette':'')+'" data-object="'+i+'" aria-hidden="true" style="background-position:'+((i%25)%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const shadow109before=pool20;
pool20=function(m){
 if(!shadow109limited(m.id))return shadow109before(m);const a=age(),key=a+'-'+state.lang;if(shadow109memo.has(key))return shadow109memo.get(key);
 const rows=shadow109rows.map((r,i)=>{
  const n=a===3?2:a===4?3:4,all=shadow109rows.map((_,j)=>j).filter(j=>j!==i),near=shuffled17(all.filter(j=>shadow109rows[j][1]===r[1]),hash16(r[0])),far=shuffled17(all.filter(j=>shadow109rows[j][1]!==r[1]),hash16(r[0]+'far')),ids=[i,...(a===3?[...far,...near]:[...near,...far]).slice(0,n-1)];
  const line=a===3?shadow109short(i):shadow109full(i),q=card24('shadow109','shadow109:'+r[0],shadow109art(i,true),[line],ids.map(j=>[shadow109art(j),[shadow109name(j)]]),0);
  q.fact20='shadow109:'+r[0];q.shadow109={i,tag:r[0],ids,line,display:shadow109short(i),full:shadow109full(i)};return q
 });
 if(shadow109memo.size>=6)shadow109memo.delete(shadow109memo.keys().next().value);const prior=shadow109before(m).filter(q=>q.shape62),bank=rows.concat(prior);shadow109memo.set(key,bank);return bank
};
const shadow109oldBook=book19;book19=function(m){const out=shadow109oldBook(m);if(shadow109limited(m.id))out.bank16.sort((a,b)=>Number(!!b.shadow109)-Number(!!a.shadow109));return out};
const shadow109oldA=appropriate34;appropriate34=(m,q,a)=>q.shadow109?a>=3:shadow109oldA(m,q,a);
const shadow109oldP=prompt30;prompt30=(m,q)=>q.shadow109?tx9(q.shadow109.full):shadow109oldP(m,q);
const shadow109texts=()=>[...new Set([...shadow109rows.flatMap((_,i)=>[shadow109name(i),shadow109full(i),shadow109short(i)]),shadow109hint,shadow109target,shadow109good,shadow109retry])];
const shadow109English=new Set(shadow109texts().map(x=>x.split('|')[1]));const shadow109oldT=texts9;texts9=()=>[...shadow109oldT(),...shadow109texts()];
prompts16.shadow109=shadow109hint;const shadow109start=start9;start9=id=>shadow109limited(id)?begin17(id):shadow109start(id);
const shadow109oldChoices=choices17;choices17=function(q,g){return q.shadow109?(g.lastChoices17=mix9(q.opts.slice())):shadow109oldChoices(q,g)};
const shadow109engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.shadow109;if(!r)return shadow109engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 shadow109stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="shadow109board"><button type="button" class="shadow109target" data-t="shadow" aria-label="'+esc(tx9(shadow109target))+'">'+shadow109art(r.i,true)+'<span class="shadow109speaker">'+vIcon9()+'</span></button><div class="choices16 shadow109choices" data-count="'+opts.length+'" style="--num:'+opts.length+'">'+opts.map((v,i)=>'<button type="button" class="answer16 shadow109answer" data-v="'+i+'">'+v+'</button>').join('')+'</div></div></div>';
 const root=b.querySelector('.shadow109stage'),target=root.querySelector('.shadow109target'),els=[...root.querySelectorAll('.shadow109answer')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 target.onclick=()=>{if(can()&&voiceOn9()){wait9();say9([r.line,shadow109hint])}};
 els.forEach((e,i)=>{const w=option17(q,opts[i]);prepareAudio17(e,w);e.setAttribute('aria-label',w.map(tx9).join(' '))});
 function check(el){
  if(!can())return true;if(+el.dataset.v!==correct){c.bad([shadow109retry],el);return true}
  locked=true;el.classList.add('hit16');target.querySelector('.shadow109art').classList.remove('shadow109silhouette');root.classList.add('shadow109complete');saveCard17(g,q);g.at16++;c.good([shadow109good,shadow109name(r.i)]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[els[correct],target];c.ask(r.display,[...q.voice,shadow109hint])
};
