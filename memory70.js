// Memory matching: each distinct pairing arrangement is solved only when every pair is found.
const memory70limited=id=>id==='memory',memory70cache=new Map();
const memory70items=L9("5|harimau|tiger","4|gajah|elephant","48|tapir|tapir","71|kancil|mouse deer","8|kucing|cat","12|arnab|rabbit","43|itik|duck","13|lembu|cow","66|kambing|goat","65|ayam jantan|rooster","67|kuda|horse","49|burung enggang|hornbill","64|burung hantu|owl","15|rama-rama|butterfly","34|lebah|bee","36|kura-kura|tortoise","17|epal|apple","16|oren|orange","18|pisang|banana","19|mangga|mango","21|nanas|pineapple","47|tembikai|watermelon","22|kelapa|coconut","20|pir|pear","24|basikal|bicycle","25|kereta|car","27|kereta api|train","63|bas sekolah|school bus","28|bot laju|speedboat","41|kapal terbang|aeroplane","31|helikopter|helicopter","30|sampan|canoe");
const memory70prompt='Buka dua kad dan cari pasangan yang sama.|Turn over two cards and find a matching pair.';
const memory70good='Syabas! Kamu jumpa semua pasangan.|Well done! You found all the pairs.';
const memory70pair='Bagus, sepadan!|Great, a match!';
const memory70retry='Cuba ingat kedudukan kad.|Try to remember where the cards are.';
const memory70hidden='Kad tertutup|Face-down card';
const memory70found='Pasangan ditemui|Pair found';
const memory70next='Sentuh kad lain.|Tap another card.';
function memory70deck(r,i){const count=r[1]*r[2]/2,shift=(i*7+Math.floor(i/11))%memory70items.length;return Array.from({length:count},(_,n)=>memory70items[(shift+n*3)%memory70items.length])}
const memory70before=pool20;pool20=function(m){if(!memory70limited(m.id))return memory70before(m);const key=age()+'-'+state.lang;if(memory70cache.has(key))return memory70cache.get(key);const bank=memory70rows.flatMap((r,i)=>{
 if(r[0]>age())return [];
 const [min,h,w,layout]=r,items=memory70deck(r,i),first=items[0],other=items[1],cue='<span class="memory70mini" aria-hidden="true" data-layout="'+layout+'" style="--memory-w:'+w+'">'+[...layout].map(v=>'<i data-pair="'+v+'">'+pic9(items[+v].p)+'</i>').join('')+'</span>';
 const q=card24('memory70','memory70:'+h+'x'+w+':'+layout,cue,[memory70prompt],[[layout,[nm9(first)]],[[...layout].reverse().join('')===layout?layout.slice(1)+layout[0]:[...layout].reverse().join(''),[nm9(other)]]],Math.max(0,min-4));
 q.memory70={i,row:r};return [q]
 });memory70cache.set(key,bank);return bank};
const memory70bookBefore=book19;book19=function(m){const d=memory70bookBefore(m);if(memory70limited(m.id))d.bank16.sort((a,b)=>b.memory70.row[0]-a.memory70.row[0]);return d};
const memory70promptBefore=prompt30;prompt30=(m,q)=>q.memory70?tx9(memory70prompt):memory70promptBefore(m,q);
const memory70textsBefore=texts9,memory70texts=()=>[memory70prompt,memory70good,memory70pair,memory70retry,memory70hidden,memory70found,memory70next,...memory70items.map(nm9)];texts9=()=>[...memory70textsBefore(),...memory70texts()];
const memory70English=new Set(memory70texts().map(t=>t.split('|')[1]).filter(Boolean));
prompts16.memory70=memory70prompt;
const memory70startBefore=start9;start9=function(id){return memory70limited(id)?begin17(id):memory70startBefore(id)};
const memory70engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.memory70)return memory70engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts;
 const row=q.memory70.row,[,h,w,layout]=row,items=memory70deck(row,q.memory70.i),deck=[...layout].map(v=>+v),key=q.fact20;
 if(g.memory70progress?.key!==key)g.memory70progress={key,open:[],matched:new Set(),moves:0};
 const pg=g.memory70progress;let locked=false,waiting=false;
 b.innerHTML='<div class="stage16 memory70stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="memory70toolbar"><button type="button" class="memory70listen" aria-label="'+esc(tx9(memory70prompt))+'">'+vIcon9()+'</button><div class="memory70count" role="status"></div></div><div class="choices16 memory70board" style="--memory-w:'+w+';--memory-h:'+h+'"><span hidden></span>'+deck.map((v,i)=>'<button type="button" class="memory70card" data-card="'+i+'" aria-label="'+esc(tx9(memory70hidden)+' '+(i+1))+'"><span class="memory70back" aria-hidden="true">★</span><span class="memory70front" aria-hidden="true">'+pic9(items[v].p)+'</span></button>').join('')+'</div></div>';
 const root=b.querySelector('.memory70stage'),cells=[...root.querySelectorAll('.memory70card')],count=root.querySelector('.memory70count');
 function paint(){for(const [i,el] of cells.entries()){
  const matched=pg.matched.has(i),open=pg.open.includes(i),show=matched||open;
  el.classList.toggle('memory70open',show);el.classList.toggle('memory70matched',matched);el.disabled=matched||open;
  el.setAttribute('aria-label',show?tx9(nm9(items[deck[i]]))+(matched?' · '+tx9(memory70found):''):tx9(memory70hidden)+' '+(i+1));
 }count.textContent=pg.matched.size/2+' / '+items.length}
 function flip(i){
  if(locked||waiting||busy9||!c.alive()||g!==game||pg.matched.has(i)||pg.open.includes(i))return;
  pg.open.push(i);paint();wait9();
  if(pg.open.length===1){ding9(true);if(voiceOn9())say9([nm9(items[deck[i]])]);return}
  const [x,y]=pg.open;pg.moves++;
  if(deck[x]===deck[y]){pg.matched.add(x);pg.matched.add(y);pg.open=[];paint();ding9(true);
   if(pg.matched.size===deck.length){locked=true;root.classList.add('memory70complete');saveCard17(g,q);g.at16++;delete g.memory70progress;c.good([memory70good]);return}
   if(voiceOn9())say9([memory70pair,nm9(items[deck[y]])])
  }else{waiting=true;c.bad([memory70retry],cells[y]);const close=()=>{if(!c.alive()||g!==game)return;pg.open=[];waiting=false;paint()};if(quality15)close();else setTimeout(close,1000)}
 }
 cells.forEach((el,i)=>el.onclick=()=>flip(i));
 root.querySelector('.memory70listen').onclick=()=>{if(!locked&&c.alive()&&voiceOn9()){wait9();say9([memory70prompt])}};
 paint();c.ask(memory70prompt,[memory70prompt]);c.demo=()=>{if(locked||waiting)return[];const x=pg.open[0]??deck.findIndex((v,i)=>!pg.matched.has(i)),y=deck.findIndex((v,i)=>i!==x&&v===deck[x]&&!pg.matched.has(i));return [cells[pg.open.length?y:x],cells[pg.open.length?x:y]].filter(Boolean)};
};