/* Reviewed pattern tasks: genuine rule families, not alternate artwork or reordered distractors. */
const pattern117limited=id=>id==='pattern',pattern117memo=new Map();
const pattern117hint='Seret kepingan ke tempat kosong, atau sentuh pilihan.|Drag a tile into the gap, or tap a choice.';
const pattern117retry='Bagus mencuba. Perhatikan corak dan cuba lagi.|Good try. Look at the pattern and try again.';
const pattern117positive='Syabas! Corak kamu tepat.|Well done! You completed the pattern.';
const pattern117gap='Tempat kosong|Missing tile';
const pattern117sizes=['Paling kecil|Smallest','Kecil|Small','Besar|Large','Paling besar|Largest'],pattern117dirs={0:'Atas|Up',90:'Kanan|Right',180:'Bawah|Down',270:'Kiri|Left'};
const pattern117label=(k,v)=>k==='token'?pattern117tokens[v]:k==='cup'||k==='bowl'?pattern117sizes[v-1]:k==='arrow'?pattern117dirs[v]:num9(v);
const pattern117pos=i=>i%5*25+'% '+Math.floor(i/5)*25+'%';
const pattern117sprite=(i,add='')=>'<i class="pattern117sprite '+add+'" data-token="'+i+'" aria-hidden="true" style="background-position:'+pattern117pos(i)+'"></i>';
const pattern117scene=i=>'<span class="pattern117sceneArt" data-scene="'+i+'" aria-hidden="true" style="background-image:url(./pattern117-'+(i===2?'tokens':'scenes')+'.webp);background-position:'+pattern117pos(i===2?24:i)+'"></span>';
const pattern117counter=i=>{const j=i<14?(i===12?23:0):i-14,atlas=i<14?'tokens':'count',size=i<14?500:200,pos=i<14?pattern117pos(j):j%2*100+'% '+Math.floor(j/2)*100+'%';return '<i data-countobject="'+i+'" aria-hidden="true" style="background-image:url(./pattern117-'+atlas+'.webp);background-size:'+size+'% '+size+'%;background-position:'+pos+'"></i>'};
const pattern117face=(k,v,i)=>{
 const name=pattern117label(k,v);
 let art;
 if(k==='token')art=pattern117sprite(v);
 else if(k==='arrow')art='<span class="pattern117rotate" style="transform:rotate('+v+'deg)">'+pattern117sprite(22)+'</span>';
 else if(k==='cup'||k==='bowl')art='<span class="pattern117size" style="width:'+([42,60,78,96][v-1])+'%">'+pattern117sprite(k==='cup'?20:21)+'</span>';
 else if(k==='count')art='<span class="pattern117beads" style="--dots:'+Math.min(v,3)+'">'+Array.from({length:v},()=>pattern117counter(i)).join('')+'</span>';
 else art='<b class="pattern117number">'+v+'</b>';
 return '<span class="pattern117face pattern117-'+k+'" data-value="'+v+'" aria-label="'+esc(tx9(name))+'">'+art+'</span>';
};
const pattern117choice=(k,v,i)=>'<span class="pattern117choice">'+pattern117face(k,v,i)+(k==='number'?'':'<b>'+esc(k==='count'?String(v):tx9(pattern117label(k,v)))+'</b>')+'</span>';
const pattern117prior=pool20;
pool20=function(m){
 if(!pattern117limited(m.id))return pattern117prior(m);const a=age(),key=a+'-'+state.lang;if(pattern117memo.has(key))return pattern117memo.get(key);
 const out=pattern117rows.filter(r=>r.min<=a).map(r=>{
  const q=card24('pattern117','pattern117:'+r.tag,'<span class="pattern117cue">'+pattern117scene(r.i)+'</span>',[r.prompt],r.choices.map(v=>[pattern117choice(r.kind,v,r.i),[pattern117label(r.kind,v)]]),r.min-4);
  q.fact20='pattern117:'+r.tag;q.pattern117=r;return q
 });
 if(pattern117memo.size>=6)pattern117memo.delete(pattern117memo.keys().next().value);pattern117memo.set(key,out);return out
};
const pattern117A=appropriate34;appropriate34=(m,q,a)=>q.pattern117?a>=q.pattern117.min:pattern117A(m,q,a);
const pattern117P=prompt30;prompt30=(m,q)=>q.pattern117?tx9(q.pattern117.prompt):pattern117P(m,q);
const pattern117texts=()=>[...new Set([...pattern117rows.flatMap(r=>[r.prompt,r.display,r.why,...[...r.seq.filter(v=>v!==null),...r.choices].map(v=>pattern117label(r.kind,v))]),pattern117hint,pattern117retry,pattern117positive,pattern117gap])];
const pattern117English=new Set(pattern117texts().map(x=>x.split('|')[1]).filter(Boolean));const pattern117OldTexts=texts9;texts9=()=>[...pattern117OldTexts(),...pattern117texts()];
prompts16.pattern117=pattern117hint;
const pattern117Start=start9;start9=id=>pattern117limited(id)?begin17(id):pattern117Start(id);
const pattern117OldChoice=choices17;choices17=function(q,g){return q.pattern117?(g.lastChoices17=mix9(q.opts.slice(0,age()===4?2:3))):pattern117OldChoice(q,g)};
const pattern117Engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.pattern117;if(!r)return pattern117Engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 const strip=r.seq.map((v,i)=>v===null?'<button type="button" class="pattern117slot pattern117target" data-t="gap" aria-label="'+esc(tx9(pattern117gap))+'"><b class="pattern117question">?</b></button>':'<span class="pattern117slot">'+pattern117face(r.kind,v,r.i)+'</span>').join('');
 b.innerHTML='<div class="stage16 pattern117stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pattern117board"><div class="pattern117scene">'+pattern117scene(r.i)+'</div><div class="pattern117content"><div class="pattern117strip" style="--slots:'+r.seq.length+'">'+strip+'</div><div class="choices16 pattern117choices" style="--choices:'+opts.length+'">'+opts.map((s,i)=>'<div class="pattern117tile"><button type="button" class="answer16 pattern117answer" data-v="'+i+'">'+s+'</button><button type="button" class="pattern117hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div></div></div></div>';
 const root=b.querySelector('.pattern117stage'),target=root.querySelector('.pattern117target'),buttons=[...root.querySelectorAll('.pattern117answer')],hear=[...root.querySelectorAll('.pattern117hear')];
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;
 buttons.forEach((el,i)=>{const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));hear[i].onclick=async()=>{if(!alive()||!voiceOn9())return;hear[i].classList.add('speaking42');wait9();await say9(label);hear[i].classList.remove('speaking42')}});
 target.onclick=()=>{if(alive()&&voiceOn9()&&!root.querySelector('.sel9'))say9([r.prompt,pattern117hint])};
 function check(el){if(!alive())return true;if(+el.dataset.v!==correct){c.bad([pattern117retry],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('pattern117done');target.innerHTML=pattern117face(r.kind,r.choices[0],r.i)+'<i class="pattern117tick" aria-hidden="true">✓</i>';target.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([pattern117positive,...option17(q,q.right),r.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(r.display,[...q.voice,pattern117hint]);c.demo=()=>[buttons[correct],target]
};
