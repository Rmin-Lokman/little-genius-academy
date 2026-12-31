// Grocery-list skills; use separate original food images and practical shopping context.
Object.assign(bundle23,audioMarket53);
prompts16.market53='Beli bahan yang diperlukan. Seret ke troli atau sentuh gambar.|Shop for the ingredient. Drag it to the trolley or tap its picture.';
const market53before=pool20,market53memo=new WeakMap();
const market53pos=(i,k)=>{
 const row=Math.floor(i/5),x=(i%5+.5)/5,y=k==='b'?[75,225,375,520,670][row]/750:(row+.5)/5;
 return [x,y].map(center=>((5.5*center-.5)/4.5*100).toFixed(3)+'%').join(' ')
};
const market53art=(i,k)=>'<i class="market53art" aria-hidden="true" style="background-image:url(./market53-'+k+'.webp);background-position:'+market53pos(i,k)+'"></i>';
const market53choice=(i,k,label)=>'<span class="market53choice">'+market53art(i,k)+'<b>'+esc(tx9(label))+'</b></span>';
pool20=function(m){
 const base=market53before(m);if(m.id!=='makanCari')return base;
 let memo=market53memo.get(base);if(!memo){memo=new Map();market53memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const added=market53rows.filter(r=>r[0]<=age()).map(([min,i,tag,prompt,a,b,why])=>{
  const q=card24('market53','market53:'+tag,'<span class="market53instruction">'+esc(tx9(prompts16.market53))+'</span>',[prompt],[a,b].map((label,j)=>[market53choice(i,'ab'[j],label),[label]]),Math.max(0,min-3));
  q.market53={min,i,tag,why};return q
 });
 const result=base.concat(added);memo.set(key,result);return result
};
const market53book=book19;
book19=function(m){const result=market53book(m);if(m.id==='makanCari')result.bank16.sort((a,b)=>Number(!!b.market53)-Number(!!a.market53));return result};
const market53prompt=prompt30;
prompt30=function(m,q){return q.market53?tx9(q.voice[0]):market53prompt(m,q)};
const market53texts=texts9;
texts9=()=>[...market53texts(),...market53rows.flatMap(r=>r.slice(3)),prompts16.market53,'Troli|Trolley','Bagus, barang sudah dibeli!|Great, you found what we need!'];
const market53engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.market53)return market53engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=mix9(q.opts),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 market53stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="market53board"><section class="market53stall"><div class="market53awning" aria-hidden="true"></div><div class="choices16 market53choices">'+opts.map((s,i)=>'<div class="market53tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="market53hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div></section><button type="button" class="market53cart" data-t="cart" aria-label="'+T('Masukkan ke dalam troli','Put it in the trolley')+'"><span class="market53basket"><span class="market53slot">↓</span><b>'+T('Troli','Trolley')+'</b></span><span class="market53wheels" aria-hidden="true"><i></i><i></i></span></button></div></div>';
 const root=b.querySelector('.market53stage'),cart=root.querySelector('.market53cart'),buttons=[...root.querySelectorAll('.answer16')],speakers=[...root.querySelectorAll('.market53hear')];
 buttons.forEach((el,i)=>{
  const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));
  speakers[i].onclick=async()=>{
   if(locked||!c.alive()||busy9||game!==g)return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   speakers.forEach(x=>x.classList.remove('speaking42'));speakers[i].classList.add('speaking42');wait9();await say9(label);speakers[i].classList.remove('speaking42')
  }
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');cart.classList.add('market53found');
  cart.querySelector('.market53slot').innerHTML=market53art(q.market53.i,'a')+'<span aria-hidden="true">✓</span>';
  cart.querySelector('b').textContent=tx9('Bagus, barang sudah dibeli!|Great, you found what we need!');
  cart.setAttribute('aria-label',tx9(q.market53.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.market53.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.market53]);c.demo=()=>[buttons[correct],cart]
};
