// Balloon party: original 3D interactive balloons, one stored identity per concept.
const pop80limited=id=>id==='pop14',pop80memo=new Map();
const pop80hint='Sentuh belon untuk memecahkannya dalam permainan.|Tap a balloon to pop it in the game.';
const pop80good='Hebat! Kamu pilih warna yang betul.|Great! You chose the right colour.';
const pop80retry='Tidak mengapa. Lihat warna dan cuba lagi.|That is okay. Look at the colours and try again.';
const pop80hear='Dengar warna|Listen to the colour';
const pop80art=i=>'<span class="pop80art" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const pop80bubble=(key,i)=>'<span class="pop80choice" data-colour="'+key+'"><span class="pop80bubble" style="--balloon:'+pop80col[key][1]+';--tilt:'+([-5,4,-2,5][(i+key.length)%4])+'deg"><i></i><em></em></span><b>'+esc(key==='amber'?T('Ambar','Amber'):tx9(pop80col[key][0]))+'</b><span class="pop80burst" aria-hidden="true">✓</span></span>';
const pop80oldPool=pool20;
pool20=function(m){
 if(!pop80limited(m.id))return pop80oldPool(m);
 const a=age(),key=a+'-'+state.lang;if(pop80memo.has(key))return pop80memo.get(key);
 const base=pop80oldPool(m),next=[],used=new Set();
 for(const [i,row] of pop80rows.entries()){
 const [min,tag,line,answer,wrong1,wrong2,why,replacement]=row;
 const old=replacement?base.find(q=>q.fact20==='target:'+pop80col[answer][0].split('|')[0]):null;
 if((replacement&&!old)||(!replacement&&min>a))continue;
 const keys=[answer,wrong1,...(a>=5?[wrong2]:[])];
 const q=card24('pop80','pop80:'+tag,pop80art(i),[line],keys.map(k=>[pop80bubble(k,i),[pop80col[k][0]]]),Math.max(0,min-2));
 if(old){q.key=old.key;q.fact20=old.fact20;q.semanticKey=signature17(m,old);used.add(old);ids17.set(q,identity17(m,old))}
 q.pop80={min,tag,i,answer,why,replacement,keys};next.push(q)
 }
 const merged=base.filter(q=>!used.has(q)).concat(next);pop80memo.set(key,merged);return merged
};
const pop80oldBook=book19;
book19=function(m){
 const deck=pop80oldBook(m);if(!pop80limited(m.id))return deck;
 // Prioritise new illustrations only within the fresh / sister-history groups.
 const related=new Set(shared32.filter(v=>v.includes(m.id)).flat().filter(id=>id!==m.id));
 const seen=new Set([...related].flatMap(id=>reads20(id)));
 deck.bank16.sort((a,b)=>Number(seen.has(identity17(m,a)))-Number(seen.has(identity17(m,b)))||Number(!!b.pop80)-Number(!!a.pop80));
 return deck
};
const pop80oldPrompt=prompt30;prompt30=(m,q)=>q.pop80?tx9(q.voice[0]):pop80oldPrompt(m,q);
const pop80oldTexts=texts9,pop80texts=()=>[...new Set([...pop80rows.flatMap(r=>[r[2],r[6]]),...Object.values(pop80col).map(v=>v[0]),pop80hint,pop80good,pop80retry,pop80hear])];
texts9=()=>[...pop80oldTexts(),...pop80texts()];const pop80English=new Set(pop80texts().map(x=>x.split('|')[1]));
prompts16.pop80=pop80hint;
const pop80start=start9;start9=id=>pop80limited(id)?begin17(id):pop80start(id);
const pop80engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.pop80)return pop80engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 pop80stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pop80board"><button class="cue16 pop80target" type="button" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="pop80tick" hidden aria-hidden="true">✓</span></button><div class="choices16 pop80choices" style="--pop-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="pop80tile"><button type="button" class="answer16 pop80answer" data-v="'+i+'">'+s+'</button><button type="button" class="pop80listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.pop80stage'),target=root.querySelector('.pop80target'),buttons=[...root.querySelectorAll('.pop80answer')],hears=[...root.querySelectorAll('.pop80listen')];
 function read(words){if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}}
 target.onclick=()=>read(q.voice);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(pop80hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words);el.onclick=()=>{
 if(locked||busy9||!c.alive()||g!==game)return;
 if(i!==correct){c.bad([pop80retry],el);return}
 locked=true;el.classList.add('hit16','pop80popped');root.classList.add('pop80complete');target.querySelector('.pop80tick').hidden=false;saveCard17(g,q);g.at16++;c.good([words[0],q.pop80.why,pop80good])
 }});
 c.ask(q.voice[0],[...q.voice,pop80hint]);c.demo=()=>[buttons[correct]]
};
