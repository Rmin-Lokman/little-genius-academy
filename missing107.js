/* Genuine missing-term arithmetic sequences. A step and missing value constitute
   one fact; changing sequence direction or length never creates another record. */
const missing107limited=id=>id==='number15',missing107memo=new Map();
const missing107ask='Isi nombor yang hilang.|Fill in the missing number.';
const missing107blank='Nombor hilang|Missing number';
const missing107hint='Seret atau sentuh nombor yang betul.|Drag or tap the correct number.';
const missing107good='Hebat! Turutan nombor kamu betul.|Great job! Your number sequence is correct.';
const missing107retry='Bagus mencuba. Lihat beza antara nombor dan cuba lagi.|Good try. Look at the difference between the numbers and try again.';
const missing107thousand='ribu|thousand',missing107oneThousand='seribu|one thousand';
function missing107digits(n){
 if(n<1000)return digits22(n);
 const k=Math.floor(n/1000),rest=n%1000;
 return [...(k===1?[missing107oneThousand]:[...digits22(k),missing107thousand]),...(rest?digits22(rest):[])]
}
function missing107make(){
 const out=[],used=new Set();
 function put(min,cap,step,mid){
  const key=step+':'+mid;
  if(used.has(key)||mid-step<1||mid+step>cap)return false;used.add(key);
  let nums=[mid-step,mid,mid+step];
  if(min>=7&&hash16(key)%2===0){
   if(mid+2*step<=cap)nums.push(mid+2*step);else if(mid-2*step>=1)nums.unshift(mid-2*step)
  }
  const desc=min>=6&&hash16(key+'direction')%3===0,full=desc?nums.slice().reverse():nums,at=full.indexOf(mid);
  const shown=full.map((n,i)=>i===at?null:n),line='Nombor hilang: '+shown.map(n=>n??'__').join(', ')+'.|Missing number: '+shown.map(n=>n??'__').join(', ')+'.';
  const candidates=min>=7?[mid+1,mid-1,mid+Math.max(2,Math.floor(step/2)),mid-Math.max(2,Math.floor(step/2)),mid+step,mid-step,mid+2*step,mid-2*step]:[mid+step,mid-step,mid+1,mid-1,mid+2,mid-2];
  const wrong=[...new Set(candidates.filter(n=>n>=1&&n<=cap&&n!==mid))].sort((a,b)=>min>=7?Number(full.includes(a))-Number(full.includes(b)):0);
  const opts=[mid,...[...new Set(wrong)].slice(0,2)];
  out.push({key,min,cap,step,mid,nums,full,shown,desc,at,line,opts});return true
 }
 for(const [a,cap,steps] of [[5,10,[1]],[6,20,[1,2,5]],[7,100,[1,2,5,10]]])for(const d of steps)for(let n=1+d;n<=cap-d;n++)put(a,cap,d,n);
 for(const [a,low,cap,steps] of [[8,101,1000,[1,2,5,10,20,25,50,100]],[9,1001,10000,[1,10,20,50,100,200,500,1000]],[10,10001,100000,[1,10,100,200,500,1000,2500,5000]]]){
  for(const d of steps){const start=Math.max(low,d+1),end=cap-d,span=end-start+1;let added=0;
   for(let i=0;i<90;i++)if(put(a,cap,d,start+Math.floor((i+.5)*span/90)))added++;
   if(added!==90)throw Error('Missing number distinct facts '+a+' '+d+' '+added)
  }
 }
 return out
}
const missing107rows=missing107make();
const missing107before=pool20;
pool20=function(m){
 if(!missing107limited(m.id))return missing107before(m);const key=age()+'-'+state.lang;if(missing107memo.has(key))return missing107memo.get(key);
 const rows=missing107rows.filter(r=>r.min<=age()).map(r=>{
  const voice=[missing107ask,...r.shown.flatMap(n=>n===null?[missing107blank]:missing107digits(n))];
  const q=card24('missing107','missing107:'+r.key,r.shown.map(n=>n??'?').join(' · '),voice,r.opts.map(n=>[String(n),missing107digits(n)]),0);
  q.fact20='missing107:'+r.key;q.missing107=r;return q
 });
 if(missing107memo.size>=6)missing107memo.delete(missing107memo.keys().next().value);missing107memo.set(key,rows);return rows
};
const missing107oldA=appropriate34;appropriate34=(m,q,a)=>q.missing107?q.missing107.min<=a:missing107oldA(m,q,a);
const missing107oldP=prompt30;prompt30=(m,q)=>q.missing107?tx9(q.missing107.line):missing107oldP(m,q);
const missing107oldO=option17;option17=(q,v)=>q.missing107&&/^\d+$/.test(v)?missing107digits(+v):missing107oldO(q,v);
const missing107texts=()=>[missing107ask,missing107blank,missing107hint,missing107good,missing107retry,missing107thousand,missing107oneThousand];
const missing107English=new Set(missing107texts().map(v=>v.split('|')[1]));const missing107oldT=texts9;texts9=()=>[...missing107oldT(),...missing107texts()];
prompts16.missing107=missing107hint;const missing107start=start9;start9=id=>missing107limited(id)?begin17(id):missing107start(id);
const missing107engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.missing107;if(!r)return missing107engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 missing107stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="missing107board"><div class="missing107path" data-length="'+r.shown.length+'" style="--stones:'+r.shown.length+'">'+r.shown.map((n,i)=>n===null?'<button type="button" class="missing107stone missing107gap" data-t="gap" aria-label="'+esc(tx9(missing107blank))+'">?</button>':'<span class="missing107stone" data-seq="'+i+'"><b>'+n+'</b></span>').join('')+'</div><div class="choices16 missing107choices">'+opts.map((n,i)=>'<button type="button" class="answer16 missing107answer" data-v="'+i+'"><b>'+esc(n)+'</b></button>').join('')+'</div></div></div>';
 const root=b.querySelector('.missing107stage'),target=root.querySelector('.missing107gap'),els=[...root.querySelectorAll('.missing107answer')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 target.onclick=()=>{if(can()&&voiceOn9()){wait9();say9(q.voice)}};
 els.forEach((e,i)=>{const words=missing107digits(+opts[i]);prepareAudio17(e,words);e.setAttribute('aria-label',words.map(tx9).join(' '))});
 function check(el){
  if(!can())return true;if(+el.dataset.v!==correct){c.bad([missing107retry],el);return true}
  locked=true;el.classList.add('hit16');target.innerHTML="<b>"+r.mid+"</b>";target.classList.add('missing107filled');root.classList.add('missing107complete');saveCard17(g,q);g.at16++;c.good([...missing107digits(r.mid),missing107good]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[els[correct],target];c.ask(r.line,[...q.voice,missing107hint])
};
