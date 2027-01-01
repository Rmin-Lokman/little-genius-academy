// Exact payment in Malaysian ringgit and sen. Stylized denomination tokens, not banknote replicas.
const pay101limited=id=>id==='duitBayar',pay101memo=new Map();
const pay101hint='Sentuh atau seret wang ke kaunter. Bayar jumlah tepat.|Tap or drag money to the counter. Pay the exact amount.';
const pay101intro='Bayar dua barang|Pay for two items',pay101and='dan|and';
const pay101total='Jumlah wang|Money paid',pay101counter='Kaunter bayaran|Payment counter',pay101pay='Bayar|Pay',pay101undo='Undur|Undo',pay101reset='Kosongkan|Clear';
const pay101good='Tahniah! Bayaran tepat. Kamu bijak.|Well done! Exact payment.';
const pay101short='Bagus mencuba. Bayaran belum cukup.|Good try. You need more money.';
const pay101over='Bagus mencuba. Bayaran terlebih. Kurangkan wang.|Good try. Too much money. Remove some.';
const pay101sum=(kind,v)=>kind==='single'?v[0]:kind==='multiply'?v[0]*v[1]:kind==='add'?v[0]+v[1]:kind==='subtract'?v[0]-v[1]:v[0]*v[1]-v[2];
const pay101fmt=n=>n<100?n+' sen':'RM'+(n%100?(n/100).toFixed(2):String(n/100));
const pay101speech=n=>{const rm=Math.floor(n/100),sen=n%100;return [...(rm?[...digits22(rm),'ringgit|ringgit']:[]),...(sen||!rm?[...digits22(sen),'sen|sen']:[])]};
const pay101art=i=>'<span class="pay101art" data-art="'+i+'" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+(Math.floor(i/5)*25)+'%"></span>';
const pay101fact=r=>r.kind==='add'?'add:'+r.values.slice().sort((a,b)=>a-b).join('+'):r.kind==='multiply'&&r.values[1]===2?'add:'+r.values[0]+'+'+r.values[0]:r.kind+':'+r.values.join(',');
// Real quantities: show exactly the purchased discrete units, not one icon for many.
// A weighted item is a weight, not a count of fruit.
function pay106items(r){
 if(!r.context)return [];
 if(r.tag==='glue-with-pencil')return [10,6];
 if(r.tag==='papaya-kilo')return [r.art];
 if(r.kind==='multiply'||r.kind==='mulsub')return Array(r.values[1]).fill(r.art);
 return [r.art]
}
function pay106product(r){
 const items=pay106items(r);
 if(r.tag==='papaya-kilo')return '<div class="pay106weight">'+pay101art(r.art)+'<b>'+r.values[1]+' kg</b></div>';
 if(items.length===1)return pay101art(items[0]);
 const cols=items.length===4?2:Math.min(3,items.length);
 return '<div class="pay106group" data-qty="'+items.length+'" style="--qtycols:'+cols+'">'+items.map(pay101art).join('')+'</div>'
}
const pay101receipt=r=>{const [a,b,c]=r.values,f=pay101fmt;return r.kind==='single'?f(a):r.kind==='multiply'?f(a)+' × '+b:r.kind==='add'?f(a)+' + '+f(b):r.kind==='subtract'?f(a)+' − '+f(b):f(a)+' × '+b+' − '+f(c)};
const pay101line=(a,b)=>'Bayar dua barang: '+pay101fmt(a)+' dan '+pay101fmt(b)+'.|Pay for two items: '+pay101fmt(a)+' and '+pay101fmt(b)+'.';
const pay106names=["Nasi lemak|Nasi lemak","Roti canai|Roti canai","Kuih lapis|Layered kuih","Pisang|Bananas","Nasi goreng|Fried rice","Air kotak|Boxed drink","Pensel|Pencils","Buku latihan|Exercise books","Pembaris|Ruler","Pemadam|Erasers","Gam dan pensel|Glue and pencil","Bekas makanan|Lunch box","Botol air|Water bottle","Kain batik|Batik cloth","Buku dan pembalut|Book and wrapping","Bulu tangkis|Shuttlecocks","Bola dan upah pam|Ball and pumping fee","Bekas pensel|Pencil case","Berus gigi|Toothbrushes","Sabun|Soap bars","Tisu|Tissues","Mangga|Mangoes","Betik (2 kg)|Papaya (2 kg)","Lobak merah|Carrots","Tomato|Tomatoes"];
function pay106display(r){if(!r.context)return r.line;const [ms,en]=pay106names[r.art].split('|'),receipt=pay101receipt(r);return ms+': '+receipt+'. Bayar tepat.|'+en+': '+receipt+'. Pay exactly.'}
const pay101generic=(a,b,tag)=>({kind:'add',values:[a,b],due:a+b,tag,line:pay101line(a,b),art:null,context:false});
function pay101card(r,stable){
 const n=r.due,step=n%100||n<100?5:100,opts=[n,n+step,Math.max(0,n-step)].map(x=>[pay101fmt(x),pay101speech(x)]);
 const q=card24('pay101',stable,'<b>'+esc(pay101receipt(r))+'</b>',r.context?[r.line]:[pay101intro,...pay101speech(r.values[0]),pay101and,...pay101speech(r.values[1])],opts,0);q.pay101=r;return q
}
const pay101oldPool=pool20;pool20=function(m){
 if(!pay101limited(m.id))return pay101oldPool(m);const a=age(),expanded=enrich36(active),key=a+'-'+state.lang+'-'+expanded;if(pay101memo.has(key))return pay101memo.get(key);
 const context=pay101rows.filter(r=>r[0]<=a).map(([min,art,tag,kind,values,line])=>({min,art,tag,kind,values,line,due:pay101sum(kind,values),context:true}));
 const seen=new Set(context.map(pay101fact)),result=context.map(r=>pay101card(r,'pay101:use:'+r.tag));
 for(const old of pay101oldPool(m)){
  let match=String(old.fact20).match(/^\+:(\d+)\.(\d+)$/),x,y;
  if(match){x=+match[1]*100;y=+match[2]*100}else if(match=String(old.fact20).match(/^cents:(\d+)\+(\d+)$/)){x=+match[1];y=+match[2]}else continue;
  if(a<=6&&!expanded&&(x+y>2000||((x%100||y%100)&&(x+y>500||![0,5,10,20,50].includes(x%100)||![0,5,10,20,50].includes(y%100)))))continue;
  if((x+y)%5!==0||x<=0||y<=0)continue;
  const r=pay101generic(x,y,old.fact20),fact=pay101fact(r);if(seen.has(fact))continue;seen.add(fact);
  result.push({...old,pay101:r,voice:[pay101intro,...pay101speech(x),pay101and,...pay101speech(y)]})
 }
 function add(a,b){const r=pay101generic(a,b,'cents:'+a+'+'+b),fact=pay101fact(r);if(seen.has(fact))return;seen.add(fact);result.push(pay101card(r,r.tag))}
 for(let x=5;x<=50;x+=5)for(let y=x;x+y<=100;y+=5)add(x,y);
 if(a>=8||expanded)for(let x=100;x<=1000;x+=100)for(let y=100;y<=1000;y+=100)for(const sen of [5,10,20,50,75])add(x,y+sen);
 if(pay101memo.size>5)pay101memo.delete(pay101memo.keys().next().value);pay101memo.set(key,result);return result
};
const pay101oldBook=book19;book19=function(m){const b=pay101oldBook(m);if(pay101limited(m.id))b.bank16.sort((x,y)=>Number(!!y.pay101?.context)-Number(!!x.pay101?.context));return b};
const pay101oldPrompt=prompt30;prompt30=(m,q)=>q.pay101?tx9(pay106display(q.pay101)):pay101oldPrompt(m,q);
const pay101oldTexts=texts9;const pay101texts=()=>[...new Set([...pay101rows.map(r=>r[5]),pay101hint,pay101intro,pay101and,pay101total,pay101counter,pay101pay,pay101undo,pay101reset,pay101good,pay101short,pay101over,'ringgit|ringgit','sen|sen'])];texts9=()=>[...pay101oldTexts(),...pay101texts()];const pay101English=new Set(pay101texts().map(v=>v.split('|')[1]).filter(Boolean));
prompts16.pay101=pay101hint;const pay101oldStart=start9;start9=id=>pay101limited(id)?begin17(id):pay101oldStart(id);
const pay101units=due=>[...(due%100||due<100?[5,10,20,50]:[]),100,500,1000,...(due>=1500?[2000]:[]),...(due>=3500?[5000]:[])];
const pay101token=n=>'<span class="pay101token '+(n<100?'pay101coin':'pay101note')+'" data-denom="'+n+'">'+esc(pay101fmt(n))+'</span>';
const pay101engine=ENG9.quest16;ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.pay101;if(!r)return pay101engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind='pay101';
 const units=pay101units(r.due),picked=[];let sum=0,locked=false;const art=r.context?pay106product(r):'<div class="pay101receiptIcon" aria-hidden="true"><i></i><i></i><i></i></div>';
 b.innerHTML='<div class="stage16 pay101stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="pay101board"><div class="pay101receipt"><div class="pay101product">'+art+'</div><strong class="pay101price" aria-label="'+esc(tx9(r.line))+'">'+esc(pay101receipt(r))+'</strong></div><div class="pay101wallet"><div class="choices16 pay101units">'+units.map(n=>'<button type="button" data-v="'+n+'" class="pay101unit" aria-label="'+esc(pay101speech(n).map(tx9).join(' '))+'">'+pay101token(n)+'</button>').join('')+'</div><div class="pay101tray" data-t="counter"><span class="pay101totalLabel">'+esc(tx9(pay101total))+'</span><strong class="pay101paid" aria-live="polite">0 sen</strong><div class="pay101picked" aria-hidden="true"></div></div><div class="pay101actions"><button type="button" class="pay101undo" aria-label="'+esc(tx9(pay101undo))+'">'+esc(tx9(pay101undo))+'</button><button type="button" class="pay101reset" aria-label="'+esc(tx9(pay101reset))+'">'+esc(tx9(pay101reset))+'</button><button type="button" class="answer16 pay101submit">'+esc(tx9(pay101pay))+'</button></div></div></div></div>';
 const root=b.querySelector('.pay101stage'),tray=root.querySelector('.pay101tray'),paid=root.querySelector('.pay101paid'),tokens=root.querySelector('.pay101picked'),buttons=[...root.querySelectorAll('.pay101unit')],confirm=root.querySelector('.pay101submit'),undo=root.querySelector('.pay101undo'),reset=root.querySelector('.pay101reset');
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 function refresh(){sum=picked.reduce((s,n)=>s+n,0);paid.textContent=pay101fmt(sum);const groups=[...new Set(picked)].sort((a,b)=>b-a);tokens.innerHTML=groups.map(n=>'<span>'+esc(pay101fmt(n))+' ×'+picked.filter(x=>x===n).length+'</span>').join('');tray.dataset.paid=String(sum);undo.disabled=reset.disabled=!picked.length}
 function take(el){if(!can())return true;const n=+el.dataset.v;if(!units.includes(n))return true;if(picked.length>=24||sum+n>r.due+Math.max(...units)){c.bad([pay101over],el);return true}picked.push(n);refresh();el.classList.remove('pay101pulse');void el.offsetWidth;el.classList.add('pay101pulse');if(voiceOn9()){wait9();say9(pay101speech(n))}return true}
 buttons.forEach(el=>prepareAudio17(el,pay101speech(+el.dataset.v)));prepareAudio17(confirm,[pay101pay]);
 undo.onclick=()=>{if(can()){picked.pop();refresh()}};reset.onclick=()=>{if(can()){picked.length=0;refresh()}};
 confirm.onclick=()=>{if(!can())return;if(sum!==r.due){c.bad([sum<r.due?pay101short:pay101over],confirm);return}locked=true;tray.classList.add('pay101done');confirm.classList.add('hit16');saveCard17(g,q);g.at16++;c.good([...pay101speech(sum),pay101good])};
 dnd9(root,{tap:take,drop:take});refresh();c.demo=()=>sum>r.due?[undo]:sum===r.due?[confirm]:[buttons.slice().reverse().find(btn=>+btn.dataset.v<=r.due-sum),tray];c.ask(pay106display(r),[...q.voice,pay101hint])
};
