// One mathematical fact per task. Art, option order and the answer alone never define a fact.
const before25=pool20,books25=book19;
const number25=ids21('numKenal numCari numKira numTulis numPair12 box14');
const sums25=ids21('tambah tambahBaris lazim+ tolak lazim- share10');
const numeric25=new Set([...number25,...sums25,'bus14']);
const banks25=new Map(),dedup25=new WeakMap();
function smartOptions25(n,limit=999,min=0){
 const v=[n,n-1,n+1,n-2,n+2].filter(x=>x>=min&&x<=limit);
 return v.map(x=>[String(x),digits22(x)])
}
function traceNumber25(n){
 const s=String(n),width=100*s.length;
 const art=Array.from(s,(d,i)=>digit24(+d).match(/<path[^>]+\/>/)[0].replace('transform=""','transform="translate('+(100*i)+' 0)"')).join('');
 return '<svg class="digit24 pen25" viewBox="0 0 '+width+' 100">'+art+'</svg>'
}
function badge25(n){
 return '<span class="code25">'+Array.from(String(n),v=>'<b>'+v+'</b>').join('')+'</span>'
}
function blocks25(n){
 const parts=[[100,Math.floor(n/100)],[10,Math.floor(n/10)%10],[1,n%10]];
 return '<span class="blocks25">'+parts.filter(([v,a])=>a).map(([v,a])=>'<span class="unit25 u'+v+'">'+('<i>'+v+'</i>').repeat(a)+'</span>').join('')+'</span>'
}
function numerical25(m){
 let out=[],id=m.id,trace=id==='numTulis',box=id==='box14',count=box||id==='numKira',a=age();
 for(let n=1;n<=700;n++){
  const label=digits22(n),limit=a<4?3:a===4?5:a===5?10:a===6?20:a===7?100:700;
  const guided=n>limit,level=n<=limit?0:Math.ceil(n/10);
  let voice=label,type='code21',cue=badge25(n);
  if(trace){cue=traceNumber25(n);type='trace24'}
  else if(count||id==='numPair12'){
   const item=box?17:id==='numPair12'?405:421;
   let image=n<=10?'<span class="counters25">'+pic9(item).repeat(n)+'</span>':blocks25(n);
   type=guided?'code21':'tray22';voice=guided?label:[];
   cue='<span class="guide25">'+image+(guided?badge25(n):'')+'</span>'
  }else if(id==='numCari'&&!guided){type='numeral22';cue='♫'}
  const opts=smartOptions25(n,n<=limit?limit:Math.max(9,Math.ceil(n/10)*10),1);
  let q=card24(type,'quantity:'+n,cue,voice,opts,level);
  if(trace)q.trace24=n;
  out.push(q)
 }
 return out
}
function sumSet25(m){
 const id=m.id,out=[],a=age(),sub=id==='tolak'||id==='lazim-',vertical=id.startsWith('lazim');
 const easy=a<=4?5:a===5?10:a===6?20:a===7?50:100;
 if(id==='share10'){
  for(let d=2;d<=12;d++)for(let r=1;r<=60;r++){
   const n=d*r,part=n>easy&&a<9;
   const cue='<span class="guide25"><b>'+n+' ÷ '+d+'</b>'+(part?'<span class="plates25">'+('<i>'+r+'</i>').repeat(d)+'</span>':'')+'</span>';
   out.push(card24('share','/:'+n+'.'+d,cue,[...digits22(n),'bahagi|divided by',num9(d)],smartOptions25(r,61),n<=easy?0:Math.ceil(n/12)))
  }
  return out
 }
 for(let x=1;x<=60;x++)for(let y=1;y<=x;y++){
  const n=sub?x-y:x+y,max=sub?x:n;
  if(max>60)continue;
  const symbol=sub?'−':'+',fact=sub?'-:'+x+'.'+y:'+:'+pair20(x,y);
  const guided=max>easy&&a<7;
  let cue=vertical?'<span class="column20">'+x+'<br>'+symbol+' '+y+'</span>':'<b>'+x+' '+symbol+' '+y+'</b>';
  if(max<=10&&!vertical){
   const art=pic9(17),right=pic9(170);
   cue=plates24({pic:art},sub?n:x,{pic:sub?art:right},y,sub)+cue
  }else if(guided)cue+=blocks25(n)+(n===0?badge25(0):'');
  const opts=smartOptions25(n,Math.max(max,3));
  const q=card24(sub?'sub':'add',fact,'<span class="guide25">'+cue+'</span>',[num9(x),sub?kata24.minus24:kata24.plus24,num9(y)],opts,max<=easy?0:Math.ceil(max/5));
  if(guided)q.guide25=n;
  out.push(q)
 }
 return out
}
function buses25(){
 const out=[];
 for(let n=1;n<=14;n++)for(let off=1;off<=n;off++)for(let on=1;on<=14-n+off;on++){
  if(off===on)continue;
  const total=n-off+on;
  let cue='<span class="guide25">'+pic9(456)+'<b>'+n+' − '+off+' + '+on+'</b></span>';
  out.push(card24('q18n16','bus:'+n+'.'+off+'.'+on,cue,[prompts16.q18n17,num9(n),prompts16.q18n15,num9(off),prompts16.q18n14,num9(on)],smartOptions25(total,14),Math.ceil(Math.max(total,n)/4)))
 }
 return out
}
function meaning25(m,q){
 const f=q.fact20;
 if(q.word20)return 'spell:'+q.word20.toLowerCase();
 if(q.type==='spot22')return 'find:'+q.pair22[q.sky22][0];
 if(q.type==='sound')return 'sound:'+q.voice[0];
 if(q.species22)return 'animal:'+tx9(q.voice[0]).toLowerCase();
 if(m.id==='odd'||m.id==='pattern'){
  const seq=q.voice.map(t=>tx9(t).toLowerCase());
  return m.id==='odd'?seq.sort().join('/'):seq.slice(0,2).join('/')
 }
 if(f.startsWith('busBoard:'))return 'bus:'+f.slice(9);
 if(f.startsWith('n7:')){
  const [w,x,y]=f.slice(3).split('.').map(Number);return 'change:'+w+'.'+pair20(x,y)
 }
 if(f.startsWith('compare:')){
  let [t,x,y]=f.slice(8).split('.').map(Number);return 'comparison:'+t+':'+pair20(x,y)
 }
 return f
}
pool20=function(m){
 if(numeric25.has(m.id)){
  const cache=[m.id,age(),state.lang].join('/');
  if(!banks25.has(cache)){
   if(banks25.size>=8)banks25.delete(banks25.keys().next().value);
   banks25.set(cache,number25.has(m.id)?numerical25(m):m.id==='bus14'?buses25():sumSet25(m))
  }
  return banks25.get(cache)
 }
 const old=before25(m);
 if(!dedup25.has(old)){
  let seen=new Set();
  dedup25.set(old,old.filter(q=>{
   const k=meaning25(m,q);
   if(seen.has(k))return false;
   seen.add(k);return true
  }))
 }
 return dedup25.get(old)
};
// Preserve solved arithmetic when upgrading older profiles. Legacy keys contain produce names.
const readBefore25=reads20,checked25=new Set();
function migrate25(id,history){
 const old=new Set(history),all=new Set(old),mark=f=>all.add(factCode20(f));
 if(id==='bus14'){
  for(let n=1;n<=10;n++)for(let d=1;d<=n;d++)for(let k=1;k<=10;k++){
   const triple=n+'.'+d+'.'+k;
   if(old.has(factCode20('busBoard:'+triple)))mark('bus:'+triple)
  }
 }else if(foodGames24.has(id)){
  for(let n=1;n<=100;n++)if(old.has(factCode20('selectCount:'+n)))mark('quantity:'+n);
  for(const a of [3,4,5,6]){
   for(const q of food24(id,a)){
    if(!old.has(factCode20(q.fact20)))continue;
    const [x,y]=q.fact20.match(/=\d+/g).map(t=>+t.slice(1));
    if(id==='share10')mark('/:'+2*(x+y)+'.2');
    else if(id==='tolak'||id==='box14'){
     if(id==='tolak')mark('-:'+(x+y)+'.'+y);
     else mark('quantity:'+(x+y))
    }else if(id==='tambah'||id==='tambahBaris')mark('+:'+pair20(x,y));
    else mark('quantity:'+(id==='numPair12'?x+y:x))
   }
  }
 }
 return [...all]
}
reads20=function(id){
 const h=readBefore25(id),key=prefix20(id);
 if(quality15||!numeric25.has(id)||checked25.has(key))return h;
 checked25.add(key);
 if(!h.length)return h;
 const updated=migrate25(id,h);
 if(updated.length>h.length)keep20(id,updated);
 return updated
}
