/* Practical transport literacy, not invented endpoint permutations. Every card has a distinct task and exact evidence. */
const route119limited=id=>id==='rideTeka',route119memo=new Map();
const route119hint='Baca atau dengar papan latihan. Sentuh jawapan atau seret ke papan.|Read or listen to the practice board. Tap the answer or drag it onto the board.';
const route119retry='Bagus mencuba. Baca atau dengar papan sekali lagi.|Good try. Read or listen to the board again.';
const route119positive='Tahniah! Pilihan perjalanan kamu tepat.|Well done! Your travel choice is correct.';
const route119practice='Latihan|Practice';
const route119extra={0:0,8:1,9:2,15:3,17:4},route119x=[0,252,505,757,1010,1263],route119y=[0,255,509,736,990,1246];
function route119scene(i){
 const extra=route119extra[i];let size,pos,atlas;
 if(extra!==undefined){atlas='extra';size='300% 200%';pos=(extra%3*50)+'% '+Math.floor(extra/3)*100+'%'}
 else {atlas='scenes';const c=i%5,r=Math.floor(i/5),w=route119x[c+1]-route119x[c]-4,h=route119y[r+1]-route119y[r]-4;size=(1263/w*100).toFixed(3)+'% '+(1246/h*100).toFixed(3)+'%';pos=((route119x[c]+2)/(1263-w)*100).toFixed(3)+'% '+((route119y[r]+2)/(1246-h)*100).toFixed(3)+'%'}
 return '<span class="route119sceneArt" data-scene="'+i+'" data-atlas="'+atlas+'" aria-hidden="true" style="background-image:url(./route119-'+atlas+'.webp);background-size:'+size+';background-position:'+pos+'"></span>'
}
const route119choice=v=>'<span class="route119choice" data-code="'+esc(v.code)+'">'+(v.mark?'<i aria-hidden="true">'+esc(v.mark)+'</i>':'')+'<b>'+esc(tx9(v.text))+'</b></span>';
function route119board(r){
 let special='';
 if(r.kind==='compass')special='<span class="route119rose" aria-hidden="true"><b>'+T('U','N')+'</b><b>'+T('B','W')+'</b><i>↑</i><b>'+T('T','E')+'</b><b>'+T('S','S')+'</b></span>';
 if(r.kind==='grid')special='<span class="route119gridModel" aria-hidden="true">'+Array.from({length:r.rule.a},(_,i)=>'<i data-square="'+i+'"></i>').join('')+'</span>';
 const lines=r.evidence.map(([l,v],i)=>{const label=tx9(l),value=v?tx9(v):'';return '<span class="route119line'+(value.length>26?' wide119':'')+(!value?' heading119':'')+'" data-line="'+i+'"><b>'+esc(label)+'</b>'+(value?'<strong>'+esc(value)+'</strong>':'')+'</span>'}).join('');
 return '<span class="route119boardFace route119-'+r.kind+'"><small>'+tx9(route119practice)+'</small>'+special+lines+'</span>'
}
const route119before=pool20;
pool20=function(m){
 if(!route119limited(m.id))return route119before(m);const a=age(),key=a+'-'+state.lang;if(route119memo.has(key))return route119memo.get(key);
 const out=route119rows.filter(r=>r.min<=a).map(r=>{
  const q=card24('route119','route119:'+r.tag,route119board(r),[r.prompt],r.choices.map(v=>[route119choice(v),[v.text]]),r.min-5);
  q.fact20='route119:'+r.tag;q.route119=r;return q
 });
 if(route119memo.size>=6)route119memo.delete(route119memo.keys().next().value);route119memo.set(key,out);return out
};
const route119A=appropriate34;appropriate34=(m,q,a)=>q.route119?a>=q.route119.min:route119A(m,q,a);
const route119P=prompt30;prompt30=(m,q)=>q.route119?tx9(q.route119.prompt):route119P(m,q);
const route119texts=()=>[...new Set([...route119rows.flatMap(r=>[r.prompt,r.display,r.why,...r.choices.map(v=>v.text)]),route119hint,route119retry,route119positive,route119practice])];
const route119English=new Set(route119texts().map(x=>x.split('|')[1]).filter(Boolean));const route119TextBefore=texts9;texts9=()=>[...route119TextBefore(),...route119texts()];
prompts16.route119=route119hint;const route119Start=start9;start9=id=>route119limited(id)?begin17(id):route119Start(id);
const route119Choices=choices17;choices17=function(q,g){return q.route119?(g.lastChoices17=mix9(q.opts.slice())):route119Choices(q,g)};
const route119Engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.route119;if(!r)return route119Engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 route119stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="route119board"><div class="route119top"><div class="route119scene">'+route119scene(r.i)+'</div><button type="button" class="route119target" data-t="board" aria-label="'+esc(tx9(r.prompt))+'">'+route119board(r)+'<i class="route119stamp" aria-hidden="true" hidden>✓</i></button></div><div class="choices16 route119choices">'+opts.map((s,i)=>'<div class="route119tile"><button type="button" class="answer16 route119answer" data-v="'+i+'">'+s+'</button><button type="button" class="route119hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.route119stage'),target=root.querySelector('.route119target'),buttons=[...root.querySelectorAll('.route119answer')],hear=[...root.querySelectorAll('.route119hear')],alive=()=>!locked&&!busy9&&c.alive()&&g===game;
 target.onclick=()=>{if(alive()&&voiceOn9()&&!root.querySelector('.sel9'))say9([r.prompt,route119hint])};
 buttons.forEach((el,i)=>{const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));hear[i].onclick=async()=>{if(!alive()||!voiceOn9())return;hear[i].classList.add('speaking42');wait9();await say9(label);hear[i].classList.remove('speaking42')}});
 function check(el){
  if(!alive())return true;if(+el.dataset.v!==correct){c.bad([route119retry],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('route119done');target.dataset.result=r.choices[0].code;target.querySelector('.route119stamp').hidden=false;target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([route119positive,...option17(q,q.right),r.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(r.display,[...q.voice,route119hint]);c.demo=()=>[buttons[correct],target]
};
