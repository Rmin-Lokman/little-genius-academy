const sense86limited=id=>id==='sense14',sense86memo=new Map();
const sense86hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const sense86good='Syabas! Kamu bijak.|Well done! You did it.';
const sense86retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const sense86hear='Dengar pilihan|Listen to the choice';
const sense86toneHint='Sentuh gambar untuk dengar dua bunyi. Kemudian pilih.|Tap the picture to listen to two sounds. Then choose.';
const sense86toneLabel='Dengar contoh bunyi|Listen to example sounds';
const sense86tonePlans={'compare-pitch':[[620,.045],[250,.045]],'compare-loudness':[[400,.015],[400,.045]]};
// Non-musical, isolated synthetic comparison tones; generated locally with bounded signal gain.
function sense86schedule(ctx,tag,t0,onDone){
 const plan=sense86tonePlans[tag];if(!plan)return;
 for(const [j,[hz,gain]] of plan.entries()){
  const osc=ctx.createOscillator(),amp=ctx.createGain(),start=t0+j*.64,end=start+.42;osc.type='sine';osc.frequency.setValueAtTime(hz,start);amp.gain.setValueAtTime(0,start);amp.gain.linearRampToValueAtTime(gain,start+.035);amp.gain.setValueAtTime(gain,end-.035);amp.gain.linearRampToValueAtTime(0,end);osc.connect(amp);amp.connect(ctx.destination);osc.start(start);osc.stop(end);if(j===1&&onDone)osc.onended=onDone;
 }
}
async function sense86playTone(tag,el,alive){
 if(el.classList.contains('playing86'))return;const C=window.AudioContext||window.webkitAudioContext;if(!C){toast(T('Contoh bunyi tidak disokong pada peranti ini.','This device does not support the example tones.'));return}
 let ac;try{ac=new C();el.classList.add('playing86');await ac.resume();if(!alive()){await ac.close();return}await new Promise(resolve=>sense86schedule(ac,tag,ac.currentTime+.055,resolve));el.dataset.heard='yes';await ac.close()}catch(e){try{await ac?.close()}catch{}toast(T('Cuba tekan bunyi sekali lagi.','Try playing the sounds again.'))}finally{el.classList.remove('playing86')}
}

const sense86art=i=>'<span class="sense86art '+(i>=50?'sense86wrongart':i>=25?'sense86optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const sense86choice=(t,i)=>'<span class="sense86choice '+(i===null?'sense86words':'')+'">'+(i===null?'':sense86art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const sense86oldPool=pool20;
pool20=function(m){
 if(!sense86limited(m.id))return sense86oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(sense86memo.has(key))return sense86memo.get(key);
 const base=sense86oldPool(m),next=sense86rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('sense86','sense86:'+id+':'+tag,sense86art(i),[line],[[sense86choice(answer,artRight),[answer]],[sense86choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.sense86={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);sense86memo.set(key,merged);return merged
};
const sense86oldBook=book19;
book19=function(m){const b=sense86oldBook(m);if(sense86limited(m.id))b.bank16.sort((a,b)=>Number(!!b.sense86)-Number(!!a.sense86));return b};
const sense86oldPrompt=prompt30;
prompt30=(m,q)=>q.sense86?tx9(q.voice[0]):sense86oldPrompt(m,q);
const sense86oldTexts=texts9;
const sense86texts=()=>[...new Set([...sense86rows.flatMap(r=>r.slice(4,8)),sense86hint,sense86good,sense86retry,sense86hear,sense86toneHint,sense86toneLabel])];
texts9=()=>[...sense86oldTexts(),...sense86texts()];
const sense86English=new Set(sense86texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.sense86=sense86hint;
const sense86start=start9;start9=id=>sense86limited(id)?begin17(id):sense86start(id);
const sense86engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.sense86)return sense86engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;const tone=!!sense86tonePlans[q.sense86.tag],hint=tone?sense86toneHint:sense86hint;
 b.innerHTML='<div class="stage16 sense86stage" data-game="'+q.sense86.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="sense86board"><button class="cue16 sense86target" type="button" data-t="sense" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+(tone?'<span class="sense86toneBadge" aria-hidden="true">'+vIcon9()+esc(tx9(sense86toneLabel))+'</span>':'')+'<span class="sense86result" hidden aria-hidden="true"></span><span class="sense86check" hidden aria-hidden="true">✓</span></button><div class="choices16 sense86choices">'+opts.map((s,i)=>'<div class="sense86tile"><button type="button" class="answer16 sense86answer" data-v="'+i+'">'+s+'</button><button type="button" class="sense86listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.sense86stage'),target=root.querySelector('.sense86target'),buttons=[...root.querySelectorAll('.sense86answer')],hears=[...root.querySelectorAll('.sense86listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 if(tone){target.setAttribute('aria-label',tx9(sense86toneLabel));target.onclick=()=>{if(!locked&&!busy9&&c.alive()&&g===game)sense86playTone(q.sense86.tag,target,()=>c.alive()&&g===game&&!locked)}}else target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(sense86hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([sense86retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('sense86complete');target.querySelector('.sense86check').hidden=false;const result=target.querySelector('.sense86result');result.innerHTML=sense86art(q.sense86.artRight);result.hidden=false;target.setAttribute('aria-label',tx9(q.sense86.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.sense86.why,sense86good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,hint]);c.demo=()=>[buttons[correct],target]
};
