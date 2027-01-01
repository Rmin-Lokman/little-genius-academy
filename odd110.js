/* Mana berbeza — a reviewed, practical property-identification activity.
   Retain the 25 original reviewed questions, retire unsupported legacy variants. */
const odd110limited=id=>id==='odd',odd110memo=new Map();
const odd110hint='Perhatikan soalan. Seret gambar yang betul ke dalam dulang, atau sentuh gambar.|Listen to the question. Drag the correct picture into the tray, or tap it.';
const odd110retry='Bagus mencuba. Dengar soalan sekali lagi dan cuba pilihan lain.|Good try. Listen to the question again and try another choice.';
const odd110positive='Syabas! Kamu berjaya mencari gambar yang betul.|Well done! You found the correct picture.';
const odd110art=(i,k)=>'<i class="odd49art odd110art" data-odd-index="'+i+'" data-odd-choice="'+k+'" aria-hidden="true" style="background-image:url(./odd110-'+(k===0&&i===17?'goat':'abc'[k])+'.webp);'+(k===0&&i===17?'background-size:100% 100%;background-position:center':'background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%')+'"></i>';
const odd110choice=(i,k,label)=>'<span class="odd49choice odd110choice">'+odd110art(i,k)+'<b>'+esc(tx9(label))+'</b></span>';
const odd110before=pool20;
pool20=function(m){
 if(!odd110limited(m.id))return odd110before(m);const a=age(),key=a+'-'+state.lang;if(odd110memo.has(key))return odd110memo.get(key);
 const old=odd110before(m).filter(q=>q.odd49),added=odd110rows.map((r,i)=>({r,i})).filter(({r})=>r[0]<=a).map(({r,i})=>{
  const q=card24('odd110','odd110:'+r[1],'<span class="odd49instruction">'+esc(tx9(odd110hint))+'</span>',[r[2]],r.slice(3,6).map((l,k)=>[odd110choice(i,k,l),[l]]),r[0]-4);
  q.fact20='odd110:'+r[1];q.odd110={i,tag:r[1],min:r[0],why:r[6],display:r[7]};return q
 });
 if(odd110memo.size>=6)odd110memo.delete(odd110memo.keys().next().value);const out=old.concat(added);odd110memo.set(key,out);return out
};
const odd110oldA=appropriate34;appropriate34=(m,q,a)=>q.odd110?a>=q.odd110.min:odd110oldA(m,q,a);
const odd110oldP=prompt30;prompt30=(m,q)=>q.odd110?tx9(q.voice[0]):odd110oldP(m,q);
const odd110texts=()=>[...new Set([...odd110rows.flatMap(r=>r.slice(2)),odd110hint,odd110retry,odd110positive,'Pilihan saya|My choice'])];
const odd110English=new Set(odd110texts().map(x=>x.split('|')[1]));const odd110oldT=texts9;texts9=()=>[...odd110oldT(),...odd110texts()];
prompts16.odd110=odd110hint;const odd110start=start9;start9=id=>odd110limited(id)?begin17(id):odd110start(id);
const odd110oldChoices=choices17;choices17=function(q,g){return q.odd110?(g.lastChoices17=mix9(q.opts.slice())):odd110oldChoices(q,g)};
const odd110engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.odd110;if(!r)return odd110engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);let locked=false;
 b.innerHTML='<div class="stage16 odd49stage odd110stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="choices16 odd49choices odd110choices">'+opts.map((s,i)=>'<div class="odd49tile"><button type="button" class="answer16 odd110answer" data-v="'+i+'">'+s+'</button><button type="button" class="odd49hear odd110hear" aria-label="'+esc(T('Dengar: ','Listen to: ')+tx9(option17(q,s)[0]))+'">'+vIcon9()+'</button></div>').join('')+'</div><button type="button" class="odd49tray odd110tray" data-t="tray" aria-label="'+T('Dulang pilihan','Choice tray')+'"><span class="odd49slot" aria-hidden="true">↓</span><b>'+T('Pilihan saya','My choice')+'</b></button></div>';
 const root=b.querySelector('.odd110stage'),tray=root.querySelector('.odd110tray'),buttons=[...root.querySelectorAll('.odd110answer')],speakers=[...root.querySelectorAll('.odd110hear')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 buttons.forEach((el,i)=>{const label=option17(q,opts[i]);prepareAudio17(el,label);el.setAttribute('aria-label',tx9(label[0]));
 speakers[i].onclick=async()=>{if(!can()||!voiceOn9())return;speakers[i].classList.add('speaking42');wait9();await say9(label);speakers[i].classList.remove('speaking42')}
 });
 function check(el){
  if(!can())return true;if(+el.dataset.v!==correct){c.bad([odd110retry],el);return true}
  locked=true;el.classList.add('hit16');tray.classList.add('odd49found');
  tray.querySelector('.odd49slot').innerHTML=odd110art(r.i,0)+'<span aria-hidden="true">✓</span>';tray.querySelector('b').textContent=tx9('Jumpa sudah!|You found it!');tray.setAttribute('aria-label',tx9(r.why));
  saveCard17(g,q);g.at16++;c.good([odd110positive,...option17(q,q.right),r.why]);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(r.display,[...q.voice,odd110hint]);c.demo=()=>[buttons[correct],tray]
};
