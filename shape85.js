const shape85limited=id=>id==='bentukCari',shape85memo=new Map();
const shape85hint='Sentuh atau seret pilihan yang betul.|Tap or drag the correct choice.';
const shape85good='Syabas! Kamu bijak.|Well done! You did it.';
const shape85retry='Bagus mencuba. Lihat dan cuba lagi.|Good try. Look and try again.';
const shape85hear='Dengar pilihan|Listen to the choice';
const shape85sprite=i=>'<span class="shape85art '+(i>=50?'shape85wrongart':i>=25?'shape85optart':'')+'" aria-hidden="true" data-art="'+i+'" style="background-position:'+(i%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
// Exact geometric choices on diagrams where AI-generated side lengths/angles may be approximate.
const shape85proof={34:[[120,25],[215,120],[120,215],[25,120]],59:[[63,42],[213,42],[177,198],[27,198]],43:[[40,35],[40,205],[205,205]],68:[[120,35],[30,35+90*Math.sqrt(3)],[210,35+90*Math.sqrt(3)]],44:[[120,24],[61,205],[179,205]],69:[[48,48],[32,205],[210,205]],45:[[45,48],[28,210],[217,210]],70:[[120,35],[30,35+90*Math.sqrt(3)],[210,35+90*Math.sqrt(3)]],46:Array.from({length:5},(_,j)=>[120+92*Math.cos(-Math.PI/2+j*2*Math.PI/5),120+92*Math.sin(-Math.PI/2+j*2*Math.PI/5)]),71:[[113,29],[210,85],[182,209],[48,187],[28,90]]};
const shape85art=i=>shape85proof[i]?'<span class="shape85art shape85diagram" aria-hidden="true" data-art="'+i+'"><canvas class="shape85proof" data-proof="'+i+'" width="240" height="240"></canvas></span>':shape85sprite(i);
function shape85draw(root){for(const canvas of root.querySelectorAll('canvas.shape85proof')){const i=+canvas.dataset.proof,points=shape85proof[i],x=canvas.getContext('2d');if(!points||!x)continue;x.clearRect(0,0,240,240);
 const bg=x.createLinearGradient(0,0,240,240);bg.addColorStop(0,'#fff7d8');bg.addColorStop(1,'#d6f1ff');x.fillStyle=bg;x.fillRect(0,0,240,240);
 const path=()=>{x.beginPath();points.forEach(([a,b],j)=>j?x.lineTo(a,b):x.moveTo(a,b));x.closePath()};
 x.save();x.translate(0,8);path();x.fillStyle='#1b669299';x.shadowColor='#103f6680';x.shadowBlur=10;x.shadowOffsetY=4;x.fill();x.restore();path();const fill=x.createLinearGradient(0,10,170,220);fill.addColorStop(0,i>=50?'#ffc764':'#72e4d2');fill.addColorStop(1,i>=50?'#e98935':'#2697c1');x.fillStyle=fill;x.fill();x.strokeStyle=i>=50?'#a94318':'#116896';x.lineWidth=3;x.lineJoin='round';x.stroke();
 // Equality ticks show exact equal side lengths (rather than relying on perspective or image interpretation).
 if([44,69,45,70,46,71,68].includes(i)){const lens=points.map(([a,b],j)=>Math.hypot(a-points[(j+1)%points.length][0],b-points[(j+1)%points.length][1]));for(let j=0;j<points.length;j++){const [a,b]=points[j],[c,d]=points[(j+1)%points.length],len=lens[j],equal=lens.filter(k=>Math.abs(k-len)<.01).length;if(equal<2)continue;const mx=(a+c)/2,my=(b+d)/2,nx=(d-b)/len,ny=-(c-a)/len;x.beginPath();x.moveTo(mx-8*nx,my-8*ny);x.lineTo(mx+8*nx,my+8*ny);x.strokeStyle='#173d50';x.lineWidth=4;x.stroke()}}
 if(i===43){x.strokeStyle='#163d50';x.lineWidth=4;x.beginPath();x.moveTo(40,177);x.lineTo(68,177);x.lineTo(68,205);x.stroke()}
}}
const shape85choice=(t,i)=>'<span class="shape85choice '+(i===null?'shape85words':'')+'">'+(i===null?'':shape85art(i))+'<b>'+esc(tx9(t))+'</b></span>';
const shape85oldPool=pool20;
pool20=function(m){
 if(!shape85limited(m.id))return shape85oldPool(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(shape85memo.has(key))return shape85memo.get(key);
 const base=shape85oldPool(m),next=shape85rows.flatMap(([id,min,i,tag,line,answer,wrong,why,artRight,artWrong])=>{
  if(id!==m.id||min>age())return [];
  const q=card24('shape85','shape85:'+id+':'+tag,shape85art(i),[line],[[shape85choice(answer,artRight),[answer]],[shape85choice(wrong,artWrong),[wrong]]],Math.max(0,min-2));
  q.shape85={id,min,i,tag,answer,wrong,why,artRight,artWrong};return [q]
 });
 const merged=base.concat(next);shape85memo.set(key,merged);return merged
};
const shape85oldBook=book19;
book19=function(m){const b=shape85oldBook(m);if(shape85limited(m.id))b.bank16.sort((a,b)=>Number(!!b.shape85)-Number(!!a.shape85));return b};
const shape85oldPrompt=prompt30;
prompt30=(m,q)=>q.shape85?tx9(q.voice[0]):shape85oldPrompt(m,q);
const shape85oldTexts=texts9;
const shape85texts=()=>[...new Set([...shape85rows.flatMap(r=>r.slice(4,8)),shape85hint,shape85good,shape85retry,shape85hear])];
texts9=()=>[...shape85oldTexts(),...shape85texts()];
const shape85English=new Set(shape85texts().map(x=>x.split('|')[1]).filter(Boolean));
prompts16.shape85=shape85hint;
const shape85start=start9;start9=id=>shape85limited(id)?begin17(id):shape85start(id);
const shape85engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.shape85)return shape85engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 shape85stage" data-game="'+q.shape85.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="shape85board"><button class="cue16 shape85target" type="button" data-t="shape" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="shape85result" hidden aria-hidden="true"></span><span class="shape85check" hidden aria-hidden="true">✓</span></button><div class="choices16 shape85choices">'+opts.map((s,i)=>'<div class="shape85tile"><button type="button" class="answer16 shape85answer" data-v="'+i+'">'+s+'</button><button type="button" class="shape85listen">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.shape85stage');shape85draw(root);const target=root.querySelector('.shape85target'),buttons=[...root.querySelectorAll('.shape85answer')],hears=[...root.querySelectorAll('.shape85listen')];
 async function read(words,el){if(locked||busy9||!c.alive()||g!==game)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}el?.classList.add('speaking42');wait9();await say9(words);el?.classList.remove('speaking42')}
 target.onclick=()=>read(q.voice,target);
 buttons.forEach((el,i)=>{const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));hears[i].setAttribute('aria-label',tx9(shape85hear)+': '+tx9(words[0]));hears[i].onclick=()=>read(words,hears[i])});
 function check(el){if(locked||busy9||!c.alive()||g!==game)return true;
  if(+el.dataset.v!==correct){c.bad([shape85retry],el);return true}
  locked=true;el.classList.add('hit16');root.classList.add('shape85complete');target.querySelector('.shape85check').hidden=false;const result=target.querySelector('.shape85result');result.innerHTML=shape85art(q.shape85.artRight);result.hidden=false;shape85draw(result);target.setAttribute('aria-label',tx9(q.shape85.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.shape85.why,shape85good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,shape85hint]);c.demo=()=>[buttons[correct],target]
};
