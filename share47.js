// Repair concrete unequal groups by physically moving one item at a time.
// A mathematical starting state, not artwork or answer order, identifies the task.
Object.assign(bundle23,audioShare47);
prompts16.share47='Alih barang supaya setiap kumpulan sama banyak.|Move the items so each group has the same amount.';
const share47previous=pool20,share47memo=new WeakMap();
const share47art=(kind,i)=>'<i class="share47art share47-'+kind+'" aria-hidden="true" style="background-image:url(./share47-'+kind+'.webp);background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></i>';
pool20=function(m){
 const base=share47previous(m);if(m.id!=='share10')return base;
 let memo=share47memo.get(base);if(!memo){memo=new Map();share47memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=share47rows.filter(r=>r[0]<=age()).map(([min,i,key,counts,reserve,item,prompt])=>{
  const size=(counts.reduce((a,b)=>a+b,0)+reserve)/counts.length;
  const opts=[size,size+1,Math.max(0,size-1)].map(n=>[String(n),digits22(n)]);
  const q=card24('share47','share47:'+key,'<span class="share47scene">'+share47art('scene',i)+'</span>',[prompt],opts,Math.max(0,min-4));
  q.share47={min,i,key,counts,reserve,size,item};return q
 });
 const merged=base.concat(next);memo.set(key,merged);return merged
};
const share47book=book19;
book19=function(m){
 const d=share47book(m);if(m.id==='share10')d.bank16.sort((a,b)=>Number(!!b.share47)-Number(!!a.share47));return d
};
const share47prompt=prompt30;
prompt30=function(m,q){return q.share47?tx9(q.voice[0]):share47prompt(m,q)};
const share47engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.share47)return share47engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 const {counts:initial,reserve:spare,size,i}=q.share47;
 const counts=[...initial];let reserve=spare,locked=false;
 g.current17=q;b.dataset.kind=q.type;
 const take=k=>'<button type="button" class="share47take" data-v="'+k+'">'+share47art('item',i)+'<span aria-hidden="true">↗</span></button>';
 b.innerHTML='<div class="stage16 share47stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="share47top"><button type="button" class="cue16 share47cue" aria-label="'+T('Dengar soalan','Listen to the question')+'">'+q.cue+'</button><div class="share47well"><div class="share47reserve"><span class="share47title">'+T('Di meja','On the table')+'</span><span class="share47pieces"></span><b class="share47number"></b></div>'+take('reserve')+'</div></div><div class="choices16 share47groups" data-groups="'+counts.length+'">'+counts.map((n,k)=>'<div class="share47well"><button type="button" class="share47plate" data-t="'+k+'"><span class="share47title">'+T('Kumpulan ','Group ')+(k+1)+'</span><span class="share47pieces"></span><b class="share47number"></b></button>'+take(k)+'</div>').join('')+'</div></div>';
 const root=b.querySelector('.share47stage'),cue=root.querySelector('.share47cue'),tray=root.querySelector('.share47reserve'),plates=[...root.querySelectorAll('.share47plate')],reserveTake=root.querySelector('[data-v="reserve"]'),takes=plates.map((el,k)=>root.querySelector('[data-v="'+k+'"]'));
 cue.onclick=()=>{if(!locked&&c.alive()&&voiceOn9())say9(q.voice)};
 const pieces=n=>n?share47art('item',i).repeat(n):'<span class="share47empty">—</span>';
 const update=()=>{
  tray.classList.toggle('share47source',reserve>0);reserveTake.hidden=reserve<=0;reserveTake.disabled=reserve<=0;tray.querySelector('.share47number').textContent=reserve;tray.querySelector('.share47pieces').innerHTML=pieces(reserve);
  tray.setAttribute('aria-label',T('Di meja: ','On the table: ')+reserve+' '+T('barang','items'));reserveTake.setAttribute('aria-label',T('Ambil satu dari meja','Take one from the table'));
  plates.forEach((el,k)=>{
   const n=counts[k];el.classList.toggle('share47source',n>size);el.classList.toggle('share47equal',n===size);
   el.querySelector('.share47pieces').innerHTML=pieces(n);el.querySelector('.share47number').textContent=n;
   el.setAttribute('aria-label',T('Kumpulan ','Group ')+(k+1)+': '+n+' '+T('barang','items'));
   takes[k].hidden=n<=size;takes[k].disabled=n<=size;takes[k].setAttribute('aria-label',T('Ambil satu dari kumpulan ','Take one from group ')+(k+1));
  })
 };
 update();
 function move(source,dest){
  if(locked||busy9||!c.alive()||game!==g)return;
  const a=source.dataset.v,k=Number(dest.dataset.t);
  if(!Number.isInteger(k)||k<0||k>=counts.length||a===String(k)||counts[k]>=size||a==='reserve'&&reserve<=0||a!=='reserve'&&!(counts[Number(a)]>size)){c.bad([],dest);return}
  if(a==='reserve')reserve--;else counts[Number(a)]--;
  counts[k]++;update();pokes9(dest);
  if(reserve===0&&counts.every(n=>n===size)){
   locked=true;root.classList.add('share47done');saveCard17(g,q);g.at16++;c.good([...digits22(size),'Sama banyak.|Equal shares.']);return
  }
  if(voiceOn9())say9(digits22(counts[k]));wait9()
 }
 dnd9(root,{drop:move,name:el=>digits22(el.dataset.v==='reserve'?reserve:counts[Number(el.dataset.v)])});
 plates.forEach((el,k)=>el.addEventListener('click',e=>{if(!el.hasAttribute('data-v')&&!locked&&!busy9&&voiceOn9()&&e.target===el)say9(digits22(counts[k]))}));
 c.ask(q.voice[0],[...q.voice,prompts16.share47,'Pilih barang, kemudian sentuh kumpulan lain.|Choose an item, then tap another group.']);
 c.demo=()=>{
  const source=reserve?reserveTake:takes[counts.findIndex(n=>n>size)],dest=plates[counts.findIndex(n=>n<size)];
  return source&&dest?[source,dest]:[]
 };
};
