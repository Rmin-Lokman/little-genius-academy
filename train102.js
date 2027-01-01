// Original tactile ordering activity. Each identity is a set of distinct numeric
// operands, not a re-skin or a permutation of the same train question.
const train102limited=id=>id==='numTren',train102memo=new Map();
const train102asc='Susun gerabak dari nombor terkecil ke terbesar.|Order the carriages from the smallest number to the largest.';
const train102desc='Susun gerabak dari nombor terbesar ke terkecil.|Order the carriages from the largest number to the smallest.';
const train102hint='Sentuh gerabak seterusnya atau seret ke ruang yang betul.|Tap the next carriage or drag it to the correct space.';
const train102good='Hebat! Gerabak sudah tersusun.|Great work! The carriages are in order.';
const train102retry='Bagus mencuba. Perhatikan urutan nombor dan cuba lagi.|Good try. Look at the number order and try again.';
const train102slot='Ruang gerabak|Carriage space';
const train102and='dan|and',train102thousand='ribu|thousand',train102oneThousand='seribu|one thousand';
function train102digits(n){
 if(n<1000)return digits22(n);
 const thousands=Math.floor(n/1000),rest=n%1000;
 return [...(thousands===1?[train102oneThousand]:[...digits22(thousands),train102thousand]),...(rest?digits22(rest):[])];
}
function train102scramble(nums){
 const n=nums.length,code=hash16(nums.join('.')),out=nums.slice();
 for(let i=n-1;i>0;i--){const j=(code>>>((i-1)*4))%(i+1);[out[i],out[j]]=[out[j],out[i]]}
 if(out.every((v,i)=>v===nums[i])||out.every((v,i)=>v===nums[n-1-i]))[out[0],out[1]]=[out[1],out[0]];
 return out
}
function train102make(){
 const out=[],used=new Set();
 function put(nums,min){
  nums=nums.slice().sort((a,b)=>a-b);if(new Set(nums).size!==nums.length)return false;
  const key=nums.join('.');if(used.has(key))return false;used.add(key);
  const desc=min>4&&hash16(key)%3===0,order=desc?nums.slice().reverse():nums,input=train102scramble(nums);
  const line=(desc?'Besar ke kecil: ':'Kecil ke besar: ')+input.join(', ')+'.|'+(desc?'Largest to smallest: ':'Smallest to largest: ')+input.join(', ')+'.';
  const a=hash16(key)%25,arts=input.map((n,i)=>(a+i*7)%25);
  out.push({key,min,nums,order,input,arts,desc,line});return true
 }
 for(let top=3;top<=20;top++)for(let lo=1;lo<top-1;lo++)for(let mid=lo+1;mid<top;mid++)put([lo,mid,top],top<=5?4:top<=10?5:6);
 // Each later band contributes 600 additional genuinely distinct ordering
 // problems; near-place-value values and non-uniform gaps exercise comparison.
 for(const [min,low,high,scale] of [[7,21,100,1],[8,101,700,5],[9,1001,9999,17],[10,10001,99999,131]]){
  let count=0;
  for(let k=0;k<20000&&count<600;k++){
   const width=high-low,base=low+(k*37*scale+k%11)%Math.max(1,width-25*scale);
   const d=1+(k%6)*scale,e=1+((k*3+Math.floor(k/7))%8)*scale,f=1+((k*5+Math.floor(k/13))%9)*scale;
   const nums=[base,base+d,base+d+e,base+d+e+f];if(nums[3]<=high&&put(nums,min))count++
  }
  if(count!==600)throw Error('Train ordering bank '+min+' '+count)
 }
 return out
}
const train102rows=train102make();
const train102beforePool=pool20;
pool20=function(m){
 if(!train102limited(m.id))return train102beforePool(m);const cache=age()+'-'+state.lang;if(train102memo.has(cache))return train102memo.get(cache);
 const rows=train102rows.filter(r=>r.min<=age()).map(r=>{
  const voice=[r.desc?train102desc:train102asc,...r.input.flatMap((n,i)=>[...(i===r.input.length-1?[train102and]:[]),...train102digits(n)])];
  const opts=[...r.order.map(n=>[String(n),train102digits(n)])];
  const q=card24('train102','train102:order:'+r.key,r.input.join(' · '),voice,opts,0);
  q.fact20='train102:order:'+r.key;q.train102=r;return q
 });
 if(train102memo.size>=6)train102memo.delete(train102memo.keys().next().value);train102memo.set(cache,rows);return rows
};
const train102oldAppropriate=appropriate34;appropriate34=function(m,q,a){return q.train102?q.train102.min<=a:train102oldAppropriate(m,q,a)};
const train102oldPrompt=prompt30;prompt30=(m,q)=>q.train102?tx9(q.train102.line):train102oldPrompt(m,q);
const train102oldOption=option17;option17=(q,v)=>q.train102&&/^\d+$/.test(v)?train102digits(+v):train102oldOption(q,v);
const train102texts=()=>[train102asc,train102desc,train102hint,train102good,train102retry,train102slot,train102and,train102thousand,train102oneThousand];
const train102English=new Set(train102texts().map(x=>x.split('|')[1]));const train102oldTexts=texts9;texts9=()=>[...train102oldTexts(),...train102texts()];
prompts16.train102=train102hint;const train102start=start9;start9=id=>train102limited(id)?begin17(id):train102start(id);
const train102art=i=>'<i class="train102art" data-art="'+i+'" aria-hidden="true" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>';
const train102tile=(n,i)=>'<span class="train102vehicle">'+train102art(i)+'<b>'+n+'</b></span>';
const train102oldEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.train102;if(!r)return train102oldEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 let locked=false,placed=Array(r.order.length).fill(false);
 b.innerHTML='<div class="stage16 train102stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="train102board"><div class="train102direction"><b>'+esc(tx9(r.desc?'Terbesar ⟶ Terkecil|Largest ⟶ Smallest':'Terkecil ⟶ Terbesar|Smallest ⟶ Largest'))+'</b></div><div class="train102rail" data-cars="'+r.order.length+'" style="--cars:'+r.order.length+'">'+r.order.map((_,i)=>'<button type="button" class="train102slot" data-t="'+i+'" aria-label="'+esc(tx9(train102slot)+' '+(i+1))+'"><span class="train102empty">'+(i+1)+'</span></button>').join('')+'</div><div class="train102yard choices16" data-cars="'+r.input.length+'" style="--cars:'+r.input.length+'">'+r.input.map((n,i)=>'<button type="button" class="answer16 train102choice" data-v="'+n+'" aria-label="'+esc(train102digits(n).map(tx9).join(' '))+'">'+train102tile(n,r.arts[i])+'</button>').join('')+'</div></div></div>';
 const root=b.querySelector('.train102stage'),slots=[...root.querySelectorAll('.train102slot')],tiles=[...root.querySelectorAll('.train102choice')];g.lastChoices17=r.input.map(String);
 for(const el of tiles)el.hear17=train102digits(+el.dataset.v);
 function can(){return !locked&&!busy9&&c.alive()&&g===game}
 function fill(el,t){
  if(!can()||el.disabled||!t||t.disabled)return true;
  const i=+t.dataset.t,n=+el.dataset.v;if(r.order[i]!==n){c.bad([train102retry],el);return true}
  placed[i]=true;t.innerHTML=train102tile(n,r.arts[r.input.indexOf(n)]);t.dataset.number=n;t.classList.add('train102filled');t.disabled=true;el.disabled=true;el.classList.add('train102moved');
  if(placed.every(Boolean)){locked=true;root.classList.add('train102complete');saveCard17(g,q);g.at16++;c.good([train102good]);return true}
  if(voiceOn9())say9(train102digits(n));ding9(true);wait9();return true
 }
 dnd9(root,{can:(el,t)=>!el.disabled&&!t.disabled,tap:el=>fill(el,slots[placed.indexOf(false)]),drop:fill});
 c.demo=()=>{const i=placed.indexOf(false);return [tiles.find(el=>+el.dataset.v===r.order[i]),slots[i]]};
 c.ask(r.line,[...q.voice,train102hint])
};
