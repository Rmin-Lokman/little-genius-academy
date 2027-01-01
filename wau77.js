// An original kite workshop. Children complete an actual numbered sequence, not a recoloured copy.
const wau77limited=id=>id==='wau',wau77cache=new Map();
const wau77rules={up:'Nombor menaik|Ascending numbers',down:'Nombor menurun|Descending numbers'};
const wau77ask='Cari nombor yang hilang.|Find the missing number.',wau77blank='Kosong|Blank',wau77hint='Sentuh wau jawapan atau seret ke petak kosong.|Tap the right kite or drag it into the gap.',wau77good='Syabas! Susunan kamu betul.|Well done! Your sequence is correct.',wau77bad='Cuba lagi. Lihat perubahan nombor.|Try again. Look at how the numbers change.';
const wau77plus='Tambah|Add',wau77minus='Tolak|Subtract';
const wau77tasks=[],wau77pal=[['#e76341','#ffd165'],['#008daf','#73edcf'],['#7952b0','#eecbff'],['#ca435f','#ffc6d4'],['#237c53','#b8e886']];
for(let step=1;step<=10;step++)for(let start=1;start+3*step<=100;start++){
 const end=start+3*step;
 const min=end<=10&&step===1?4:end<=20&&step<=2?5:end<=50&&step<=5?6:7;
 // Each progression appears once; reversal and blank location do not create more question credits.
 const down=min>=5&&(start+step)%3===0;
 const sequence=Array.from({length:4},(_,i)=>down?end-i*step:start+i*step);
 const gap=min===4?3:1+(start+step*2)%3;
 wau77tasks.push({start,step,end,min,down,sequence,gap,answer:sequence[gap]})
}
const wau77id=r=>'wau77:'+r.start+':'+r.step;
function wau77opts(r){const cap=r.min===4?10:r.min===5?20:r.min===6?50:100;return [r.answer,...[r.answer-r.step,r.answer+r.step,r.answer-1,r.answer+1,r.answer-2,r.answer+2,1,cap].filter((v,i,a)=>v>=1&&v<=cap&&v!==r.answer&&a.indexOf(v)===i).slice(0,2)]}
function wau77kite(n,colour=0,empty=false){
 const [a,b]=wau77pal[colour%wau77pal.length];
 return '<span class="wau77kite'+(empty?' wau77empty':'')+'" style="--kite:'+a+';--trim:'+b+'"><span class="wau77cloth"><i></i><b>'+ (empty?'?':n)+'</b></span><i class="wau77tail"></i></span>'
}
const wau77cue=r=>'<span class="wau77line">'+r.sequence.map((n,i)=>'<span class="wau77slot'+(i===r.gap?' wau77gap':'')+'">'+wau77kite(n,(n+r.step)%5,i===r.gap)+'</span>').join('')+'</span>';
const wau77choice=(n,r)=>'<span class="wau77piece" data-kite="'+n+'">'+wau77kite(n,(n+r.step)%5)+'</span>';
const wau77voice=r=>[wau77ask,r.down?wau77minus:wau77plus,num9(r.step),...r.sequence.map((v,i)=>i===r.gap?wau77blank:num9(v))];
function wau77prompt(r){return tx9(wau77ask)+' '+tx9(r.down?wau77minus:wau77plus)+' '+r.step+': '+r.sequence.map((v,i)=>i===r.gap?'?':v).join(', ')+'.'}
const wau77oldPool=pool20;
pool20=function(m){if(!wau77limited(m.id))return wau77oldPool(m);const a=age(),k=a+'-'+state.lang;if(wau77cache.has(k))return wau77cache.get(k);
 const next=wau77tasks.filter(r=>r.min<=a).map(r=>{const vals=wau77opts(r),q=card24('wau77',wau77id(r),wau77cue(r),wau77voice(r),vals.map(v=>[wau77choice(v,r),[num9(v)]]),Math.max(0,r.min-2));q.wau77={...r,vals};return q});
 const result=wau77oldPool(m).concat(next);wau77cache.set(k,result);if(wau77cache.size>3)wau77cache.delete(wau77cache.keys().next().value);return result
};
const wau77oldBook=book19;book19=function(m){const r=wau77oldBook(m);if(wau77limited(m.id))r.bank16.sort((a,b)=>Number(!!b.wau77)-Number(!!a.wau77));return r};
const wau77oldPrompt=prompt30;prompt30=(m,q)=>q.wau77?wau77prompt(q.wau77):wau77oldPrompt(m,q);
const wau77texts=()=>[wau77ask,wau77blank,wau77hint,wau77good,wau77bad,wau77plus,wau77minus,...Object.values(wau77rules)];
const wau77oldTexts=texts9;texts9=()=>[...wau77oldTexts(),...wau77texts()];
const wau77English=new Set(wau77texts().map(x=>x.split('|')[1]));
prompts16.wau77=wau77hint;
const wau77priorStart=start9;start9=id=>wau77limited(id)?begin17(id):wau77priorStart(id);
const wau77priorEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.wau77)return wau77priorEngine(b,c,g);
 const r=q.wau77,opts=choices17(q,g),correct=opts.indexOf(q.right);if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;g.lastChoices17=opts;b.dataset.kind=q.type;let locked=false;
 b.innerHTML='<div class="stage16 wau77stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="wau77board"><button class="cue16 wau77target" type="button" data-t="kite" aria-label="'+esc(wau77prompt(r))+'">'+q.cue+'<span class="wau77tick" hidden>✓</span></button><div class="choices16 wau77choices" style="--wau-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="wau77tile"><button type="button" class="answer16 wau77answer" data-v="'+i+'">'+s+'</button><button type="button" class="wau77hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.wau77stage'),target=root.querySelector('.wau77target'),buttons=[...root.querySelectorAll('.wau77answer')],hear=[...root.querySelectorAll('.wau77hear')];
 function listen(words){if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}}
 target.onclick=()=>listen(q.voice);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);const name=words.map(tx9).join(' ');el.setAttribute('aria-label',name);hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+name);hear[i].onclick=()=>listen(words)});
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([wau77bad],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('wau77complete');target.querySelector('.wau77tick').hidden=false;
  const slot=target.querySelector('.wau77gap');slot.innerHTML=wau77kite(r.answer,(r.answer+r.step)%5);slot.classList.remove('wau77gap');
  saveCard17(g,q);g.at16++;c.good([num9(r.answer),wau77good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(wau77prompt(r),[...q.voice,wau77hint]);c.demo=()=>[buttons[correct],target]
};
