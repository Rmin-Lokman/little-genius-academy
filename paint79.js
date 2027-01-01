// Original virtual paint workshop. Recipe scaling is one mathematical task per ingredient pair and batch count.
const paint79limited=id=>id==='swap14',paint79cache=new Map();
const paint79blue='Cat biru|Blue paint',paint79white='Cat putih|White paint',paint79batches='Bekas|Batches',paint79batch='Bekas|Batch',paint79recipe='Sukatan satu bekas|Recipe for one batch';
const paint79question={all:'Berapa jumlah cat?|How much paint altogether?',blue:'Berapa cat biru diperlukan?|How much blue paint is needed?',white:'Berapa cat putih diperlukan?|How much white paint is needed?'};
const paint79short={all:'Jumlah cat|Total paint',blue:'Cat biru|Blue paint',white:'Cat putih|White paint'};
const paint79hint='Sentuh atau seret bekas sukatan ke dinding.|Tap a measuring pot or drag it to the wall.';
const paint79good='Syabas! Sukatan cat tepat.|Well done! Your paint measure is right.',paint79retry='Cuba lagi. Semak sukatan dan bilangan bekas.|Try again. Check the recipe and number of batches.';
const paint79unit=n=>n===1?'cawan|cup':'cawan|cups',paint79words=n=>[num9(n),paint79unit(n)],paint79display=n=>n+' '+tx9(paint79unit(n));
const paint79tasks=[];
for(let n=1;n<=5;n++)for(let blue=1;blue<=15;blue++)for(let white=1;white<=15;white++){
 const total=(blue+white)*n;if(total>100)continue;
 const min=n===1&&total<=10?5:n<=2&&total<=20?6:n<=3&&total<=50?7:8;
 // Count a recipe only once; the same operands are not credited as several questions.
 const target=n===1?'all':(['all','blue','white'][(blue+2*white+n)%3]);
 const answer=n*(target==='all'?blue+white:target==='blue'?blue:white);
 paint79tasks.push({blue,white,n,total,target,answer,min})
}
const paint79id=r=>'paint79:'+r.blue+':'+r.white+':'+r.n;
function paint79opts(r){
 const cap=r.min===5?10:r.min===6?20:r.min===7?50:100,a=r.answer;
 return [a,...[a-1,a+1,a-r.n,a+r.n,a-2,a+2,0,cap].filter((v,i,arr)=>v>=0&&v<=cap&&v!==a&&arr.indexOf(v)===i).slice(0,2)]
}
// This is a virtual illustrative blue/white tint, not a promise about how real pigments mix.
const paint79mix=r=>{let w=r.white/(r.blue+r.white);return 'rgb('+[26,113,200].map(v=>Math.round(v+(245-v)*w)).join(',')+')'};
function paint79pot(n,kind,u=false){
 const hue=kind==='blue'?'#1679cb':kind==='white'?'#f8fbff':'#6baed7';
 return '<span class="paint79pot" style="--paint:'+hue+'"><span class="paint79rim"></span><span class="paint79can"><i class="paint79paint"></i><b>'+n+'</b></span><span class="paint79foot"></span></span>';
}
function paint79cue(r){return '<span class="paint79cue"><span class="paint79ingredients"><span class="paint79ing">'+paint79pot(r.blue,'blue')+'<b>'+esc(tx9(paint79blue))+'</b></span><strong>+</strong><span class="paint79ing">'+paint79pot(r.white,'white')+'<b>'+esc(tx9(paint79white))+'</b></span></span><span class="paint79scene"><span class="paint79canvas" style="--mix:'+paint79mix(r)+'"><span class="paint79stroke"></span><span class="paint79roller"><i></i></span><span class="paint79batch">× '+r.n+'</span></span><b>'+esc(tx9(paint79short[r.target]))+'</b></span></span>'}
const paint79choice=(n,r)=>'<span class="paint79choice" data-paint="'+n+'">'+paint79pot(n,r.target==='all'?'mix':r.target)+'<b>'+esc(paint79display(n))+'</b></span>';
function paint79prompt(r){return T('1 bekas: ','1 batch: ')+paint79display(r.blue)+T(' biru',' blue')+' + '+paint79display(r.white)+T(' putih',' white')+'. '+r.n+' '+T('bekas',r.n===1?'batch':'batches')+'. '+tx9(paint79question[r.target])}
function paint79voice(r){return [paint79recipe,num9(r.blue),paint79unit(r.blue),paint79blue,num9(r.white),paint79unit(r.white),paint79white,num9(r.n),r.n===1?paint79batch:paint79batches,paint79question[r.target]]}
const paint79oldPool=pool20;
pool20=function(m){if(!paint79limited(m.id))return paint79oldPool(m);const a=age(),k=a+'-'+state.lang;if(paint79cache.has(k))return paint79cache.get(k);
 const next=paint79tasks.filter(r=>r.min<=a).map(r=>{const vals=paint79opts(r),q=card24('paint79',paint79id(r),paint79cue(r),paint79voice(r),vals.map(v=>[paint79choice(v,r),paint79words(v)]),Math.max(0,r.min-2));q.paint79={...r,vals};return q});
 const result=paint79oldPool(m).concat(next);paint79cache.set(k,result);if(paint79cache.size>3)paint79cache.delete(paint79cache.keys().next().value);return result
};
const paint79oldBook=book19;book19=function(m){const r=paint79oldBook(m);if(paint79limited(m.id))r.bank16.sort((a,b)=>Number(!!b.paint79)-Number(!!a.paint79));return r};
const paint79oldPrompt=prompt30;prompt30=(m,q)=>q.paint79?paint79prompt(q.paint79):paint79oldPrompt(m,q);
const paint79texts=()=>[...new Set([paint79blue,paint79white,paint79batches,paint79batch,paint79recipe,...Object.values(paint79question),...Object.values(paint79short),paint79hint,paint79good,paint79retry,'cawan|cup','cawan|cups'])];
const paint79oldTexts=texts9;texts9=()=>[...paint79oldTexts(),...paint79texts()];const paint79English=new Set(paint79texts().map(x=>x.split('|')[1]));
prompts16.paint79=paint79hint;const paint79priorStart=start9;start9=id=>paint79limited(id)?begin17(id):paint79priorStart(id);
const paint79priorEngine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.paint79)return paint79priorEngine(b,c,g);
 const r=q.paint79,opts=choices17(q,g),correct=opts.indexOf(q.right);if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;g.lastChoices17=opts;b.dataset.kind=q.type;let locked=false;
 b.innerHTML='<div class="stage16 paint79stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="paint79board"><button class="cue16 paint79target" type="button" data-t="paint" aria-label="'+esc(paint79prompt(r))+'">'+q.cue+'<span class="paint79tick" hidden>✓</span></button><div class="choices16 paint79choices" style="--paint-options:'+opts.length+'">'+opts.map((s,i)=>'<div class="paint79tile"><button type="button" class="answer16 paint79answer" data-v="'+i+'">'+s+'</button><button type="button" class="paint79hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.paint79stage'),target=root.querySelector('.paint79target'),buttons=[...root.querySelectorAll('.paint79answer')],hear=[...root.querySelectorAll('.paint79hear')];
 function listen(words){if(!locked&&!busy9&&c.alive()&&voiceOn9()){wait9();say9(words)}}
 target.onclick=()=>listen(q.voice);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);const name=words.map(tx9).join(' ');el.setAttribute('aria-label',name);hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+name);hear[i].onclick=()=>listen(words)});
 function check(el){if(locked||busy9||!c.alive()||game!==g)return true;if(+el.dataset.v!==correct){c.bad([paint79retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('paint79complete');target.querySelector('.paint79tick').hidden=false;
  target.querySelector('.paint79canvas').dataset.painted=String(r.answer);
  saveCard17(g,q);g.at16++;c.good([...paint79words(r.answer),paint79good]);return true}
 dnd9(root,{tap:check,drop:check});c.ask(paint79prompt(r),[...q.voice,paint79hint]);c.demo=()=>[buttons[correct],target]
};
