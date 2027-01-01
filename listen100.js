// Contextual listening: original visual choices, spoken daily-life instructions.
const listen100limited=id=>id==='listen15',listen100memo=new Map();
const listen100hint='Dengar arahan. Sentuh gambar yang betul.|Listen to the instruction. Tap the correct picture.';
const listen100hear='Dengar pilihan|Listen to the choice';
const listen100good='Tahniah! Kamu mendengar dengan baik.|Well done! You listened carefully.';
const listen100retry='Bagus mencuba. Dengar semula dan cuba lagi.|Good try. Listen again and try again.';
const listen100targetText='Dengar semula|Listen again';
const listen100art=i=>'<span class="listen100art'+(i>=25?' listen101art':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const listen100choice=i=>'<span class="listen100choice">'+listen100art(i)+'<b>'+esc(tx9(listen100rows[i][2]))+'</b></span>';
const listen100aliases={cap:['hat'],bag:['schoolbag','backpack','school bag'],flashlight:['flashlight','lampu suluh'],clock:['watch','wall clock'],bottle:['bottle','botol'],bin:['dustbin','bin','trash can'],storybook:['storybook','story book','buku cerita'],eraser:['rubber','getah pemadam'],key:['anak kunci'],fan:['fan','kipas'],net:['mosquito netting'],helmet:['helmet'],signals:['traffic light','lampu trafik'],crossing:['zebra crossing'],scale:['scale','timbang'],mop:['mop'],peg:['clothes pin'],kettle:['kettle','cerek']};
const listen100oldPool=pool20;pool20=function(m){
 if(!listen100limited(m.id))return listen100oldPool(m);const key=age()+'-'+state.lang;if(listen100memo.has(key))return listen100memo.get(key);
 const eligible=listen100rows.map((r,i)=>[r,i]).filter(([r])=>r[0]<=age());
 const norm=v=>String(v||'').trim().toLowerCase();
 const retired=new Set(eligible.flatMap(([r])=>[...r[2].split('|'),...(listen100aliases[r[1]]||[])]).map(norm));
 const older=listen100oldPool(m).filter(q=>{
  // Nonreaders must select pictures, not written words.
  if(age()<=4&&q.type==='hear21')return false;
  const fact=norm(q.fact20).replace(/^(name|word):/,'');
  const names=[fact,q.whole21,...(q.voice||[]).flatMap(v=>String(v).split('|'))].map(norm);
  return !names.some(v=>retired.has(v))
 });
 const next=eligible.map(([[min,tag,name,line,wrong],i])=>{
  const ids=[i,...wrong.slice(0,age()<=3?1:2)],q=card24('listen100','listen100:use:'+tag,'♫',[line],ids.map(j=>[listen100choice(j),[listen100rows[j][2]]]),Math.max(0,min-2));
  q.listen100={i,min,tag,name,line,ids};return q
 });
 const bank=[...next,...older];if(listen100memo.size>=6)listen100memo.delete(listen100memo.keys().next().value);listen100memo.set(key,bank);return bank
};
const listen100oldBook=book19;book19=function(m){const b=listen100oldBook(m);if(listen100limited(m.id))b.bank16.sort((x,y)=>Number(!!y.listen100)-Number(!!x.listen100));return b};
const listen100oldPrompt=prompt30;prompt30=(m,q)=>q.listen100?tx9(q.listen100.line):listen100oldPrompt(m,q);
const listen100oldTexts=texts9;const listen100texts=()=>[...new Set([...listen100rows.flatMap(r=>r.slice(2,4)),listen100hint,listen100hear,listen100good,listen100retry,listen100targetText])];
texts9=()=>[...listen100oldTexts(),...listen100texts()];const listen100English=new Set(listen100texts().map(v=>v.split('|')[1]).filter(Boolean));
prompts16.listen100=listen100hint;const listen100oldStart=start9;start9=id=>listen100limited(id)?begin17(id):listen100oldStart(id);
const listen100engine=ENG9.quest16;ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.listen100;if(!r)return listen100engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 listen100stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="listen100board"><button type="button" class="cue16 listen100target" data-t="listen" aria-label="'+esc(tx9(listen100targetText))+'"><span class="listen100speaker">'+vIcon9()+'</span><b>'+esc(tx9(listen100targetText))+'</b><span class="listen100check" hidden>✓</span></button><div class="choices16 listen100choices">'+opts.map((v,i)=>'<div class="listen100tile"><button type="button" class="answer16 listen100answer" data-v="'+i+'">'+v+'</button><button type="button" class="listen100hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.listen100stage'),target=root.querySelector('.listen100target'),optsEl=[...root.querySelectorAll('.listen100answer')],hears=[...root.querySelectorAll('.listen100hear')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 async function read(words,el){if(!can())return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el.classList.add('speaking42');wait9();await say9(words);el.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 optsEl.forEach((e,i)=>{const w=option17(q,opts[i]);prepareAudio17(e,w);e.setAttribute('aria-label',tx9(w[0]));hears[i].setAttribute('aria-label',tx9(listen100hear)+': '+tx9(w[0]));hears[i].onclick=()=>read(w,hears[i])});
 function check(el){if(!can())return true;if(+el.dataset.v!==correct){c.bad([listen100retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('listen100complete');target.querySelector('.listen100check').hidden=false;saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),listen100good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[optsEl[correct],target];c.ask(r.line,[...q.voice,listen100hint])
};
