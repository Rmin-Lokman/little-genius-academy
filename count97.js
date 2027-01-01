// Counting game: original individual 3D objects, exact quantity and place-value manipulatives.
const count97limited=id=>id==='numKira',count97memo=new Map();
const count97how='Sentuh objek untuk membilang. Kemudian pilih nombor.|Tap objects to count. Then choose the number.';
const count97placeHint='Sentuh kumpulan blok. Pilih jumlah nilai.|Tap the block groups. Choose the total value.';
const count97choose='Pilih atau seret nombor ke kotak jawapan.|Choose or drag the number to the answer box.';
const count97wrong='Bagus mencuba! Kira semula dengan perlahan.|Good try! Count again slowly.';
const count97skip='Cari objek yang disebut dalam soalan sahaja.|Look only for the object named in the question.';
const count97good='Syabas! Kamu pandai membilang.|Well done! You can count.';
const count97reset='Kira semula|Count again',count97answer='Jawapan|Answer';
const count97heard='Dengar nombor|Listen to the number',count97counted='Sudah dikira|Counted';
const count97unit100='blok ratus|hundred blocks',count97unit10='blok puluh|ten blocks',count97unit1='blok sa|unit blocks';
const count97part='Lihat kumpulan ini.|Look at these groups.',count97total='Berapakah jumlah nilainya?|What is the total value?';
const count97and='dan|and',count97group100='Ratus|Hundreds',count97group10='Puluh|Tens',count97group1='Sa|Ones';
const count97more='Nilai tempat|Place value';
const count97parts=n=>[[100,Math.floor(n/100),count97unit100,count97group100],[10,Math.floor(n/10)%10,count97unit10,count97group10],[1,n%10,count97unit1,count97group1]].filter(x=>x[1]);
const count97numberVoice=n=>digits22(n);
const count97placeVoice=n=>[count97part,...count97parts(n).flatMap(([u,k,label],i)=>[...(i?[count97and]:[]),num9(k),k===1?label.replace(/s$/,''):label]),count97total];
const count97placeLine=n=>{
 const p=count97parts(n);
 return 'Berapakah nilai '+p.map(([u,k])=>k+' '+({100:'ratus',10:'puluh',1:'sa'}[u])).join(' dan ')+'?|Value of '+p.map(([u,k])=>k+' '+({100:k===1?'hundred':'hundreds',10:k===1?'ten':'tens',1:k===1?'one':'ones'}[u])).join(' and ')+'?'
};
const count97art=i=>'<i class="count97art" data-art="'+i+'" aria-hidden="true" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>';
const count97smallModel=(items)=>'<span class="count97audit" data-count="'+items.filter(v=>v.target).length+'">'+items.map(v=>'<i data-is-target="'+Number(v.target)+'" data-art="'+v.art+'"></i>').join('')+'</span>';
const count97placeModel=n=>'<span class="count97audit" data-count="'+n+'">'+count97parts(n).map(([u,k])=>'<i data-unit="'+u+'" data-quantity="'+k+'"></i>').join('')+'</span>';
function count97items(n,art,other=0,otherArt=0){
 const rows=[];let a=n,b=other;
 while(a||b){if(a){rows.push({art,target:true});a--}if(b){rows.push({art:otherArt,target:false});b--}}
 return rows
}
const count97beforePool=pool20;
pool20=function(m){
 if(!count97limited(m.id))return count97beforePool(m);
 const key=age()+'-'+state.lang;if(count97memo.has(key))return count97memo.get(key);
 const rows=count97beforePool(m).map(old=>{
  const n=+old.fact20.slice(9),small=n<=10,items=small?count97items(n,n-1):null;
  const line=small?count97simple[n-1][0]+'|'+count97simple[n-1][1]:count97placeLine(n);
  const voice=small?[line]:count97placeVoice(n);
  return {...old,voice,cue:small?count97smallModel(items):count97placeModel(n),count97:{kind:small?'single':'place',n,line,items}}
 });
 for(const [i,r] of count97subset.entries()){
  const [n,other,art,otherArt,line]=r,items=count97items(n,art,other,otherArt),max=n+other;
  const q=card24('count97','count97:subset:'+n+'/'+other,count97smallModel(items),[line],smartOptions25(n,Math.max(3,max),1),0);
  q.count97={kind:'subset',n,other,line,items,i};
  rows.push(q)
 }
 if(count97memo.size>=6)count97memo.delete(count97memo.keys().next().value);
 count97memo.set(key,rows);return rows
};
const count97oldAppropriate=appropriate34;
appropriate34=function(m,q,a){if(q.count97?.kind==='subset')return q.count97.n+q.count97.other<=Math.min(10,countLimit34(a));return count97oldAppropriate(m,q,a)};
const count97oldPrompt=prompt30;
prompt30=(m,q)=>q.count97?tx9(q.count97.line):count97oldPrompt(m,q);
const count97oldTexts=texts9;
const count97texts=()=>[...new Set([...count97simple.map(r=>r[0]+'|'+r[1]),...count97subset.map(r=>r[4]),count97how,count97placeHint,count97choose,count97wrong,count97skip,count97good,count97reset,count97answer,count97heard,count97counted,count97part,count97total,count97and,count97unit100,count97unit10,count97unit1,count97unit100.replace(/s$/,''),count97unit10.replace(/s$/,''),count97unit1.replace(/s$/,''),count97group100,count97group10,count97group1,count97more])];
texts9=()=>[...count97oldTexts(),...count97texts()];
const count97English=new Set(count97texts().map(v=>v.split('|')[1]).filter(Boolean));
prompts16.count97=count97how;
function count97blocks(u,k){
 return '<span class="count97blocks unit'+u+'" aria-hidden="true">'+Array.from({length:k},()=>'<i class="count97block"></i>').join('')+'</span>';
}
const count97beforeEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.count97;if(!r)return count97beforeEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;
 let locked=false,total=0;
 const place=r.kind==='place',hint=place?count97placeHint:count97how;
 const task=place?'<div class="count97groups" data-groups="'+count97parts(r.n).length+'">'+count97parts(r.n).map(([u,k,label,name])=>'<button type="button" class="count97group" data-count-value="'+u*k+'" data-unit="'+u+'" data-quantity="'+k+'" aria-pressed="false" aria-label="'+esc(tx9(num9(k))+' '+tx9(label))+'"><b>'+esc(tx9(name))+'</b>'+count97blocks(u,k)+'<span class="count97value">?</span></button>').join('')+'</div>':
 '<div class="count97frame" data-num="'+r.items.length+'">'+r.items.map((v,i)=>'<button type="button" class="count97piece" data-count-value="'+Number(v.target)+'" data-target="'+Number(v.target)+'" aria-pressed="false" aria-label="'+esc(tx9('Objek|Object')+' '+(i+1))+'">'+count97art(v.art)+'<span class="count97value" hidden></span></button>').join('')+'</div>';
 b.innerHTML='<div class="stage16 count97stage" data-mode="'+r.kind+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="count97board"><div class="count97tray">'+task+'<div class="count97tools"><button type="button" class="count97reset" aria-label="'+esc(tx9(count97reset))+'">↻</button><output class="count97tally" aria-live="polite">0</output><div class="count97slot cue16" data-t="answer" role="status" aria-label="'+esc(tx9(count97answer))+'">?</div></div></div><div class="choices16 count97choices">'+opts.map((s,i)=>'<div class="count97tile"><button type="button" class="answer16 count97answer" data-v="'+i+'" aria-label="'+esc(count97numberVoice(+s).map(tx9).join(' '))+'"><span class="count97digit">'+esc(s)+'</span></button><button type="button" class="count97listen" aria-label="'+esc(tx9(count97heard)+' '+s)+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.count97stage'),slot=root.querySelector('.count97slot'),tally=root.querySelector('.count97tally'),pieces=[...root.querySelectorAll('[data-count-value]')],buttons=[...root.querySelectorAll('.count97answer')],hear=[...root.querySelectorAll('.count97listen')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 const speak=words=>{if(!can()||!voiceOn9())return;wait9();say9(words)};
 pieces.forEach(el=>{el.onclick=()=>{
  if(!can())return;
  const value=+el.dataset.countValue;if(!value){el.classList.add('count97nudge');speak([count97skip]);setTimeout(()=>el.classList.remove('count97nudge'),300);return}
  if(el.getAttribute('aria-pressed')==='true'){speak(count97numberVoice(place?value:+el.querySelector('.count97value').textContent));return}
  total+=value;tally.textContent=String(total);el.setAttribute('aria-pressed','true');el.classList.add('count97checked');
  const badge=el.querySelector('.count97value');badge.hidden=false;badge.textContent=String(place?value:total);ding9(true);speak(count97numberVoice(total));
 }});
 root.querySelector('.count97reset').onclick=()=>{if(!can())return;total=0;tally.textContent='0';for(const el of pieces){el.classList.remove('count97checked','count97nudge');el.setAttribute('aria-pressed','false');const badge=el.querySelector('.count97value');badge.textContent=place?'?':'';badge.hidden=!place}ding9(true);speak([count97reset])};
 buttons.forEach((el,i)=>{const words=count97numberVoice(+opts[i]);prepareAudio17(el,words);hear[i].onclick=()=>speak(words)});
 function check(el){if(!can())return true;if(+el.dataset.v!==correct){c.bad([count97wrong],el);return true}locked=true;el.classList.add('hit16');slot.textContent=String(r.n);slot.classList.add('count97done');root.classList.add('count97complete');saveCard17(g,q);g.at16++;c.good([...count97numberVoice(r.n),count97good]);return true}
 dnd9(root,{tap:check,drop:check});c.demo=()=>[buttons[correct],slot];c.ask(r.line,[...q.voice,hint,count97choose])
};
