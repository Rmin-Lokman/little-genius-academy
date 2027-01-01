// Numeral-to-quantity matching. Exact object counts and base-ten manipulatives.
const pair99limited=id=>id==='numPair12',pair99memo=new Map();
const pair99prefix='Padankan nombor|Match the number';
const pair99suffix='dengan kumpulan yang sama banyak.|to the group with the same quantity.';
const pair99hint='Sentuh kad kumpulan atau seret ke nombor.|Tap a group card or drag it to the number.';
const pair99sumHint='Kira kedua-dua kumpulan. Cari kad yang sama jumlahnya.|Count both groups. Find the card with the same total.';
const pair99good='Tahniah! Padanan kamu betul.|Well done! Your match is correct.';
const pair99retry='Bagus mencuba. Kira sekali lagi.|Good try. Count again.';
const pair99hear='Dengar bilangan|Listen to the quantity';
const pair99hundred='Ratus|Hundreds',pair99ten='Puluh|Tens',pair99one='Sa|Ones';
const pair99parts=n=>[[100,Math.floor(n/100),pair99hundred],[10,Math.floor(n/10)%10,pair99ten],[1,n%10,pair99one]].filter(x=>x[1]);
const pair99voice=n=>[pair99prefix,...digits22(n),pair99suffix];
const pair99line=n=>'Padankan nombor '+n+' dengan kumpulan yang sama banyak.|Match the number '+n+' to the group with the same quantity.';
const pair99art=i=>'<i class="pair99art" aria-hidden="true" data-art="'+i+'" style="background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>';
const pair99objects=(n,art)=>'<span class="pair99objects" data-quantity="'+n+'" data-count="'+n+'" data-size="'+Math.min(n,5)+'">'+Array.from({length:n},()=>pair99art(art)).join('')+'</span>';
function pair99model(n,art){
 if(n<=10)return pair99objects(n,art);
 return '<span class="pair99model" data-quantity="'+n+'">'+pair99parts(n).map(([u,k,label])=>'<span class="pair99row unit'+u+'" data-unit="'+u+'" data-count="'+k+'"><b>'+esc(tx9(label))+' <strong class="pair99groupCount">'+k+'</strong></b><span class="pair99blocks">'+Array.from({length:k},()=>'<i class="pair99block"></i>').join('')+'</span></span>').join('')+'</span>'
}
const pair99beforePool=pool20;
pool20=function(m){
 if(!pair99limited(m.id))return pair99beforePool(m);const key=age()+'-'+state.lang;if(pair99memo.has(key))return pair99memo.get(key);
 const rows=pair99beforePool(m).map(old=>{
  const n=+old.fact20.slice(9),art=(n-1)%25;
  return {...old,type:'pair99',cue:'<b class="pair99numeral">'+n+'</b>',voice:pair99voice(n),pair99:{kind:'numeral',n,art,line:pair99line(n)}}
 });
 for(const [i,r] of pair99rows.entries()){
  const [a,b,artA,artB,art,line]=r,n=a+b,opts=smartOptions25(n,Math.max(n,countLimit34(age())),1);
  const q=card24('pair99','pair99:combine:'+a+'/'+b,pair99objects(a,artA)+'<b>+</b>'+pair99objects(b,artB),[line],opts,0);
  q.fact20='pair99:combine:'+a+'/'+b;q.pair99={kind:'combine',a,b,n,artA,artB,art,line};rows.push(q)
 }
 if(pair99memo.size>=6)pair99memo.delete(pair99memo.keys().next().value);pair99memo.set(key,rows);return rows
};
const pair99oldAppropriate=appropriate34;
appropriate34=function(m,q,a){if(q.pair99?.kind==='combine')return q.pair99.n<=Math.min(10,countLimit34(a));return pair99oldAppropriate(m,q,a)};
const pair99oldPrompt=prompt30;prompt30=(m,q)=>q.pair99?tx9(q.pair99.line):pair99oldPrompt(m,q);
const pair99oldOption=option17;option17=(q,s)=>q.pair99&&/^\d+$/.test(s)?digits22(+s):pair99oldOption(q,s);
const pair99oldTexts=texts9;
const pair99texts=()=>[...new Set([pair99prefix,pair99suffix,pair99hint,pair99sumHint,pair99good,pair99retry,pair99hear,pair99hundred,pair99ten,pair99one,...pair99rows.map(r=>r[5])])];
texts9=()=>[...pair99oldTexts(),...pair99texts()];const pair99English=new Set(pair99texts().map(v=>v.split('|')[1]).filter(Boolean));
prompts16.pair99=pair99hint;const pair99start=start9;start9=id=>pair99limited(id)?begin17(id):pair99start(id);
const pair99beforeEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.pair99;if(!r)return pair99beforeEngine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 const combine=r.kind==='combine',targetHtml=combine?'<div class="pair99combine">'+pair99objects(r.a,r.artA)+'<b>+</b>'+pair99objects(r.b,r.artB)+'</div>':'<b class="pair99numeral">'+r.n+'</b>';
 b.innerHTML='<div class="stage16 pair99stage" data-pair-kind="'+r.kind+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pair99board"><button type="button" class="cue16 pair99target" data-t="match" aria-label="'+esc(tx9(r.line))+'">'+targetHtml+'<span class="pair99check" hidden>✓</span></button><div class="choices16 pair99choices">'+opts.map((s,i)=>'<div class="pair99tile"><button type="button" class="answer16 pair99answer" data-v="'+i+'">'+pair99model(+s,r.art)+'</button><button type="button" class="pair99listen" aria-label="'+esc(tx9(pair99hear))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.pair99stage'),target=root.querySelector('.pair99target'),buttons=[...root.querySelectorAll('.pair99answer')],hears=[...root.querySelectorAll('.pair99listen')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 function read(words,el){if(!can()||!voiceOn9())return;el?.classList.add('pair99pulse');wait9();say9(words);setTimeout(()=>el?.classList.remove('pair99pulse'),300)}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',esc(words.map(tx9).join(' ')));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(!can())return true;if(+el.dataset.v!==correct){c.bad([pair99retry],el);return true}
  locked=true;el.classList.add('hit16');target.querySelector('.pair99check').hidden=false;root.classList.add('pair99complete');saveCard17(g,q);g.at16++;c.good([...digits22(r.n),pair99good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[buttons[correct],target];c.ask(r.line,[...q.voice,combine?pair99sumHint:pair99hint])
};
