/* Original discovery board with local speech, two independently generated non-musical listening examples, and durable card history. */
const sense124limited=id=>id==='sense14',sense124memo=new Map();
const sense124hint='Sentuh atau seret pilihan ke gambar.|Tap or drag your choice to the picture.';
const sense124listenHint='Sentuh gambar untuk dengar bunyi, kemudian pilih.|Tap the picture to hear the sounds, then choose.';
const sense124hear='Dengar pilihan|Listen to the choice',sense124playLabel='Dengar bunyi|Play sound';
const sense124good='Hebat! Kamu bijak menggunakan deria.|Great! You are clever with your senses.';
const sense124retry='Bagus mencuba. Cuba sekali lagi.|Good try. Have another go.';
const sense124soundPlans={
 knocks:[[0,.085,170,.04],[.34,.085,170,.04],[.68,.085,170,.04]],
 duration:[[0,.20,430,.03],[.53,.65,430,.03]]
};
function sense124schedule(ac,tag,t0,onDone){
 const plan=sense124soundPlans[tag];if(!plan)return;
 for(const [j,[offset,len,hz,gain]] of plan.entries()){
  const osc=ac.createOscillator(),amp=ac.createGain(),start=t0+offset,end=start+len;
  osc.type=tag==='knocks'?'triangle':'sine';osc.frequency.setValueAtTime(hz,start);if(tag==='knocks')osc.frequency.exponentialRampToValueAtTime(95,end);
  amp.gain.setValueAtTime(0,start);amp.gain.linearRampToValueAtTime(gain,start+.012);amp.gain.linearRampToValueAtTime(0,end);
  osc.connect(amp);amp.connect(ac.destination);osc.start(start);osc.stop(end);if(j===plan.length-1&&onDone)osc.onended=onDone;
 }
}
let sense124stop=null;
const sense124oldHush=hush9;hush9=function(){sense124oldHush();sense124stop?.()};
async function sense124play(tag,el,alive){
 if(el.classList.contains('sense124playing'))return;
 const C=window.AudioContext||window.webkitAudioContext;if(!C){toast(T('Contoh bunyi tidak disokong.','Example sounds are not supported.'));return}
 if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
 hush9();let ac,done=false,times=[];
 try{
  ac=new C();el.classList.add('sense124playing');await ac.resume();if(!alive()){await ac.close();return}
  const completed=await new Promise(resolve=>{
   const finish=ok=>{if(done)return;done=true;for(const t of times)clearTimeout(t);el.classList.remove('sense124pulse');sense124stop=null;resolve(ok)};
   sense124stop=()=>{try{ac.close()}catch{}finish(false)};
   const start=.045;for(const [offset,len] of sense124soundPlans[tag]){
    times.push(setTimeout(()=>el.classList.add('sense124pulse'),(start+offset)*1000));
    times.push(setTimeout(()=>el.classList.remove('sense124pulse'),(start+offset+len)*1000));
   }
   sense124schedule(ac,tag,ac.currentTime+start,()=>finish(true));
   times.push(setTimeout(()=>finish(false),2500));
  });
  if(completed&&alive()&&ac.state!=='closed')el.dataset.heard='yes';if(ac.state!=='closed')await ac.close();
 }catch(e){try{await ac?.close()}catch{}toast(T('Tekan sekali lagi untuk dengar.','Tap again to listen.'))}
 finally{for(const t of times)clearTimeout(t);el.classList.remove('sense124playing','sense124pulse');sense124stop=null}
}
const sense124art=(r,kind)=>'<span class="sense124art sense124-'+kind+'" aria-hidden="true" data-art="'+r.i+'" data-kind="'+kind+'" style="background-position:'+(r.i%5*25)+'% '+(Math.floor(r.i/5)*25)+'%">'+(r.sound&&kind!=='scene'?'<i class="sense124badge">'+(r.sound==='knocks'?(kind==='right'?3:2):(kind==='right'?2:1))+'</i>':'')+'</span>';
const sense124choice=(r,kind)=>'<span class="sense124face">'+sense124art(r,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const sense124oldPool=pool20;
pool20=function(m){
 if(!sense124limited(m.id))return sense124oldPool(m);
 const key=age()+'-'+state.lang;if(sense124memo.has(key))return sense124memo.get(key);
 const base=sense124oldPool(m),fresh=sense124rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('sense124','sense124:'+r.tag,sense124art(r,'scene'),[r.prompt],[[sense124choice(r,'right'),[r.answer]],[sense124choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-3));q.fact20='sense124:'+r.tag;q.sense124=r;return q
 });
 const out=base.concat(fresh);if(sense124memo.size>=6)sense124memo.delete(sense124memo.keys().next().value);sense124memo.set(key,out);return out
};
const sense124oldBook=book19;
book19=function(m){const d=sense124oldBook(m);if(!sense124limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.sense124)-Number(!!a.sense124))}};
const sense124oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.sense124?a>=q.sense124.min:sense124oldAppropriate(m,q,a);
const sense124oldPrompt=prompt30;prompt30=(m,q)=>q.sense124?tx9(q.sense124.prompt):sense124oldPrompt(m,q);
const sense124texts=()=>[...new Set([...sense124rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),sense124hint,sense124listenHint,sense124hear,sense124playLabel,sense124good,sense124retry])];
const sense124English=new Set(sense124texts().map(x=>x.split('|')[1]).filter(Boolean)),sense124oldTexts=texts9;texts9=()=>[...sense124oldTexts(),...sense124texts()];
prompts16.sense124=sense124hint;
const sense124start=start9;start9=id=>sense124limited(id)?begin17(id):sense124start(id);
const sense124engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.sense124;if(!r)return sense124engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const tone=!!r.sound,hint=tone?sense124listenHint:sense124hint;
 b.innerHTML='<div class="stage16 sense124stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="sense124board"><button type="button" class="sense124target" data-t="discovery" aria-label="'+esc(tx9(tone?sense124playLabel:r.prompt))+'">'+sense124art(r,'scene')+'<span class="sense124replay">'+vIcon9()+(tone?'<b>'+esc(tx9(sense124playLabel))+'</b>':'')+'</span><span class="sense124result" hidden></span><span class="sense124check" hidden aria-hidden="true">✓</span></button><div class="choices16 sense124choices">'+opts.map((v,i)=>'<div class="sense124tile"><button class="answer16 sense124answer" type="button" data-v="'+i+'">'+v+'</button><button class="sense124hear" type="button" aria-label="'+esc(tx9(sense124hear)+': '+tx9(v===q.right?r.answer:r.wrong))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.sense124stage'),target=root.querySelector('.sense124target'),buttons=[...root.querySelectorAll('.sense124answer')],hears=[...root.querySelectorAll('.sense124hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].onclick=()=>say(words)});
 target.onclick=()=>{if(!alive())return;if(tone)sense124play(r.sound,target,alive);else say([...q.voice,hint])};
 function check(el){
  if(!alive())return true;const v=opts[+el.dataset.v];if(v!==q.right){c.bad([sense124retry],el);return true}
  locked=true;el.classList.add('yes9');root.classList.add('sense124complete');const result=target.querySelector('.sense124result');result.innerHTML=sense124art(r,'right');result.hidden=false;target.querySelector('.sense124check').hidden=false;target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([sense124good,r.answer,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='discovery',tap:check,drop:check});c.ask(r.display,[...q.voice,hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
