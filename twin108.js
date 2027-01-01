/* Tactile exact matching with 50 original object categories, one canonical task per object. */
const twin108limited=id=>id==='same',twin108memo=new Map();
const twin108hint='Seret gambar kembar ke petak kosong, atau sentuh gambar yang sama.|Drag the twin into the empty space, or tap the matching picture.';
const twin108slot='Letak kembar di sini|Put the twin here',twin108sample='Gambar contoh. Dengar arahan.|Example picture. Listen to the instruction.';
const twin108good='Syabas! Kamu menemui gambar yang seiras.|Well done! You found the matching picture.';
const twin108retry='Bagus mencuba. Lihat gambar contoh dan pilih yang sama.|Good try. Look at the example picture and choose its twin.';
const twin108hide='Ingat gambar|Remember picture',twin108show='Lihat semula|Show picture',twin108memory='Ingat gambar tadi.|Remember the picture.';
const twin108name=i=>twin108rows[i][2]+'|'+twin108rows[i][3],twin108full=i=>twin108rows[i][4]+'|'+twin108rows[i][5],twin108display=i=>twin108rows[i][6]+'|'+twin108rows[i][7];
const twin108art=i=>'<span class="twin108art twin108atlas'+twin108rows[i][8]+'" data-object="'+i+'" aria-hidden="true" style="background-position:'+((i%25)%5*25)+'% '+(Math.floor((i%25)/5)*25)+'%"></span>';
const twin108before=pool20;
pool20=function(m){
 if(!twin108limited(m.id))return twin108before(m);const a=age(),key=a+'-'+state.lang;if(twin108memo.has(key))return twin108memo.get(key);
 const rows=twin108rows.map((r,i)=>{
  const n=a<=2?2:a===3?3:4,all=twin108rows.map((_,j)=>j).filter(j=>j!==i),near=shuffled17(all.filter(j=>twin108rows[j][1]===r[1]),hash16(r[0])),far=shuffled17(all.filter(j=>twin108rows[j][1]!==r[1]),hash16(r[0]+'far')),ids=[i,...(a<=2?[...far,...near]:[...near,...far]).slice(0,n-1)];
  const line=a<=2?twin108display(i):twin108full(i),q=card24('twin108','twin108:'+r[0],twin108art(i),[line],ids.map(j=>[twin108art(j),[twin108name(j)]]),0);
  q.fact20='twin108:'+r[0];q.twin108={i,tag:r[0],ids,line,display:twin108display(i),full:twin108full(i)};return q
 });
 if(twin108memo.size>=6)twin108memo.delete(twin108memo.keys().next().value);twin108memo.set(key,rows);return rows
};
const twin108oldA=appropriate34;appropriate34=(m,q,a)=>q.twin108?a>=2:twin108oldA(m,q,a);
const twin108oldP=prompt30;prompt30=(m,q)=>q.twin108?tx9(q.twin108.full):twin108oldP(m,q);
const twin108texts=()=>[...new Set([...twin108rows.flatMap((_,i)=>[twin108name(i),twin108full(i),twin108display(i)]),twin108hint,twin108slot,twin108sample,twin108good,twin108retry,twin108hide,twin108show,twin108memory])];
const twin108English=new Set(twin108texts().map(x=>x.split('|')[1]));const twin108oldT=texts9;texts9=()=>[...twin108oldT(),...twin108texts()];
prompts16.twin108=twin108hint;const twin108start=start9;start9=id=>twin108limited(id)?begin17(id):twin108start(id);
const twin108oldChoices=choices17;choices17=function(q,g){return q.twin108?(g.lastChoices17=mix9(q.opts.slice())):twin108oldChoices(q,g)};
const twin108engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17],r=q?.twin108;if(!r)return twin108engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false,hidden=false;
 b.innerHTML='<div class="stage16 twin108stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="twin108board"><div class="twin108pair"><button type="button" class="twin108example" aria-label="'+esc(tx9(twin108sample))+'">'+twin108art(r.i)+'<span class="twin108speaker">'+vIcon9()+'</span><span class="twin108covered" hidden>?</span></button><button type="button" class="twin108target" data-t="pair" aria-label="'+esc(tx9(twin108slot))+'"><span class="twin108plus" aria-hidden="true">＋</span></button>'+(age()>=5?'<button type="button" class="twin108memory">'+esc(tx9(twin108hide))+'</button>':'')+'</div><div class="choices16 twin108choices" data-count="'+opts.length+'" style="--num:'+opts.length+'">'+opts.map((v,i)=>'<button type="button" class="answer16 twin108answer" data-v="'+i+'">'+v+'</button>').join('')+'</div></div></div>';
 const root=b.querySelector('.twin108stage'),sample=root.querySelector('.twin108example'),target=root.querySelector('.twin108target'),memory=root.querySelector('.twin108memory'),els=[...root.querySelectorAll('.twin108answer')];
 const can=()=>!locked&&!busy9&&c.alive()&&g===game;
 const speak=words=>{if(can()&&voiceOn9()){wait9();say9(words)}};
 sample.onclick=()=>speak([r.line,twin108hint]);
 target.onclick=()=>speak([twin108slot]);
 if(memory)memory.onclick=()=>{if(!can())return;hidden=!hidden;sample.querySelector('.twin108art').hidden=hidden;sample.querySelector('.twin108covered').hidden=!hidden;memory.innerText=tx9(hidden?twin108show:twin108hide);memory.setAttribute('aria-pressed',String(hidden));if(hidden)speak([twin108memory])};
 els.forEach((e,i)=>{const w=option17(q,opts[i]);prepareAudio17(e,w);e.setAttribute('aria-label',w.map(tx9).join(' '))});
 function check(el){
  if(!can())return true;if(+el.dataset.v!==correct){c.bad([twin108retry],el);return true}
  locked=true;el.classList.add('hit16');sample.querySelector('.twin108art').hidden=false;sample.querySelector('.twin108covered').hidden=true;if(memory)memory.disabled=true;target.innerHTML=twin108art(r.i);root.classList.add('twin108complete');saveCard17(g,q);g.at16++;c.good([twin108good,twin108name(r.i)]);return true
 }
 dnd9(root,{tap:check,drop:check});c.demo=()=>[els[correct],target];c.ask(r.display,[...q.voice,twin108hint])
};
