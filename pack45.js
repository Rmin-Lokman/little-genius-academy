// Real-life preparedness questions, not new permutations of old packing lists.
Object.assign(bundle23,audioPack45);
prompts16.pack45='Pilih barang dan masukkan ke dalam beg.|Choose an item and put it into the bag.';
const pack45prior=pool20,pack45memo=new WeakMap();
const pack45art=(kind,i)=>'<i class="pack45art pack45-'+kind+'" aria-hidden="true" style="background-image:url(./pack45-'+kind+'.webp);background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
const pack45choice=i=>'<span class="pack45choice">'+pack45art('item',i)+'<b>'+esc(tx9(pack45labels[i]))+'</b></span>';
pool20=function(m){
 const base=pack45prior(m);if(m.id!=='pack10')return base;
 let cache=pack45memo.get(base);if(!cache){cache=new Map();pack45memo.set(base,cache)}
 const key=age()+'-'+state.lang;if(cache.has(key))return cache.get(key);
 const next=pack45rows.filter(r=>r[0]<=age()).map(([min,i,k,line,wrong])=>{
  const q=card24('pack45','pack45:'+k,'<span class="pack45scene">'+pack45art('scene',i)+'</span>',[line],[i,...wrong].map(j=>[pack45choice(j),[pack45labels[j]]]),Math.max(0,min-3));
  q.pack45={min,i,k};return q
 });
 const merged=base.concat(next);cache.set(key,merged);return merged
};
const pack45book=book19;
book19=function(m){
 const d=pack45book(m);if(m.id!=='pack10')return d;
 d.bank16.sort((a,b)=>Number(!!b.pack45)-Number(!!a.pack45));return d
};
const pack45prompt=prompt30;
prompt30=function(m,q){return q.pack45?tx9(q.voice[0]):pack45prompt(m,q)};
const pack45engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.pack45)return pack45engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);
 let locked=false;
 b.innerHTML='<div class="stage16 pack45stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pack45goal"><button class="cue16 pack45cue" aria-label="'+T('Dengar soalan','Hear the question')+'">'+q.cue+'</button><button class="pack45target" data-t="bag" aria-label="'+T('Masukkan barang ke dalam beg','Put the item in the bag')+'">'+pic9(407)+'<span class="pack45slot" aria-hidden="true"></span><b>'+T('Beg saya','My bag')+'</b></button></div><div class="choices16 pack45choices">'+opts.map((s,i)=>'<button class="answer16" data-v="'+i+'">'+s+'</button>').join('')+'</div></div>';
 const root=b.querySelector('.pack45stage'),bag=root.querySelector('.pack45target');
 root.querySelector('.pack45cue').onclick=()=>{if(c.alive()&&!locked&&voiceOn9())say9(q.voice)};
 const buttons=[...root.querySelectorAll('.answer16')];
 buttons.forEach((el,i)=>{const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]))});
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');bag.classList.add('packed45');bag.querySelector('.pack45slot').innerHTML=pack45art('item',q.pack45.i)+'<span aria-hidden="true">✓</span>';
  bag.setAttribute('aria-label',T('Barang sudah dimasukkan','Item packed'));
  saveCard17(g,q);g.at16++;c.good(option17(q,q.right));return true
 }
 dnd9(root,{tap:check,drop:check});
 c.ask(q.voice[0],[...q.voice,prompts16.pack45]);
 c.demo=()=>[buttons[correct],bag]
};
