const history15=new Map(),quality15=typeof document!=='undefined'&&!!document.getElementById?.('run')&&typeof location!=='undefined'&&/test(?:1[6789]|2[012])\.html$/.test(location.pathname);
const stable15=x=>typeof x==='object'?x.ms??x.p??x.g??JSON.stringify(x):x;
function historyList15(key){
 let name='lga15.'+active+'.'+state.lang+'.'+key;
 if(!history15.has(name)){let a=[];try{if(!quality15)a=JSON.parse(localStorage.getItem(name)||'[]')}catch{}history15.set(name,Array.isArray(a)?a:[])}
 return [name,history15.get(name)]
}
function remember15(pair,value,cap=100){
 let [k,a]=pair,i=a.indexOf(value);if(i>=0)a.splice(i,1);a.push(value);if(a.length>cap)a.splice(0,a.length-cap);
 if(!quality15)try{localStorage.setItem(k,JSON.stringify(a))}catch{}
}
function take15(key,list,fn=stable15){
 if(!list.length)throw Error('No choices for '+key);
 let pair=historyList15(key),seen=new Set(pair[1]),unused=list.filter(x=>!seen.has(fn(x)));
 let x=unused.length?pick9(unused):list.reduce((x,y)=>pair[1].indexOf(fn(x))<=pair[1].indexOf(fn(y))?x:y);
 remember15(pair,fn(x),Math.max(100,Math.min(450,list.length)));return x
}
function fresh15(key,make,signature,tries=14){
 let pair=historyList15(key),a=pair[1],oldest=Infinity,best,bestSig;
 for(let i=0;i<tries;i++){let x=make(),s=signature(x),at=a.indexOf(s);if(at<oldest){oldest=at;best=x;bestSig=s}if(at<0)break}
 remember15(pair,bestSig);return best
}
function mixSet15(key,arr,n){return fresh15(key,()=>mix9(arr).slice(0,n),a=>a.map(stable15).sort().join('~'))}
function varied15(g,arr,n){return mixSet15(g.id+'.set',arr,n)}
function choices15(g,answer,rest,n,key=stable15){
 let others=[...new Map(rest.filter(x=>key(x)!==key(answer)).map(x=>[key(x),x])).values()];
 let os=fresh15(g.id+'.opts',()=>[answer,...mix9(others).slice(0,n-1)],a=>a.map(key).sort().join('~'));
 return fresh15(g.id+'.order',()=>mix9(os),a=>a.map(key).join('/'),6)
}
draw9=function(g,list,key=x=>x.ms){return take15(g.id+'.q',list,key)};
next7=function(key,length){return take15('old.'+key,Array.from({length},(_,i)=>i))};
const previousQuestion15=question7;
question7=function(a){
 let q=['odd','pattern'].includes(a.mode)?fresh15('old.'+a.id,()=>previousQuestion15(a),q=>JSON.stringify([q.seq,q.opts.slice().sort()])):previousQuestion15(a);
 if(q.opts?.length&&['times','division','calc','balance','same','blocks','science','sense','solid','odd','pattern','float'].includes(a.mode)){
 let right=q.opts[q.ans];q.opts=fresh15('old.'+a.id+'.opts',()=>shuffle2(q.opts),a=>a.join(','),5);q.ans=q.opts.indexOf(right)
 }
 return q
};
const mazeBefore15=maze5;
// Retain the selected route as well as its obstacles if the history is full.
const baseMaze15=mazeBefore15;
maze5=function(){Object.assign(game,fresh15('maze.'+age(),()=>{baseMaze15();return {path:game.path,rocks:game.rocks,stars:game.stars}},x=>x.rocks.map(Number).join('')+'-'+x.path.join('.')))};
const buckets15=new Map();
function column15(g,plus,L){
 let max=L<=2?20:L===3?30:99,key='col'+plus+max;
 if(!buckets15.has(key)){
 let pairs=[];for(let a=10;a<=max;a++)for(let z=1;z<=(plus?max-a:a);z++){
 if(L<3&&(plus?a%10+z%10>9:a%10<z%10))continue;
 pairs.push([a,z])
 }buckets15.set(key,pairs)}
 return take15(key,buckets15.get(key),x=>x[0]*100+x[1])
}
for(let op of ['+','-'])ENG9['col'+op]=(b,c,g)=>{let [a,z]=column15(g,op==='+',lv9());col9(b,c,a,z,op==='+'?'+':'−')};
function basket15(g,plus,L){
 let n=plus?[4,5,8,9,9][L]:[5,6,9,10,10][L],list=[];
 for(let a=plus?1:3;a<=n;a++)for(let z=1;z<=(plus?Math.min(n,10-a):a-1);z++)list.push([a,z]);
 return take15(g.id+'.expr',list,x=>x[0]*100+x[1])
}
for(let op of ['+','-'])ENG9['fruit'+op]=(b,c,g)=>{let [a,z]=basket15(g,op==='+',lv9());fruit9(b,c,g,a,z,op==='+')};
const imgs15=words15.map((s,i)=>{let [ms,en]=s.split('|');return {ms,en,p:400+i}});
for(let lang of ['ms','en']){
 let wordBank=new Map();
 for(let x of [...imgs15,...FRUIT9,...VEG9,...ANIMALS9,...RIDES9,...JOBS9]){
 let w=x[lang];if(!/^[a-z]{2,8}$/.test(w)||wordBank.has(w))continue;wordBank.set(w,x.p)
 }
 EJA9[lang]=Array.from(wordBank,([w,n])=>n+'|'+w)
}
const spellList15=(lang,L)=>EJA9[lang].map((_,i)=>ejaOf(lang,i)).filter(x=>x.w.length<=(L<3?6:8));
const plusPraise15='Bagus! Teruskan usaha!|You are doing great!';
PRAISE9.push(plusPraise15);
const praise15=()=>take15('praise',PRAISE9);
cheer7=function(){
 if(game?.mode?.startsWith('k9'))return;
 if(screen==='activity'&&game&&!game.finished){let v=praise15();say9(v);reward15(v)}
};
function reward15(v){
 if(!document.body||quality15)return;
 document.querySelector('.star15')?.remove();
 let badge=document.createElement('aside');badge.className='star15';badge.setAttribute('role','status');
 badge.innerHTML=pic9(pick9([4,5,8,12,49,48]))+'<strong>'+esc(tx9(v))+'</strong>';
 document.body.append(badge);setTimeout(()=>badge.remove(),1550)
}
async function warm15(m){
 for(let v of PRAISE9){
 if(!voiceOn9()||document.hidden||talk9||screen==='activity')return;
 let t=v.split('|')[0];if(!yatiMem9.has(t)){let o=await m.speak(t);yatiMem9.set(t,[URL.createObjectURL(o.blob),o.ms])}
 }
}
const clue15='Dengar dan pilih gambar yang betul.|Pick the picture that matches the sound.';
mod9('abc').games.unshift(['listen15','Dengar dan cari','Listen and find','listen15',2,405]);
mod9('num').games.push(['number15','Nombor hilang','Missing number','missing15',5,406]);
const priorIcon15=gicon9;
gicon9=(g,m)=>g[0]==='listen15'||g[0]==='number15'?pic9(g[5]):priorIcon15(g,m);
const objectBank15=[...imgs15,...ANIMALS9,...VEG9,...RIDES9,...FRUIT9,...JOBS9].filter(x=>!['bird','bear','plant','plane','boat','car','cat','dog','rabbit','orange','ship','rocking horse','top','foot','leg','water','ice','radish','padlock','watch','school bus','cabbage','seaplane','van','nurse','chef','baker','rooster','hen','chick','tree'].includes(x.en));
const listenBank15=objectBank15.filter((x,i,l)=>l.findIndex(y=>y.ms===x.ms||y.en===x.en)===i);
ENG9.listen15=(b,c,g)=>{
 const pool=listenBank15,x=draw9(g,pool),arr=choices15(g,x,pool,opts9());
 b.innerHTML='<div class="opts9 n'+arr.length+'">'+arr.map((v,i)=>'<button class="opt9" data-i="'+i+'" aria-label="'+esc(tx9(nm9(v)))+'">'+pic9(v.p)+'</button>').join('')+'</div>';
 b.onclick=e=>{let el=e.target.closest('[data-i]');if(!el||busy9)return;if(arr[el.dataset.i]===x){el.classList.add('yes9');c.good(nm9(x))}else c.bad([],el)};
 c.demo=()=>c.miss>1?[b.querySelector('[data-i="'+arr.indexOf(x)+'"]')]:null;
 c.ask((!voiceOn9()||age()>=5)?nm9(x):clue15,[nm9(x)]);
};
const missingPrompt15='Nombor manakah yang hilang?|Which number is missing?';
function sequence15(g,years){
 let bank=[],max=years<6?10:years<7?20:100;
 for(let d of (years<7?[1]:[1,2,5,10]))for(let i=1;i+3*d<=max;i++)for(let k of [1,2,3])bank.push([i,d,k]);
 return take15('missing15',bank,x=>x.join(':'))
}
ENG9.missing15=(b,c,g)=>{
 let [i,d,k]=sequence15(g,age()),ns=[i,i+d,i+2*d,i+3*d],x=ns[k],rest=Array.from({length:13},(_,n)=>x+n-6).filter(y=>y>=0&&y<=100&&!ns.includes(y)),arr=choices15(g,x,rest,3);
 b.innerHTML='<div class="steps15">'+ns.map((n,j)=>j===k?'<div class="slot9" data-t="'+x+'">?</div>':'<div>'+n+'</div>').join('')+'</div>'+tray9(arr,v=>v,'num15');
 fill9(b,c,{slots:[x],tileHtml:v=>v,name:el=>num9(+el.dataset.v),done:num9(x)});c.ask(missingPrompt15,[missingPrompt15,...ns.slice(0,k).map(num9)])
};
const allTexts15=texts9;texts9=()=>[...allTexts15(),clue15,missingPrompt15,...listenBank15.map(nm9)];
CLUES9[1]='Saya memeriksa pesakit dan mengenal pasti penyakit.|I examine patients and diagnose illnesses.';
science7[0][1]='Di manakah lebah mengumpulkan nektar?|Where do bees collect nectar?';

const voice15Ready=new Map();
function cache15(t,create){
 let pending=voice15Ready.get(t);if(!pending){pending=create().finally(()=>voice15Ready.delete(t));voice15Ready.set(t,pending)}return pending
}
// Bounded cache of short clips. Compare all bytes before sharing a decoded buffer.
const short15=[];
async function decode15(ctx,data){
 if(data.byteLength>135000)return ctx.decodeAudioData(data.slice(0));
 let bytes=new Uint8Array(data),hit=short15.findIndex(x=>{
 let v=x.bytes;if(v.length!==bytes.length)return false;
 for(let i=bytes.length-1;i>=0;i--)if(v[i]!==bytes[i])return false;
 return true});
 if(hit>=0){let [x]=short15.splice(hit,1);short15.push(x);return x.audio}
 let audio=await ctx.decodeAudioData(data.slice(0));
 if(audio.duration<3.5){short15.push({bytes,audio});if(short15.length>24)short15.shift()}
 return audio
}
function marketRound15(g,sen,change){
 const products=FRUIT9.map(x=>x.p),amounts=Array.from({length:sen?19:9},(_,i)=>(i+1)*(sen?50:100));
 let f=take15(g.id+'.item',products),price=take15(g.id+'.price.'+f,amounts);
 let options=choices15(g,f,products,3);
 return {fruit:f,price,options,pay:1000,due:change?1000-price:price}
}
const textsBeforeMoney15=texts9;
texts9=()=>[...textsBeforeMoney15(),...Array.from({length:19},(_,i)=>priceT9((i+1)*50))];
const prev7art15=art7;
art7=function(x,half=''){
 let id=({'🪨':465,'🪵':419,'🪙':471,'🧊':402,'🔑':435,'🍃':416,'🌈':424,'💧':401,'🦷':445,'👂':447,'⚽':405})[x];
 if(id)return '<span class="object7 '+half+'">'+pic9(id)+'</span>';
 return prev7art15(x,half)
};
