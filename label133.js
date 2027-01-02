/* Original interactive body map. Touch a body location or drag the name card onto it. */
const label133limited=id=>id==='badanLabel',label133memo=new Map();
const label133hint='Sentuh bulatan yang betul atau seret nama ke tempatnya.|Tap the right circle or drag the name onto it.';
const label133hear='Dengar arahan|Listen to the instruction',label133good='Syabas! Bijak sekali.|Well done! Great thinking.',label133retry='Bagus mencuba. Cari bahagian yang betul.|Good try. Find the right part.';
const label133choice=(r,k)=>'<span class="label133name" data-part="'+k+'">'+esc(tx9(k==='right'?r.answer:r.wrong))+'</span>';
const label133art=r=>{const [x,y,w,h,W,H]=r.crop;return '<span class="label133art" data-art="'+r.i+'" data-sheet="'+r.sheet+'" aria-hidden="true" style="background-image:url(./label133-'+r.sheet+'.webp);background-size:'+(W/w*100)+'% '+(H/h*100)+'%;background-position:'+(x/(W-w)*100)+'% '+(y/(H-h)*100)+'%"></span>'};
const label133oldPool=pool20;
pool20=function(m){
 if(!label133limited(m.id))return label133oldPool(m);
 const key=age()+'-'+state.lang;if(label133memo.has(key))return label133memo.get(key);
 const base=label133oldPool(m),fresh=label133rows.filter(r=>r.min<=age()).map(r=>{
  const q=card24('label133','label133:'+r.tag,label133art(r),[r.prompt],[[label133choice(r,'right'),[r.answer]],[label133choice(r,'wrong'),[r.wrong]]],Math.max(0,r.min-2));q.fact20='label133:'+r.tag;q.label133=r;return q
 });const out=base.concat(fresh);if(label133memo.size>=6)label133memo.delete(label133memo.keys().next().value);label133memo.set(key,out);return out
};
const label133oldBook=book19;book19=function(m){const d=label133oldBook(m);if(!label133limited(m.id))return d;return {...d,bank16:d.bank16.slice().sort((a,b)=>Number(!!b.label133)-Number(!!a.label133))}};
const label133oldAppropriate=appropriate34;appropriate34=(m,q,a)=>q.label133?a>=q.label133.min:label133oldAppropriate(m,q,a);
const label133oldPrompt=prompt30;prompt30=(m,q)=>q.label133?tx9(q.label133.prompt):label133oldPrompt(m,q);
const label133texts=()=>[...new Set([...label133rows.flatMap(r=>[r.display,r.prompt,r.answer,r.wrong,r.why]),label133hint,label133hear,label133good,label133retry,'Pilihan pertama|First choice','Pilihan kedua|Second choice'])];
const label133English=new Set(label133texts().map(x=>x.split('|')[1]).filter(Boolean)),label133oldTexts=texts9;texts9=()=>[...label133oldTexts(),...label133texts()];
prompts16.label133=label133hint;
const label133start=start9;start9=id=>label133limited(id)?begin17(id):label133start(id);
const label133engine=ENG9.quest16;ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.label133;if(!r)return label133engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts.slice();
 const spots=[{key:'right',pos:r.rightPos},{key:'wrong',pos:r.wrongPos}].sort((a,b)=>a.pos[0]-b.pos[0]||a.pos[1]-b.pos[1]);
 b.innerHTML='<div class="stage16 label133stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="label133board"><div class="label133map" role="group" aria-label="'+esc(tx9(r.display))+'">'+label133art(r)+spots.map((s,i)=>'<button class="answer16 label133spot" type="button" data-spot="'+s.key+'" style="left:'+s.pos[0]+'%;top:'+s.pos[1]+'%" aria-label="'+esc(tx9(i?'Pilihan kedua|Second choice':'Pilihan pertama|First choice'))+'"><span aria-hidden="true"></span></button>').join('')+'</div><div class="label133tray"><button class="label133token" type="button" aria-label="'+esc(tx9(r.answer))+'"><b>'+esc(tx9(r.answer))+'</b><span class="label133speaker" aria-hidden="true">'+vIcon9()+'</span></button><div class="label133status" aria-live="polite" hidden></div></div></div></div>';
 const root=b.querySelector('.label133stage'),map=root.querySelector('.label133map'),buttons=[...root.querySelectorAll('.label133spot')],token=root.querySelector('.label133token'),status=root.querySelector('.label133status');let locked=false,drag=null,ignoreClick=false;
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;
 const replay=()=>{if(alive()&&voiceOn9()){wait9();say9([...q.voice,label133hint])}};
 const check=el=>{if(!alive()||!el)return;if(el.dataset.spot!=='right'){el.classList.add('label133wrong');setTimeout(()=>el.classList.remove('label133wrong'),380);c.bad([label133retry],el);return}
  locked=true;el.classList.add('yes9');root.classList.add('label133complete');status.hidden=false;status.textContent='✓ '+tx9(r.answer);token.classList.add('label133placed');token.disabled=true;
  buttons.forEach(btn=>{if(btn!==el)btn.disabled=true});saveCard17(g,q);g.at16++;c.good([label133good,r.answer,r.why])
 };
 buttons.forEach(el=>el.addEventListener('click',()=>check(el)));
 token.addEventListener('click',()=>{if(!ignoreClick)replay()});
 const near=(x,y)=>{let best=null,dist=Infinity;for(const el of buttons){const b=el.getBoundingClientRect(),d=Math.hypot(x-b.left-b.width/2,y-b.top-b.height/2);if(d<dist&&d<=b.width/2+13){best=el;dist=d}}return best};
 token.addEventListener('pointerdown',e=>{if(!alive()||drag||e.button>0)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId,moved:false};token.setPointerCapture?.(e.pointerId)});
 token.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const x=e.clientX-drag.x,y=e.clientY-drag.y;if(!drag.moved&&Math.hypot(x,y)<8)return;drag.moved=true;token.classList.add('label133drag');token.style.transform='translate('+x+'px,'+y+'px)';const target=near(e.clientX,e.clientY);buttons.forEach(el=>el.classList.toggle('label133aim',target===el))});
 const end=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;token.style.transform='';token.classList.remove('label133drag');buttons.forEach(el=>el.classList.remove('label133aim'));if(d.moved){ignoreClick=true;setTimeout(()=>ignoreClick=false,100);if(e.type==='pointerup')check(near(e.clientX,e.clientY))}};
 token.addEventListener('pointerup',end);token.addEventListener('pointercancel',end);
 c.ask(r.display,[...q.voice,label133hint]);c.demo=()=>[buttons.find(el=>el.dataset.spot==='right')]
};
