/* Pretend kitchen service: prepare every item, then explicitly send the completed order. */
const kitchen122limited=id=>id==='recipe14',kitchen122memo=new Map();
const kitchen122hint='Sentuh atau seret pilihan ke dulang. Apabila lengkap, hantar pesanan.|Tap or drag the choice onto the tray. When it is complete, send the order.';
const kitchen122retry='Bagus mencuba. Dengar pesanan sekali lagi.|Good try. Listen to the order again.';
const kitchen122next='Bagus! Masukkan item seterusnya.|Great! Add the next item.';
const kitchen122ready='Pesanan lengkap. Tekan Hantar.|Order complete. Tap Send.';
const kitchen122good='Tahniah! Pesanan kamu tepat.|Well done! Your order is correct.';
const kitchen122send='Hantar pesanan|Send order',kitchen122tray='Dulang pesanan|Order tray',kitchen122hear='Dengar pilihan|Listen to the choice',kitchen122done='Dihantar!|Sent!',kitchen122practice='Latihan dapur|Kitchen practice';
const kitchen122extra={"8":0,"17":1,"21":2,"24":3};
function kitchen122art(i,kind,label=''){
 const n=kind==='extra'?kitchen122extra[i]:i,cols=kind==='extra'?2:5;
 const mark=(i===18||i===23)&&kind!=='scene'&&kind!=='extra'?'<strong class="kitchen122mark">'+(i===18?(kind==='right'?3:5):(kind==='right'?2:4))+'</strong>':'';
 return '<span class="kitchen122art kitchen122-'+kind+'" data-art="'+i+'" data-kind="'+kind+'" aria-hidden="true" style="background-position:'+(n%cols*100/(cols-1))+'% '+(Math.floor(n/cols)*100/(cols-1))+'%">'+mark+'</span>'
}
const kitchen122before=pool20;
pool20=function(m){
 if(!kitchen122limited(m.id))return kitchen122before(m);const key=age()+'-'+state.lang;if(kitchen122memo.has(key))return kitchen122memo.get(key);
 const out=kitchen122rows.filter(r=>r.min<=age()).map(r=>{
  const right='<span data-order="complete">'+r.steps.map((s,j)=>kitchen122art(r.i,j?'extra':'right')+'<b>'+esc(tx9(s))+'</b>').join('')+'</span>';
  const wrong='<span data-order="wrong">'+kitchen122art(r.i,'wrong')+'<b>'+esc(tx9(r.wrong))+'</b></span>';
  const q=card24('kitchen122','kitchen122:'+r.tag,kitchen122art(r.i,'scene'),[r.prompt],[[right,r.steps],[wrong,[r.wrong]]],Math.max(0,r.min-3));q.fact20='kitchen122:'+r.tag;q.kitchen122=r;return q
 });if(kitchen122memo.size>=6)kitchen122memo.delete(kitchen122memo.keys().next().value);kitchen122memo.set(key,out);return out
};
const kitchen122appropriate=appropriate34;appropriate34=(m,q,a)=>q.kitchen122?a>=q.kitchen122.min:kitchen122appropriate(m,q,a);
const kitchen122oldPrompt=prompt30;prompt30=(m,q)=>q.kitchen122?tx9(q.kitchen122.prompt):kitchen122oldPrompt(m,q);
const kitchen122texts=()=>[...new Set([...kitchen122rows.flatMap(r=>[r.display,r.prompt,...r.steps,r.wrong,r.why]),kitchen122hint,kitchen122retry,kitchen122next,kitchen122ready,kitchen122good,kitchen122send,kitchen122tray,kitchen122hear,kitchen122done,kitchen122practice])];
const kitchen122English=new Set(kitchen122texts().map(s=>s.split('|')[1]).filter(Boolean)),kitchen122oldTexts=texts9;texts9=()=>[...kitchen122oldTexts(),...kitchen122texts()];
prompts16.kitchen122=kitchen122hint;const kitchen122start=start9;start9=id=>kitchen122limited(id)?begin17(id):kitchen122start(id);
const kitchen122engine=ENG9.quest16;ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.kitchen122;if(!r)return kitchen122engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts;
 let step=0,locked=false;const count=r.steps.length,ready=()=>step===count;
 b.innerHTML='<div class="stage16 kitchen122stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="kitchen122board"><div class="kitchen122top"><button type="button" class="kitchen122scene" aria-label="'+esc(tx9(r.prompt))+'">'+kitchen122art(r.i,'scene')+'<span class="kitchen122replay">'+vIcon9()+'</span></button><div class="kitchen122tray" data-t="tray" role="status" aria-live="polite"><b>'+esc(tx9(kitchen122tray))+'</b><div class="kitchen122slots"></div><span class="kitchen122count"></span></div></div><div class="choices16 kitchen122choices"></div><button type="button" class="kitchen122submit" disabled aria-label="'+esc(tx9(kitchen122send))+'">'+esc(tx9(kitchen122send))+'</button></div></div>';
 const root=b.querySelector('.kitchen122stage'),tray=root.querySelector('.kitchen122tray'),choices=root.querySelector('.kitchen122choices'),submit=root.querySelector('.kitchen122submit'),scene=root.querySelector('.kitchen122scene');
 const alive=()=>!locked&&!busy9&&c.alive()&&g===game;
 function read(words){if(!alive()||!voiceOn9())return;wait9();say9(words)}
 function paint(){
  root.dataset.step=String(step);root.dataset.ready=String(ready());
  tray.querySelector('.kitchen122slots').innerHTML=Array.from({length:count},(_,i)=>'<span class="kitchen122slot'+(i<step?' kitchen122filled':'')+'" data-slot="'+i+'">'+(i<step?kitchen122art(r.i,i?'extra':'right'):'<i>+</i>')+'</span>').join('');
  tray.querySelector('.kitchen122count').textContent=step+' / '+count;submit.disabled=!ready();submit.classList.toggle('kitchen122ready',ready());
  if(ready()){choices.innerHTML='<div class="kitchen122readyNote">'+esc(tx9(kitchen122ready))+'</div>';return}
  const opts=mix9([{kind:step?'extra':'right',label:r.steps[step],v:'correct'},{kind:'wrong',label:r.wrong,v:'wrong'}]);choices.innerHTML=opts.map(o=>'<div class="kitchen122tile"><button type="button" class="answer16 kitchen122answer" data-v="'+o.v+'" aria-label="'+esc(tx9(o.label))+'"><span class="kitchen122face">'+kitchen122art(r.i,o.kind)+'<b>'+esc(tx9(o.label))+'</b></span></button><button type="button" class="kitchen122hear" aria-label="'+esc(tx9(kitchen122hear)+': '+tx9(o.label))+'">'+vIcon9()+'</button></div>').join('');
  const buttons=[...choices.querySelectorAll('.kitchen122answer')],hears=[...choices.querySelectorAll('.kitchen122hear')];buttons.forEach((el,i)=>{prepareAudio17(el,[opts[i].label]);el.setAttribute('aria-label',tx9(opts[i].label));hears[i].onclick=()=>read([opts[i].label])})
 }
 function move(el){
  if(!alive()||ready())return true;if(el.dataset.v!=='correct'){c.bad([kitchen122retry],el);return true}
  const label=r.steps[step];step++;paint();tray.classList.remove('kitchen122pop');void tray.offsetWidth;tray.classList.add('kitchen122pop');ding9(true);read([label,ready()?kitchen122ready:kitchen122next]);return true
 }
 scene.onclick=()=>read([r.prompt,kitchen122hint]);tray.onclick=()=>{if(!ready())read([r.prompt])};
 submit.onclick=()=>{if(!alive()||!ready())return;locked=true;submit.classList.add('kitchen122sent');submit.textContent=tx9(kitchen122done);root.classList.add('kitchen122complete');saveCard17(g,q);g.at16++;c.good([kitchen122good,r.why])};
 dnd9(root,{can:(el,to)=>!ready()&&to.dataset.t==='tray',tap:move,drop:move});
 c.ask(r.display,[...q.voice,kitchen122hint]);c.demo=()=>ready()?[submit]:[root.querySelector('.kitchen122answer[data-v="correct"]'),tray];paint()
};