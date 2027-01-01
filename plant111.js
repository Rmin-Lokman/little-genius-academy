/* Kebun Saya: original interactive crop-use and plant-care decisions.
   Retain the 50 reviewed Plant43 questions and all existing history keys. */
const plant111limited=id=>id==='plant14',plant111memo=new Map();
const plant111hint='Sentuh atau seret gambar pilihan ke situasi kebun.|Tap or drag your chosen picture into the garden scene.';
const plant111good='Syabas! Kamu pandai menjaga dan mengenal tumbuhan.|Well done! You are learning about caring for and recognising plants.';
const plant111retry='Bagus mencuba. Perhatikan gambar kebun dan dengar lagi.|Good try. Look at the garden scene and listen again.';
const plant111hear='Dengar pilihan jawapan|Listen to the answer choice';
const plant111art=(i,k)=>'<span class="plant111art plant111'+k+'" data-plant-i="'+i+'" data-plant-kind="'+k+'" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></span>';
const plant111choice=(i,k,label)=>'<span class="plant111choice">'+plant111art(i,k)+'<b>'+esc(tx9(label))+'</b></span>';
const plant111before=pool20;
pool20=function(m){
 if(!plant111limited(m.id))return plant111before(m);
 const key=age()+'-'+state.lang;if(plant111memo.has(key))return plant111memo.get(key);
 const base=plant111before(m),fresh=plant111rows.map((r,i)=>({r,i})).filter(({r})=>r.min<=age()).map(({r,i})=>{
  const q=card24('plant111','plant111:'+r.tag,plant111art(i,'scene'),[r.q],[[plant111choice(i,'right',r.display[0]),[r.a]],[plant111choice(i,'wrong',r.display[1]),[r.b]]],r.min-4);
  q.fact20='plant111:'+r.tag;q.plant111={i,tag:r.tag,min:r.min,why:r.why,display:r.short};return q
 });
 const out=base.concat(fresh);if(plant111memo.size>=6)plant111memo.delete(plant111memo.keys().next().value);plant111memo.set(key,out);return out
};
const plant111oldA=appropriate34;appropriate34=(m,q,a)=>q.plant111?a>=q.plant111.min:plant111oldA(m,q,a);
const plant111oldBook=book19;book19=function(m){const out=plant111oldBook(m);if(plant111limited(m.id)){const rank=q=>q.plant43?0:q.plant111?1:2;out.bank16.sort((a,b)=>rank(a)-rank(b))}return out};
const plant111oldP=prompt30;prompt30=(m,q)=>q.plant111?tx9(q.voice[0]):plant111oldP(m,q);
const plant111texts=()=>[...new Set([...plant111rows.flatMap(r=>[r.q,r.short,r.a,r.b,r.why,...r.display]),plant111hint,plant111good,plant111retry,plant111hear])];
const plant111English=new Set(plant111texts().map(x=>x.split('|')[1]));const plant111oldT=texts9;texts9=()=>[...plant111oldT(),...plant111texts()];
prompts16.plant111=plant111hint;const plant111start=start9;start9=id=>plant111limited(id)?begin17(id):plant111start(id);
const plant111oldChoices=choices17;choices17=function(q,g){return q.plant111?(g.lastChoices17=mix9(q.opts.slice())):plant111oldChoices(q,g)};
const plant111engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.plant111;if(!r)return plant111engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 plant111stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="plant111board"><button type="button" class="plant111target" data-t="garden" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="plant111speaker" aria-hidden="true">'+vIcon9()+'</span><span class="plant111result" hidden aria-hidden="true"></span><span class="plant111check" hidden aria-hidden="true">✓</span></button><div class="choices16 plant111choices">'+opts.map((s,i)=>'<div class="plant111tile"><button type="button" class="answer16 plant111answer" data-v="'+i+'">'+s+'</button><button type="button" class="plant111hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.plant111stage'),target=root.querySelector('.plant111target'),buttons=[...root.querySelectorAll('.plant111answer')],speakers=[...root.querySelectorAll('.plant111hear')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 async function listen(words,el){if(!can()||!voiceOn9())return;el.classList.add('speaking42');wait9();await say9(words);el.classList.remove('speaking42')}
 target.onclick=()=>listen(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));speakers[i].setAttribute('aria-label',tx9(plant111hear)+': '+tx9(words[0]));speakers[i].onclick=()=>listen(words,speakers[i])});
 function check(el){
  if(!can())return true;if(+el.dataset.v!==correct){c.bad([plant111retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('plant111complete');target.querySelector('.plant111check').hidden=false;
  const result=target.querySelector('.plant111result');result.innerHTML=plant111art(r.i,'right');result.hidden=false;target.setAttribute('aria-label',tx9(r.why));saveCard17(g,q);g.at16++;c.good([plant111good,...option17(q,q.right),r.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(r.display,[...q.voice,plant111hint]);c.demo=()=>[buttons[correct],target]
};
