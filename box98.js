// Original lunch-packing simulation: quantities and calculations are encoded in the task.
const box98limited=id=>id==='box14',box98memo=new Map();
const box98pack='Sentuh makanan atau seret ke bekas yang betul.|Tap the food or drag it into the correct container.';
const box98take='Sentuh untuk keluarkan barang daripada bekas.|Tap to take an item out of the container.';
const box98done='Sekarang pilih jumlah yang ditanya.|Now choose the number asked for.';
const box98finish='Selesaikan pengisian dahulu. Kamu boleh!|Finish packing first. You can do it!';
const box98good='Tahniah! Kamu pandai menyediakan bekal.|Congratulations! You can prepare lunch.';
const box98wrong='Bagus mencuba. Semak bilangan sekali lagi.|Good try. Check the quantities again.';
const box98full='Bekas ini sudah cukup. Cuba bekas yang lain.|This container has enough. Try another one.';
const box98reset='Mula semula|Start again',box98hear='Dengar nombor|Listen to the number';
const box98sum=a=>a.reduce((s,n)=>s+n,0);
function box98answer(r){
 const initial=box98sum(r.before),final=box98sum(r.after),added=Math.max(0,final-initial);
 switch(r.kind){
 case 'total':return final;case 'added':return added;case 'removed':return initial-final;
 case 'per':return r.after[0];case 'short':return r.param-final;
 case 'difference':return Math.max(...r.after)-Math.min(...r.after);
 case 'reserve':return r.stock-added;case 'boxes':return r.after.filter(Boolean).length;
 case 'space':return r.param-final;case 'scaled':return final*r.param;
 default:throw Error('unknown lunch task')
 }
}
const box98art=i=>'<i class="box98art" data-art="'+i+'" aria-hidden="true" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>';
const box98beforePool=pool20;
pool20=function(m){
 if(!box98limited(m.id))return box98beforePool(m);const k=age()+'-'+state.lang;if(box98memo.has(k))return box98memo.get(k);
 const rows=box98rows.flatMap(([min,art,tag,before,after,stock,kind,param,line])=>{
  if(min>age())return [];const r={min,art,tag,before,after,stock,kind,param,line},n=box98answer(r);
  let opt=smartOptions25(n,Math.max(3,n+3),0).slice(0,age()<=4?2:3);
  const q=card24('box98','box98:'+tag,box98art(art),[line],opt,0);q.box98=r;q.fact20='box98:'+tag;return [q]
 });
 if(box98memo.size>=6)box98memo.delete(box98memo.keys().next().value);box98memo.set(k,rows);return rows
};
const box98appropriate=appropriate34;
appropriate34=function(m,q,a){return q.box98?q.box98.min<=a:box98appropriate(m,q,a)};
const box98oldPrompt=prompt30;prompt30=(m,q)=>q.box98?tx9(q.box98.line):box98oldPrompt(m,q);
const box98oldTexts=texts9;
const box98texts=()=>[...new Set([...box98rows.map(r=>r[8]),...box98names,box98pack,box98take,box98done,box98finish,box98good,box98wrong,box98full,box98reset,box98hear,'Bekas|Container','Baki|Remaining','Keluarkan|Take out','Masukkan|Pack'])];
texts9=()=>[...box98oldTexts(),...box98texts()];const box98English=new Set(box98texts().map(v=>v.split('|')[1]).filter(Boolean));
prompts16.box98=box98pack;
const box98start=start9;start9=id=>box98limited(id)?begin17(id):box98start(id);
const box98beforeEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.box98;if(!r)return box98beforeEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;
 let counts=[...r.before],reserve=r.stock,locked=false,remove=box98sum(r.before)>box98sum(r.after),hint=remove?box98take:box98pack;
 const container=i=>r.art===23?T('Rak','Shelf'):r.art===24?T('Kumpulan','Group'):r.art===22?T('Bakul','Basket'):T('Bekas','Box');
 b.innerHTML='<div class="stage16 box98stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="box98board"><div class="box98play"><div class="box98supply"><button type="button" class="box98source" data-v="supply" aria-label="'+esc(tx9(remove?box98take:box98pack))+'">'+box98art(r.art)+'<b class="box98stock"></b></button><div class="box98supplyLabel"><b>'+esc(tx9(box98names[r.art]))+'</b><span class="box98rest"></span></div><button type="button" class="box98reset" aria-label="'+esc(tx9(box98reset))+'">↻</button></div><div class="box98containers" data-size="'+counts.length+'">'+counts.map((n,i)=>'<button type="button" class="box98container" data-t="'+i+'"><span class="box98label">'+esc(container(i))+' '+(i+1)+'</span><span class="box98contents"></span><b class="box98count"></b></button>').join('')+'</div></div><div class="box98solve"><div class="box98status" role="status" aria-live="polite"></div><div class="choices16 box98choices">'+opts.map((s,i)=>'<div class="box98tile"><button type="button" class="answer16 box98answer" data-v="answer'+i+'"><span>'+esc(s)+'</span></button><button type="button" class="box98listen" aria-label="'+esc(tx9(box98hear)+' '+s)+'">'+vIcon9()+'</button></div>').join('')+'</div><div class="cue16 box98slot" data-t="answer" aria-label="'+esc(tx9(box98done))+'">?</div></div></div></div>';
 const root=b.querySelector('.box98stage'),source=root.querySelector('.box98source'),cups=[...root.querySelectorAll('.box98container')],buttons=[...root.querySelectorAll('.box98answer')],hears=[...root.querySelectorAll('.box98listen')],slot=root.querySelector('.box98slot');
 const ok=()=>!locked&&!busy9&&c.alive()&&g===game;
 const capacity=i=>r.kind==='short'?r.param/counts.length:r.kind==='space'?r.param:r.after[i];
 const needed=i=>r.kind==='short'?capacity(i):r.after[i];
 const ready=()=>r.kind==='short'?reserve===0&&box98sum(counts)===box98sum(r.after):counts.every((n,i)=>n===r.after[i]);
 const next=()=>counts.findIndex((n,i)=>n!==needed(i));
 function read(words){if(!ok()||!voiceOn9())return;wait9();say9(words)}
 function paint(){
  source.querySelector('.box98stock').textContent=String(remove?Math.max(0,box98sum(counts)-box98sum(r.after)):reserve);
  root.querySelector('.box98rest').textContent=remove?tx9('Keluarkan|Take out'):tx9('Baki|Remaining');
  source.classList.toggle('box98empty',ready());
  for(let i=0;i<cups.length;i++){const n=counts[i],cap=capacity(i),limit=Math.max(n,cap);cups[i].querySelector('.box98count').textContent=n+' / '+cap;cups[i].querySelector('.box98contents').innerHTML=Array.from({length:limit},(_,j)=>j<n?box98art(r.art):'<i class="box98vacant" aria-hidden="true"></i>').join('');cups[i].classList.toggle('box98filled',n===cap);cups[i].setAttribute('aria-label',container(i)+' '+(i+1)+': '+n+' / '+cap)}
  root.querySelector('.box98status').textContent=tx9(ready()?box98done:hint);root.dataset.ready=String(ready());
 }
 function move(i){
  if(!ok())return true;if(ready())return true;if(i<0||i>=counts.length||counts[i]===needed(i)){c.bad([box98full],cups[i]||source);return true}
  if(counts[i]<needed(i)&&reserve>0){counts[i]++;reserve--}else if(counts[i]>needed(i)){counts[i]--;reserve++}else{c.bad([box98wrong],cups[i]);return true}
  paint();cups[i].classList.add('box98pop');setTimeout(()=>cups[i].classList.remove('box98pop'),220);ding9(true);read(ready()?[box98done]:digits22(counts[i]));return true
 }
 function check(el){
  if(!ok())return true;if(!ready()){c.bad([box98finish],el);return true}
  if(+el.dataset.v.slice(6)!==correct){c.bad([box98wrong],el);return true}
  locked=true;el.classList.add('hit16');slot.textContent=q.right;root.classList.add('box98complete');saveCard17(g,q);g.at16++;c.good([...digits22(+q.right),box98good]);return true
 }
 cups.forEach((el,i)=>el.onclick=()=>move(i));
 root.querySelector('.box98reset').onclick=()=>{if(!ok())return;counts=[...r.before];reserve=r.stock;paint();read([box98reset])};
 buttons.forEach((el,i)=>{let words=digits22(+opts[i]);prepareAudio17(el,words);hears[i].onclick=()=>read(words)});
 dnd9(root,{can:(el,to)=>el.dataset.v==='supply'?to.dataset.t!=='answer':to.dataset.t==='answer',tap:el=>el.dataset.v==='supply'?move(next()):check(el),drop:(el,to)=>el.dataset.v==='supply'?move(Number(to.dataset.t)):check(el)});
 c.demo=()=>ready()?[buttons[correct],slot]:[source,cups[next()]];
 paint();c.ask(r.line,[...q.voice,hint])
};
