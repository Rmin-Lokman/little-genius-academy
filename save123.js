/* Original Malaysian savings activities; numeric input pairs are genuinely distinct, not artwork-reskinned records. */
const save123limited=id=>id==='save14',save123memo=new Map();
const save123hint='Sentuh atau seret pilihan ke tabung.|Tap or drag your choice to the savings jar.';
const save123good='Tahniah! Kamu bijak mengurus wang.|Well done! You managed the money wisely.';
const save123retry='Bagus mencuba. Dengar soalan dan cuba lagi.|Good try. Listen to the question and try again.';
const save123hear='Dengar pilihan|Listen to the choice',save123target='Tabung matlamat|Goal jar',save123saved='Sudah disimpan|Already saved',save123goal='Sasaran simpanan|Savings goal',save123more='Berapa lagi perlu disimpan?|How much more is needed?',save123added='Jumlah yang perlu ditambah ialah|The amount to add is',save123full='Matlamat tercapai!|Goal reached!',save123done='Tepat!|Correct!';
const save123amount=n=>n===0?'RM0':n<100?n+' sen':n%100===0?'RM'+n/100:'RM'+(n/100).toFixed(2);
const save123cashVoice=n=>n===0?[num9(0),'ringgit|ringgit']:n<100?[num9(n),'sen|sen']:[num9(Math.floor(n/100)),'ringgit|ringgit',...(n%100?[num9(n%100),'sen|sen']:[])];
const save123say=(bi)=>{
 const parts=bi.split('|');const nums=(x,l)=>x.replace(/RM(\d+)(?:\.(\d{2}))?/g,(_,a,b)=>{let n=num9(+a).split('|')[l];return n+' ringgit'+(b&&+b?' '+num9(+b).split('|')[l]+' sen':'')}).replace(/(\d+)\s+sen/g,(_,a)=>num9(+a).split('|')[l]+' sen');return nums(parts[0],0)+'|'+nums(parts[1],1)
};
function save123art(i,kind){
 return '<span class="save123art save123-'+kind+'" aria-hidden="true" data-art="'+i+'" data-kind="'+kind+'" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>'
}
const save123choice=(r,kind)=>'<span class="save123face">'+save123art(r.i,kind)+'<b>'+esc(tx9(kind==='right'?r.answer:r.wrong))+'</b></span>';
const save123numeric=(n)=>'<span class="save123token" data-cent="'+n+'"><i aria-hidden="true">'+(n>0&&n<100?'sen':'RM')+'</i><b>'+esc(save123amount(n))+'</b></span>';
const save123before=pool20;
pool20=function(m){
 if(!save123limited(m.id))return save123before(m);
 const a=age(),key=a+'-'+state.lang;if(save123memo.has(key))return save123memo.get(key);
 const out=save123rows.filter(r=>r.min<=a).map(r=>{
  const q=card24('save123','save123:lesson:'+r.tag,save123art(r.i,'scene'),[r.prompt],[[save123choice(r,'right'),[save123say(r.answer)]],[save123choice(r,'wrong'),[save123say(r.wrong)]]],Math.max(0,r.min-6));q.fact20='save123:lesson:'+r.tag;q.save123={kind:'lesson',...r};return q
 });
 const cap=a<=6?5:a===7?10:a===8?35:a===9?50:60;
 const add=(goal,have,min)=>{
  const amount=goal-have;if(amount<=0||goal===600&&have===300)return; // authored save-part arithmetic owns 6−3
  const step=goal<100?10:100,alternatives=[amount-step,amount+step,amount+2*step,amount-2*step,goal].filter(v=>v>=0&&v!==amount);
  const vals=[amount,...new Set(alternatives)].slice(0,a<=6?2:3);
  const fact=goal%100===0&&have%100===0?'-:'+(goal/100)+'.'+(have/100):'save123:cent:'+goal+'.'+have; // reuse old whole-ringgit semantic IDs
  const cue='<span class="save123amountcue" data-goal="'+goal+'" data-have="'+have+'">'+esc(save123amount(goal))+' − '+esc(save123amount(have))+'</span>';
  const q=card24('save123',fact,cue,[save123goal,...save123cashVoice(goal),save123saved,...save123cashVoice(have),save123more],vals.map(v=>[save123numeric(v),save123cashVoice(v)]),Math.max(0,min-6));
  q.fact20=fact;q.save123={kind:'number',goal,have,amount,vals,min,tag:'g'+goal+'-h'+have};out.push(q)
 };
 for(let goal=1;goal<=cap;goal++)for(let have=0;have<goal;have++)add(goal*100,have*100,goal<=5?6:goal<=10?7:goal<=35?8:goal<=50?9:10);
 if(a>=7)for(let goal=10;goal<=90;goal+=10)for(let have=0;have<goal;have+=10)add(goal,have,7);
 if(save123memo.size>=6)save123memo.delete(save123memo.keys().next().value);save123memo.set(key,out);return out
};
const save123oldBook=book19;
book19=function(m){
 const d=save123oldBook(m);if(!save123limited(m.id))return d;
 const lessons=d.bank16.filter(q=>q.save123?.kind==='lesson'),numbers=d.bank16.filter(q=>q.save123?.kind==='number'),mix=[];
 for(let i=0;i<Math.max(lessons.length,Math.ceil(numbers.length/2));i++){if(lessons[i])mix.push(lessons[i]);if(numbers[2*i])mix.push(numbers[2*i]);if(numbers[2*i+1])mix.push(numbers[2*i+1])}
 return {...d,bank16:mix}
};
const save123appropriate=appropriate34;appropriate34=(m,q,a)=>q.save123?a>=q.save123.min:save123appropriate(m,q,a);
const save123oldPrompt=prompt30;
prompt30=(m,q)=>{
 const r=q.save123;if(!r)return save123oldPrompt(m,q);
 if(r.kind==='lesson')return tx9(r.prompt);
 const goal=save123amount(r.goal),have=save123amount(r.have);
 return T('Sasaran '+goal+'. Sudah ada '+have+'. Berapa lagi?','Goal '+goal+'. Already saved '+have+'. How much more?')
};
const save123texts=()=>[...new Set([...save123rows.flatMap(r=>[r.display,r.prompt,save123say(r.answer),save123say(r.wrong),r.why]),save123hint,save123good,save123retry,save123hear,save123target,save123saved,save123goal,save123more,save123added,save123full,save123done,'ringgit|ringgit','sen|sen',...Array.from({length:101},(_,i)=>num9(i))])];
const save123English=new Set(save123texts().map(t=>t.split('|')[1]).filter(Boolean)),save123oldTexts=texts9;texts9=()=>[...save123oldTexts(),...save123texts()];
prompts16.save123=save123hint;const save123start=start9;start9=id=>save123limited(id)?begin17(id):save123start(id);
const save123engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.save123;if(!r)return save123engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;const opts=mix9([...q.opts]);g.lastChoices17=opts;
 const number=r.kind==='number',percent=number?Math.round(r.have/r.goal*100):0;
 const visible=number?'<div class="save123stats"><span>'+esc(tx9(save123goal))+'<b>'+esc(save123amount(r.goal))+'</b></span><span>'+esc(tx9(save123saved))+'<b data-have="'+r.have+'">'+esc(save123amount(r.have))+'</b></span></div>':'';
 const cue=number?'<span class="save123jarArt" aria-hidden="true"></span><span class="save123progress" role="progressbar" aria-valuemin="0" aria-valuemax="'+r.goal+'" aria-valuenow="'+r.have+'"><i style="width:'+percent+'%"></i></span>':save123art(r.i,'scene');
 b.innerHTML='<div class="stage16 save123stage '+(number?'save123number':'save123lesson')+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="save123board"><button type="button" class="save123target" data-t="jar" aria-label="'+esc(tx9(save123target))+'">'+visible+cue+'<span class="save123replay">'+vIcon9()+'</span><span class="save123result" hidden></span></button><div class="choices16 save123choices">'+opts.map((v,i)=>'<div class="save123tile"><button type="button" class="answer16 save123answer" data-v="'+i+'" aria-label="'+esc(number?save123amount(r.vals[q.opts.indexOf(v)]):tx9(v===q.right?r.answer:r.wrong))+'">'+v+'</button><button type="button" class="save123hear" aria-label="'+esc(tx9(save123hear))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.save123stage'),target=root.querySelector('.save123target'),buttons=[...root.querySelectorAll('.save123answer')],hear=[...root.querySelectorAll('.save123hear')];let locked=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&game===g;const say=words=>{if(alive()&&voiceOn9()){wait9();say9(words)}};
 for(const [i,el] of buttons.entries()){const v=opts[i];prepareAudio17(el,option17(q,v));el.setAttribute('aria-label',number?save123amount(r.vals[q.opts.indexOf(v)]):tx9(v===q.right?r.answer:r.wrong));hear[i].onclick=()=>say(option17(q,v))}
 target.onclick=()=>say([...q.voice,save123hint]);
 function move(el){
  if(!alive())return true;const i=+el.dataset.v,v=opts[i];
  if(v!==q.right){c.bad([save123retry],el);return true}
  locked=true;root.classList.add('save123complete');target.classList.add('save123pop');const result=target.querySelector('.save123result');result.hidden=false;result.innerHTML=number?'<b>'+esc(save123amount(r.amount))+'</b><span>'+esc(tx9(save123full))+'</span>':save123art(r.i,'right')+'<b>'+esc(tx9(save123done))+'</b>';
  if(number){target.querySelector('[data-have]').textContent=save123amount(r.goal);target.querySelector('[data-have]').dataset.have=r.goal;const bar=target.querySelector('.save123progress');bar.setAttribute('aria-valuenow',r.goal);bar.firstElementChild.style.width='100%'}
  saveCard17(g,q);g.at16++;el.classList.add('yes9');c.good(number?[save123good,save123added,...save123cashVoice(r.amount),save123full]:[save123good,r.why]);return true
 }
 dnd9(root,{can:(el,to)=>to.dataset.t==='jar',tap:move,drop:move});c.ask(number?prompt30(g.meta16||{id:g.id},q):r.display,[...q.voice,save123hint]);c.demo=()=>[buttons[opts.indexOf(q.right)],target]
};
