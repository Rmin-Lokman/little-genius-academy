// One continuous book per child, game and language. A session is only a window into that book.
const baseSignature19=signature17,baseChoice19=choices17,baseOption19=option17,baseDeck19=deck17;
const pairLabel19='Cari pasangan yang betul.|Find the matching picture.';
prompts16.duo19=pairLabel19;
const picturePool19=Array.from(contentPics17,([pic,x])=>({pic,sound:nm9(x),p:x.p})).filter(x=>!['foot','leg'].includes(x.sound.split('|')[1]));
const cache19=new WeakMap();
const text19=v=>v.includes('<')?picture17(v):'<b class="v19">'+esc(v)+'</b>';
const wrap19=(a,b)=>'<span class="twins19"><span>'+text19(a)+'</span><span>'+text19(b)+'</span></span>';
const audio19=(q,v)=>baseOption19(q,v);
const and19='dan|and';
function unit19(q){
 if(q.unit19)return q.unit19;
 const say=q.type==='task17'?q.voice:[prompts16[q.type],...q.voice];
 const other=q.opts.filter(x=>x!==q.right);
 if(!other.length)return null;
 let cue=q.cue==='♫'?'<span class="sound17"><i></i><i></i><i></i></span>':q.cue;
 return {source:q,caption:prompts16[q.type],cue,ans:q.right,wrong:other,say,hear:v=>audio19(q,v),tag:signature17(nullSafe19,q)}
}
const nullSafe19={id:'',cat:''};
function item19(x,y){
 return {caption:prompts16.match,cue:x.pic,ans:x.pic,wrong:[y.pic],say:[x.sound],hear:z=>[z===x.pic?x.sound:y.sound],tag:'pic'+x.p}
}
function duo19(a,b,id,key,salt){
 let right=wrap19(a.ans,b.ans);
 let u=a.wrong[salt%a.wrong.length],v=b.wrong[(salt+1)%b.wrong.length];
 let opts=[right,wrap19(u,b.ans),wrap19(a.ans,v)];
 let cue=wrap19(a.cue,b.cue),voice=[...a.say,and19,...b.say];
 return {type:'duo19',key,semanticKey:key,cue,right,voice,opts,duo:[a,b],alt:[u,v],pick:salt%2,scene:0,label:''}
}
option17=function(q,s){
 if(!q.duo)return baseOption19(q,s);
 let i=q.opts.indexOf(s),[a,b]=q.duo;
 return [...a.hear(i===1?q.alt[0]:a.ans),and19,...b.hear(i===2?q.alt[1]:b.ans)]
};
choices17=function(q,g){
 if(!q.duo)return baseChoice19(q,g);
 return g.lastChoices17=mix9([q.right,q.opts[1+q.pick]])
};
signature17=(m,q)=>q.fresh19||q.duo?q.key:baseSignature19(m,q);
function extras19(m,bank){
 let seed=hash16('sesi19.'+m.id),pictures=shuffled17(picturePool19,seed);
 let out=[],seen=new Set(),id=m.id,cat=m.cat;
 const available=new Set(bank.map(q=>q.cue));
 const sku=new Set();
 function add(q){
  if(seen.has(q.key)||out.length>=560)return;
  let token=q.cue+'~'+q.voice.join('~');
  if(sku.has(token))return;
  sku.add(token);seen.add(q.key);out.push(q)
 }
 // Counting sets are defined by the objects counted and the actual quantity.
 if(['numKenal','numTulis','numKira','numCari'].includes(id)){
  const used=new Set(bank.filter(q=>q.type==='count').map(q=>q.cue));
  for(let n=1;n<=3;n++)for(let x of pictures){
   let cue='<span class="pile16">'+x.pic.repeat(n)+'</span>';
   if(!used.has(cue))add({fresh19:true,type:'count',cue,right:String(n),opts:['1','2','3'],voice:[x.sound],key:'count19.'+x.p+'.'+n})
  }
 }
 // Two missing letters, two clocks, two calculations, or two items on one card.
 // Select distinct facts first, before considering any of the answer choices.
 const map=new Map();
 for(let q of shuffled17(bank,seed)){
  let k=baseSignature19(m,q);
  if(map.has(k)||q.cue.includes('q18strip')||q.cue.includes('pile16')||q.cue.includes('ring9')||q.type==='task17'&&q.cue.length>42)continue;
  if(q.cue==='♫'||['sound','clock17','time','group17','locate17','coast17'].includes(q.type))continue;
  if(!q.cue.includes('<')&&q.cue.length>15)continue;
  let u=unit19(q);if(!u)continue;
  u.tag=code17(k);map.set(k,u)
 }
 let usable=[...map.values()];
 if(cat==='abc'&&usable.length>=24&&usable.every(x=>/^[A-Za-z]$/.test(x.ans)&&x.cue.length===1)){
  // Alphabet trains: the two letters must appear in the requested order.
  for(let i=0;i<usable.length;i++)for(let j=0;j<usable.length;j++)if(i!==j){
   const a=usable[i],b=usable[j];
   add(duo19({...a,say:a.say.slice(1)},{...b,say:b.say.slice(1)},id,'train19.'+a.ans+b.ans,seed+i+j))
  }
 }
 if(out.length<560&&usable.length>=8){
  for(let gap=1;gap<usable.length&&out.length<560;gap++)for(let i=0;i<usable.length&&out.length<560;i++){
   let a=usable[i],b=usable[(i+gap)%usable.length];
   if(a.ans===b.ans||a.cue===b.cue||a.say[0]!==b.say[0])continue;
   let key='links19.'+JSON.stringify([a.tag,b.tag].sort());
   let x={...a,say:a.say.slice(1)},y={...b,say:b.say.slice(1)};
   let q=duo19(x,y,id,key,seed+gap+i);
   q.voice=[a.say[0],...x.say,and19,...y.say].filter(t=>t!==and19||x.say.length&&y.say.length);
   add(q)
  }
 }
 // When the core alphabet of a topic is small, match two independent attributes.
 // The second target must itself be solved. It is never a decorative background.
 let core=new Map();
 for(let q of bank){
  let u=unit19(q);if(!u)continue;
  let k=baseSignature19(m,q);
  if(cat==='warna'||cat==='bentuk'||id==='solid')k=q.right;
  if(!core.has(k))core.set(k,{...u,tag:code17(k)})
 }
 let base=shuffled17([...core.values()],seed+159);
 if(id==='faunaBunyi')base=base.filter(x=>x.say.some(v=>v.startsWith('♪')));
 if(id==='jam')base=bank.filter(q=>q.type==='time').map(q=>({...unit19(q),tag:'time'+q.right}));
 if(id==='duitKenal')base=bank.filter(q=>q.right.includes('<')).map(unit19);
 if(out.length<560){
  for(let n=0;n<pictures.length&&out.length<560;n++)for(let i=0;i<base.length&&out.length<560;i++){
   let a=base[i],j=(n+31*i)%pictures.length,x=pictures[j],y=pictures[(j+17)%pictures.length];
   if((base.length<=40&&available.has(x.pic))||x.pic===a.ans||x.pic===a.cue||a.cue.includes(x.pic))continue;
   const b=item19(x,y),key='bag19.'+JSON.stringify([a.tag,b.tag]);
   const q=duo19(a,b,id,key,n+i+seed);

   if(a.cue.includes('sound17'))q.sound19=true;
   add(q)
  }
 }
 if(out.length<500)throw Error('Short book '+id+' '+out.length);
 return out
}
function library19(m){
 let b=baseDeck19(m);if(cache19.has(b))return cache19.get(b);
 let unique=new Map(),clues=new Set();
 for(let q of b){
  let s=baseSignature19(m,q),key=JSON.stringify([q.type,q.cue,q.voice]);
  if(!unique.has(s)&&!clues.has(key)){unique.set(s,q);clues.add(key)}
 }
 let original=[...unique.values()],more=extras19(m,original);
 let library={original,more};cache19.set(b,library);return library
}
// Small fixed-width ids keep 500 checks per game for three children well below the browser quota.
const legacyRead19=get17;
function packId19(key){
 const [a,b]=key.split('.').map(s=>parseInt(s,36));
 return String.fromCharCode(256+(a&32767),256+((a>>>15)&32767),256+(a>>>30),256+b)
}
function readMarks19(data){
 let out=[];
 for(let i=0;i+3<data.length;i+=4){
  let n=data.charCodeAt(i)-256+(data.charCodeAt(i+1)-256)*32768+(data.charCodeAt(i+2)-256)*1073741824;
  out.push(n.toString(36)+'.'+(data.charCodeAt(i+3)-256).toString(36))
 }
 return out
}
const marks19=new Map();
get17=function(key,def){
 if(!key.startsWith('one17.')||quality15)return legacyRead19(key,def);
 let saved='';try{saved=localStorage.getItem('checked19.'+key)||''}catch{}
 if(marks19.get(key)===saved&&cache17.has(key))return cache17.get(key);
 let old=legacyRead19(key,[]);
 let values=Array.from(new Set([...old,...readMarks19(saved)]));
 cache17.set(key,values);marks19.set(key,saved);return values
};
function history19(id){return get17(record17(id),[])}
function persist19(id,values){
 let k=record17(id);cache17.set(k,values);
 if(quality15)return;
 try{
  let s=values.map(packId19).join('');
  localStorage.setItem('checked19.'+k,s);marks19.set(k,s)
 }catch{toast(T('Storan penuh. Kemajuan sesi ini sahaja.','Storage full. Progress for this session only.'))}
}
const savePrevious19=saveCard17;
saveCard17=function(g,q){
 if(!g.single17)return savePrevious19(g,q);
 let h=history19(g.id),key=identity17(g.meta16,q);
 if(!h.includes(key))persist19(g.id,h.concat(key))
};
function import19(m){
 if(quality15)return;
 let pos=pos16(m.id);if(!pos)return;
 let key='import19.'+record17(m.id);
 if(get17(key,0)>=pos)return;
 let b=shuffled17(baseDeck19(m),hash16([m.id,state.lang,active].join('-'))),past=new Set(history19(m.id));
 for(let i=0;i<pos;i++)for(let index of cycle17(b.length,i))past.add(identity17(m,b[index]));
 persist19(m.id,[...past]);store17(key,pos)
}
function book19(m){
 let {original,more}=library19(m),seed=hash16([m.id,state.lang,active].join('-'));
 let seen=new Set(history19(m.id)),ids=new Set(),first=[],extra=[];
 let unique=(list,to)=>{
  for(let q of shuffled17(list,seed)){
   let key=identity17(m,q);if(ids.has(key))continue;
   ids.add(key);if(!seen.has(key))to.push(q)
  }
 };
 unique(original,first);unique(more,extra);
 let done=ids.size-first.length-extra.length,all=[];
 // Keep the introductory round simple. Continue with the same unused cards after a restart.
 let i=0,j=0;
 while(i<first.length||j<extra.length){
  let n=all.length+done;
  let normal=i<first.length&&(j===extra.length||n<5||n%3!==2);
  let arr=normal?first:extra,k=normal?i:j;
  let last=all[all.length-1],q=arr[k];
  if(last&&last.right===q.right){
   for(let t=k+1;t<Math.min(k+12,arr.length);t++)if(arr[t].right!==last.right){[arr[k],arr[t]]=[arr[t],arr[k]];break}
  }
  all.push(arr[k]);if(normal)i++;else j++
 }
 return {bank16:all,at16:done,total17:ids.size,base17:done,single17:true}
}
initDeck17=function(m){return book19(m)};
let five19=false;
const meterBefore19=showCount17;
showCount17=function(g,q,t){
 const before=meterBefore19(g,q,t);
 const size=five19?5:qn9();
 const n=Math.floor((g.at16-g.i)/size)+1;
 return '<b class="session19">'+T('Sesi ','Round ')+n+'</b>'+before
};
const open19=begin17;
begin17=function(id){
 let m=catalog16.find(x=>x.id===id);
 if(!m||age()<m.min||limitHit())return hub();
 import19(m);
 if(history19(id).length>=500&&!book19(m).bank16.length){toast(tx9(lines17.done));say9(lines17.done);return}
 open19(id,true)
};
begin16=id=>begin17(id);
const chooseBefore19=choose;
choose=function(i){five19=get17('five19.'+i,false);chooseBefore19(i)};
tab17=function(n){
 selecting17=false;five19=n===2;store17('five19.'+active,five19);freshMode17=true;switch16(n!==0);say9(n?lines17.tap:U9.mod)
};
barTabs17=function(){
 let selected=!menu16?0:five19?2:1;
 return '<div class="modes17">'+[T('Tanpa ulang','No repeats'),T('100 sesi','100 rounds'),T('Main bebas','Free play')].map((x,i)=>{
  let n=[1,2,0][i];
  return '<button aria-pressed="'+(n===selected)+'" onclick="tab17('+n+')">'+x+'</button>'
 }).join('')+'</div>'
};
const end19=finish9;
finish9=function(){
 let h=end19();if(game.eng!=='quest16')return h;
 if(game.at16>=game.total17)return h.replace(/<button class="big9" onclick="start9\(.*?<\/button>/,'');
 return h.replace('<div class="btns9">','<div class="total19">'+game.at16+' / '+game.total17+' '+T('selesai','done')+'</div><div class="btns9">')
};
// Both pockets belong to the same order. Each needs its own answer.
// Always read the active clue first. No point or history entry for a half-completed card.
function duoBoard19(b,c,g,q){
 const stage=Number(g.pocket19===q),pair=q.duo;
 const u=pair[stage],source=u.source,voice=u.say;
 if(stage)c.miss=g.firstMiss19||0;
 const label=source?.type==='task17'?prompts16.task17:u.caption||prompts16.match;
 const sound=voice[0]===label||source?.type==='task17'?voice:[label,...voice].filter(Boolean);
 let answers=mix9([u.ans,q.alt[stage]]);
 b.dataset.kind='duo19';
 g.current17=q;
 document.querySelectorAll('.hand9').forEach(el=>el.remove());
 function card(z,i){
  let face=z.cue;
  if(face.includes('sound17')&&!voiceOn9())face=tx9(z.hear(z.ans)[0]);
  let cls=(i===stage?'active19':i<stage?'done19':'next19');
  if(!face.includes('<')&&face.length>7)cls+=' sentence19';
  if(!face.includes('<')&&face.length>32)cls+=' story19';
  return '<button class="challenge19 '+cls+'" '+(i===stage?'data-t="goal"':'')+'><span class="step19">'+(i<stage?'✓':i+1)+'</span><span class="pocket19">'+text19(face)+'</span></button>'
 }
 b.innerHTML='<div class="stage16"><div class="meter16">'+showCount17(g,q,{})+'</div><div class="tray19">'+pair.map(card).join('')+'</div><div class="choices16">'+answers.map((x,i)=>'<button data-v="'+i+'" class="answer16">'+text19(x)+'</button>').join('')+'</div></div>';
 let ok=false;
 b.querySelectorAll('.challenge19').forEach((el,i)=>{
  el.onclick=()=>{if(i===stage)repeat9();else say9(pair[i].say.length?pair[i].say:pair[i].hear(pair[i].ans))};
  el.setAttribute('aria-label',String(i+1)+' '+tx9(pair[i].caption||prompts16.match))
 });
 let els=[...b.querySelectorAll('.answer16')];
 els.forEach((el,i)=>{
  prepareAudio17(el,u.hear(answers[i]));
  if(source)showHelp17(source,answers[i],el)
 });
 c.ask(label,sound);c.demo=()=>[els[answers.indexOf(u.ans)]];
 function check(el){
  if(ok||busy9||game!==g||!c.alive())return true;
  if(answers[+el.dataset.v]!==u.ans){c.bad([],el);return true}
  ok=true;el.classList.add('hit16');
  b.querySelector('.active19').classList.add('solved19');
  if(stage){
   g.pocket19=null;saveCard17(g,q);g.at16++;c.good()
  }else{
   g.firstMiss19=c.miss;g.pocket19=q;clearTimeout(idle9);hush9();ding9(true);
   let next=()=>{if(c.alive()&&game===g&&g.pocket19===q){render()}};
   if(quality15)next();else setTimeout(next,460)
  }
  return true
 }
 dnd9(b,{tap:check,drop:check})
}
const launch19=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 const q=g.bank16[g.at16-g.base17];
 if(q?.duo)return duoBoard19(b,c,g,q);
 launch19(b,c,g)
};
