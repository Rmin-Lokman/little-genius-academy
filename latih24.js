// Single-task banks. Identity derives from the order, inventory or measurement, never the distractors.
Object.assign(prompts16,kata24);
Object.assign(bundle23,audio24);
const prior24=add22;
const bags24=[405,406,408,409,425,426,427,428,429,431,432,433,435,436,437,440,441,442,460,461,462,463,464,466,470,471,472,473,474,480,481,482,483,484,485,486,490,497].map(i=>({label:nm9(imgs15[i-400]),pic:pic9(i)}));
const duoPic24=(x,y)=>'<span class="kit24">'+x.pic+y.pic+'</span>';
const range24=n=>Array.from({length:n},(_,i)=>i);
function card24(type,id,cue,say,opts,level=0){
 let keys=opts.map(x=>x[0]);
 return one21(type,id,cue,say,keys[0],keys,{level22:level,audio21:v=>opts[keys.indexOf(v)][1]})
}
function pair24(id){
 const pack=id==='pack10',cook=id==='recipe14';
 const items=pack?bags24:cook?fresh23.slice(39):fresh23.slice(0,39);
 const out=[],type=pack?'pairBag24':cook?'pairCook24':'pairShop24';
 for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++){
  let x=items[a],y=items[b],alt=items.filter((_,i)=>i!==a&&i!==b);
  const choice=(l,r)=>[duoPic24(l,r),[l.label,r.label]];
  let p=choice(x,y),z=alt[(a*13+b)%alt.length],w=alt[(a+b*7+5)%alt.length];
  if(w===z)w=alt[(alt.indexOf(z)+1)%alt.length];
  const opts=[p,age()<=3?choice(z,w):choice(x,z),choice(w,y)];
  out.push(card24(type,'kit:'+x.label+'~'+y.label,p[0],p[1],opts))
 }
 return out
}
function trip24(){
 const tickets=vehicles23({id:'ridePadan'});
 for(const q of tickets){
  q.type='tickets24';q.cue=q.cue.replace(/<small>.*?<\/small>/,'');
  q.fact20=q.key='ticket:'+q.vehicle23;
  const prev=q.audio21,base=q.opts;
  q.opts=base.map(s=>'<span class="ticket24">'+s+'</span>');q.right=q.opts[0];
  q.audio21=v=>[kata24.ticket24,...prev(base[q.opts.indexOf(v)])]
 }
 return tickets
}
const draw24=(a,b)=>'<span class="board24">'+a+b+'</span>';
function compare24(id){
 let plant=id==='plant14',rain=id==='weather10',float=id==='float';
 const out=[];
 function draw(n){
  return svg21(plant?'<rect x="10" y="90" width="80" height="6" rx="3" fill="#a66126"/><path d="M50 91V'+(90-n)+'" stroke="#167c40" stroke-width="6"/><g transform="translate(50 '+(90-n)+')"><path d="M0 10Q-32 15 -30 -6Q-6 -5 0 10Q8 -7 30 -6Q32 14 0 10" fill="#23b870"/></g>':'<rect x="16" y="6" width="68" height="88" rx="8" fill="#e8faff" stroke="#0b4f7a" stroke-width="3"/><path fill="#078ad7" d="M19 91v-'+n+'h62v'+n+'Z"/><path stroke="#184867" stroke-width="2" d="M16 20h14M16 40h14M16 60h14M16 80h14"/>')
 }
 const flag=(k,v,c)=>'<span class="bar24">'+tx9(kata24[k])+'<i><b style="width:'+v+'%;background:'+c+'"></b></i></span>';
 for(let a=8;a<=83;a+=2)for(let b=a+12;b<=83;b+=2){
  if(!float){
   let type=plant?'stalk24':'moreRain24';
   const samples=[a,b].map(n=>[draw(n),[prompts16[type]]]);
   const cue=plant?pic9(417):pic9(423);
   let q=card24(type,'measure:'+a+'/'+b,draw24(samples[0][0],samples[1][0]),[],samples.slice().reverse(),b-a<22?1:0);
   // Present the two gauges as the answers. Keep a distinct accessible reading in the cue.
   q.gauge24=cue;out.push(q)
  }else{
   for(let [load,lift] of [[a,b],[b,a]]){
    const ans=['up24','down24'].map((k,j)=>['<span class="float24">'+svg21('<rect y="46" width="100" height="54" fill="#68d4ff"/><rect x="17" y="'+(j?77:36)+'" width="66" height="20" rx="6" fill="#bd692f" stroke="#70280f" stroke-width="3"/>')+tx9(kata24[k])+'</span>',[kata24[k]]]);
    const cue='<span class="raft24">'+flag('load24',load,'#a0441c')+flag('lift24',lift,'#087886')+'</span>';
    out.push(card24('raft24','buoyancy:'+load+'/'+lift,cue,[],load<lift?ans:ans.reverse(),b-a<22?1:0))
   }
  }
 }
 return out
}
function clock24(){
 let times=range24(33).map(i=>360+30*i),out=[];
 function face(n){
  let hr=Math.floor(n/60),h=hr%12||12,m=n%60;
  const period=hr<12?'morn24':hr===12?'noon24':hr<19?'afternoon24':'night24';
  const name=tx9(kata24[period]);
  const display=clock9(h+m/60).replace('d="M50 50V20"','d="M50 50V20" transform="rotate('+m*6+' 50 50)"');
  return ['<span class="clock24">'+display+'<b>'+h+':'+(m?'30':'00')+'</b><small>'+name+'</small></span>',[...clockAudio22(h*60+m),kata24[period]]]
 }
 for(let t of times)for(let u of times)if(t<u){
  let f=face(t),g=face(u);
  const strip='<span class="day24">'+pic9(420)+' → '+pic9(421)+'</span>';
  let q=card24('clock24','earlier:'+t+'/'+u,draw24(f[0],g[0]),[],[f,g],+(t%60!==0||u%60!==0));
  q.gauge24=strip;out.push(q)
 }
 return out
}
function bus24(){
 let out=[];
 for(let n=1;n<=10;n++)for(let off=0;off<=n;off++)for(let on=1;on<=10-n+off;on++){
  if(off===on)continue;
  if(off>0&&on>0)out.push(card24('before','busBoard:'+n+'.'+off+'.'+on,'<span class="spell16">'+pic9(456)+n+' − '+off+' + ? = '+(n-off+on)+'</span>',[prompts16.q18n17,num9(n),prompts16.q18n15,num9(off)],options24(on,10),2));
  let ans=n-off+on;
  out.push(card24('q18n16','bus:'+n+'.'+off+'.'+on,'<span class="spell16">'+pic9(456)+n+' − '+off+' + '+on+'</span>',[prompts16.q18n17,num9(n),prompts16.q18n15,num9(off),prompts16.q18n14,num9(on)],options24(ans,10),1))
 }
 return out
}
function options24(n,m){
 return [n,n-1,n+1,n-2,n+2].filter(x=>x>=0&&x<=m).map(x=>[String(x),[num9(x)]])
}
function plates24(x,a,y,b,cut=false){
 const size=a+b<=3?'big':a+b<=6?'mid':'mini';
 return '<span class="tray24 '+size+'">'+x.pic.repeat(a)+(cut?'<s>':'')+y.pic.repeat(b)+(cut?'</s>':'')+'</span>'
}
function food24(id,year=age()){
 const out=[],age0=year,small=age0<=3;
 const plus=['tambah','tambahBaris'].includes(id),minus=id==='tolak',share=id==='share10',box=id==='box14',pair=id==='numPair12';
 const type=plus?'fruit24':minus?'left24':share?'share24':box?'meal24':pair?'pairNum24':id==='numTulis'?'trace24':id==='numKenal'?'spot24':'basket24';
 const items=id==='box14'?fresh23.slice(39):fresh23.slice(0,39);
 const cap=age0<=3?(box?5:3):age0===4?5:age0===5?8:10;
 const list=[];
 for(let a=0;a<items.length;a++)for(let b=a+1;b<items.length;b++){
  let i=items[a],j=items[b];
  if(i.label.split('|').some((v,l)=>v.includes(j.label.split('|')[l])||j.label.split('|')[l].includes(v)))continue;
  list.push([i,j])
 }
 let ordered=shuffled17(list,hash16(id+'-orders'));
 for(let [k,arr] of ordered.slice(0,540).entries()){
  let [x,y]=k%2?arr:arr.slice().reverse();
  let n=1+k%(cap-1),m=1+Math.floor(k/(cap-1))%(cap-n);
  if(!plus&&!minus&&!share){n=1+k%cap;m=small?1:1+Math.floor(k/cap)%Math.min(3,cap)}
  let voice=[],cue='',opts,score=n;
  if(plus||minus){
   score=plus?n+m:n;
   cue=plates24(x,n,y,m,minus);
   voice=plus?[num9(n),x.label,kata24.plus24,num9(m),y.label]:[num9(n+m),kata24.minus24,num9(m)];
   opts=options24(score,cap)
  }else if(share){
   n=1+k%2;m=1+Math.floor(k/2)%2;
   cue='<span class="serve24">'+plates24(x,n*2,y,m*2)+'<b>↓</b>'+duoPic24({pic:pic9(432)},{pic:pic9(432)})+'</span>';
   opts=[[n,m],[n+1,m],[n,m+1]].map(([u,v])=>[plates24(x,u,y,v),[num9(u),x.label,num9(v),y.label]]);
   voice=[num9(n*2),x.label,num9(m*2),y.label]
  }else if(box){
   m=1+k%(cap-1);n=1+Math.floor(k/(cap-1))%(cap-m);
   cue='<span class="serve24">'+plates24(x,n,y,m)+'<b>↓</b>'+plates24(x,n,y,0)+'</span>';
   voice=[num9(n+m),kata24.minus24,num9(n)];opts=options24(m,cap)
  }else if(pair){
   n=1+k%(cap-1);m=1+Math.floor(k/(cap-1))%(cap-n);
   cue=plates24(x,n,y,m);voice=[];opts=options24(n+m,cap).filter(o=>+o[0]>0)
  }else{
   const digit=id==='numTulis'||id==='numKenal';
   cue='<span class="serve24">'+(digit?digit24(n):x.pic)+plates24(x,n,y,m)+'</span>';
   voice=digit?[num9(n),x.label]:[x.label];opts=options24(n,cap).filter(([v])=>+v>0)
  }
  const key='portions:'+x.label.split('|')[0]+'='+n+','+y.label.split('|')[0]+'='+m;
  let q=card24(type,key,cue,voice,opts,Math.floor((n+m)/4));
  if(id==='numTulis')q.trace24=n;
  if(pair)q.type='sum24';
  if(id==='tambahBaris'){
   q.cue='<span class="serve24">'+plates24(x,n,y,m)+'<b>'+n+' + ? = '+(n+m)+'</b></span>';
   q.type='before';q.voice=[];q.opts=options24(m,cap).map(z=>z[0]);q.right=String(m);q.audio21=v=>[num9(+v)]
  }
  q.skill24=(share?n+':'+m:plus||minus?Math.min(n,m)+':'+Math.max(n,m):q.right);
  q.level22=0;
  out.push(q)
 }
 return out
}
function digit24(n){
 const strokes=['M50 12C8 12 8 88 50 88S92 12 50 12','M33 30L50 13V88','M24 31Q25 12 50 12Q90 13 68 45L24 86H77','M25 24Q40 4 64 16Q87 37 48 48Q90 50 70 80Q45 97 22 76','M65 87V12L18 63H80','M73 13H31L26 47Q74 30 73 64Q71 98 24 81','M68 13Q26 15 24 61Q25 99 66 84Q90 60 63 45Q43 37 25 59','M20 14H77L38 88','M49 48C1 28 41 0 65 16C95 42 19 48 24 70C27 96 78 95 76 69Q74 57 49 48','M74 38Q73 4 36 14Q10 31 33 52Q66 65 74 38Q72 81 34 88'];
 const stroke=(d,x)=>'<path class="ink24" transform="'+x+'" d="'+d+'" fill="none" stroke="#165480" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>';
 return '<svg class="digit24" viewBox="0 0 100 100">'+(n===10?stroke(strokes[1],'scale(.55 1)')+stroke(strokes[0],'translate(44 0) scale(.55 1)'):stroke(strokes[n],''))+'</svg>'
}
function repeats24(id){
 let out=[],train=id==='numTren',cap=age()===4?8:10,seen=new Set();
 for(let size of [3,4])for(let i=0;i<cap**size;i++){
  let a=range24(size).map(k=>1+Math.floor(i/(cap**k))%cap);
  if(new Set(a).size<size)continue;
  let key=a.map((_,k)=>a.slice(k).concat(a.slice(0,k)).join('.')).sort()[0];
  if(seen.has(key))continue;seen.add(key);
  let at=hash16(key)%size,ans=a[at];
  let row=xs=>'<span>'+xs.map(v=>'<b>'+v+'</b>').join('')+'</span>';
  let cue='<span class="seq24 '+(train?'train24':'')+'">'+row(a)+row(a.map((v,k)=>k===at?'?':v))+'</span>';
  out.push(card24(train?'train24':'repeat24','cycle:'+key,cue,a.map(num9),a.map((_,k)=>a[(k+at)%size]).map(v=>[String(v),[num9(v)]]),size-3));
  if(out.length>=580)break
 }
 return out
}
function columns24(){
 const out=[];
 for(let a=1;a<=18;a++)for(let b=a;a+b<=19;b++)for(let c=b;a+b+c<=20;c++){
  const ns=[a,b,c],sum=a+b+c;
  for(let gap of [...new Set(ns),null]){
   let at=gap===null?-1:ns.indexOf(gap);
   let rows=ns.map((x,i)=>i===at?'?':x);
   let cue='<span class="column20">'+rows[2]+'<br>'+rows[1]+'<br>+ '+rows[0]+(at>=0?'<br>＝ '+sum:'')+'</span>';
   out.push(card24(at<0?'sum24':'before','column:'+ns.join('.')+':'+gap,cue,[],options24(gap??sum,20),at<0?0:1))
  }
 }
 return out
}
function money24(id){
 const out=[];
 const values=[5,10,20,50,100,500,1000,2000,5000,10000];
 const amount=v=>[num9(v<100?v:v/100),v<100?kata24.sen24:kata24.money24];
 const draw=v=>'<i class="'+(v<100?'coin24':'note24')+'" style="--bg:'+['#e0e6f0','#dbe4ef','#ffe5a1','#ffda79','#a8e5ff','#a6efd3','#ffb3b2','#ffcd8f','#adf1de','#dfc1fc'][values.indexOf(v)]+'">'+(v<100?v+' sen':'RM'+v/100)+'</i>';
 const wallet=row=>['<span class="wallet24">'+row.map(draw).join('')+'</span>',row.flatMap(amount)];
 if(id==='duitKenal'){
  function extend(row,k){
   if(row.length>=2){
    const v=row.at(-1),alts=values.filter(x=>!row.includes(x));
    const [f,g]=alts.slice(-2);
    const opts=[row,[...row.slice(0,-1),f],[...row.slice(0,-1),g]].map(wallet);
    out.push(card24('match24','wallet:'+row.join('.'),opts[0][0],opts[0][1],opts,row.length))
   }
   if(row.length<4)for(let i=k;i<values.length;i++)extend(row.concat(values[i]),i)
  }
  extend([],0);return out
 }
 const speech=v=>[...(v>=100?[num9(Math.floor(v/100)),kata24.money24]:[]),...(v%100?[num9(v%100),kata24.sen24]:[])];
 const label=v=>'RM'+(v/100).toFixed(2);
 const option=v=>[label(v),speech(v)];
 for(let x=1;x<=10;x++)for(let y=x;y<=20-x;y++)for(let c=5;c<=50;c+=5){
  let a=x*100,b=y*100+c,total=a+b,save=id==='save14',pay=id==='duitBayar';
  const result=save?a:total;
  const cue='<span class="bill24">'+(save?label(total)+' − '+label(b):label(a)+' + '+label(b))+'</span>';
  let opts=[result,result+50,result-50,result+100].map(option);
  if(pay)opts=[total,total+100,total-100].map(v=>{
   return ['<span class="pay24">'+label(v)+'</span>',speech(v)]
  });
  out.push(card24(save?'keep24':pay?'pay24':'price24','cents:'+a+'+'+b,cue,[...speech(save?total:a),save?kata24.minus24:kata24.plus24,...speech(b)],opts,Math.floor(total/500)))
 }
 return out
}
const beforeClue24=clue17;
clue17=q=>q.gauge24||beforeClue24(q);
const foodGames24=ids21('numKenal numCari numTulis numPair12 numKira box14 tambah tambahBaris tolak share10');
add22=function(m,core){
 const id=m.id,prev=prior24(m,core);
 if(core.length+prev.length>=500)return prev;
 let extra=[];
 if(['pack10','shop10'].includes(id))extra=pair24(id);
 if(id==='recipe14')extra=foodSet23({id:'sayurKenal'},[]).filter(q=>q.level22>0).map(q=>({...q,type:'recipe24'}));
 if(id==='trip14')extra=trip24();
 if(['weather10','plant14','float'].includes(id))extra=compare24(id);
 if(id==='jam')extra=clock24();
 if(id==='bus14')extra=bus24();
 if(id==='science')extra=sensesSet23({id:'sense'});
 if(foodGames24.has(id))extra=food24(id);
 if(['numTren','number15'].includes(id))extra=repeats24(id);
 if(id==='lazim+')extra=columns24();
 if(['duitKenal','duitBayar','cashier12','save14'].includes(id))extra=money24(id);
 return prev.concat(extra)
};
const render24=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 render24(b,c,g);
 const q=g.current17;if(!q?.trace24)return;
 const svg=b.querySelector('svg.digit24');if(!svg)return;
 let dots=[],pen=null,win=false;
 for(const line of svg.querySelectorAll('path.ink24')){
  const n=Math.ceil(line.getTotalLength()/12);
  for(let i=0;i<=n;i++){
   const base=line.getPointAtLength(i*line.getTotalLength()/n),tr=line.transform.baseVal.consolidate(); const p=tr?base.matrixTransform(tr.matrix):base;
   let d=document.createElementNS(svg.namespaceURI,'circle');d.setAttribute('cx',p.x);d.setAttribute('cy',p.y);d.setAttribute('r',4);d.setAttribute('fill','#ffdc65');svg.append(d);dots.push({p,d})
  }
 }
 function touch(e){
  if(win||pen!==e.pointerId||!svg.isConnected)return;
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  for(const t of dots)if(Math.hypot(pt.x-t.p.x,pt.y-t.p.y)<12){t.hit=true;t.d.setAttribute('fill','#41febb')}
  if(dots.every(t=>t.hit)&&c.alive()&&g.current17===q){win=true;c.demo()[0]?.click()}
 }
 svg.onpointerdown=e=>{pen=e.pointerId;svg.setPointerCapture(pen);touch(e)};
 svg.onpointermove=touch;svg.onpointerup=svg.onpointercancel=()=>pen=null;svg.onclick=e=>e.stopPropagation()
};
// Spread frequently recurring beginner skills across sessions in a stable order.
const ordered24=new WeakMap(),previousBook24=book19;
book19=function(m){
 let d=previousBook24(m);
 if(!foodGames24.has(m.id)||!d.bank16.some(q=>q.skill24))return d;
 let bank=pool20(m),orders=ordered24.get(bank);
 if(!orders)ordered24.set(bank,orders=new Map());
 const key=active+state.lang;
 if(!orders.has(key)){
  let pool=shuffled17(bank.filter(q=>q.skill24),hash16(key+m.id)),rank=new Map(),recent=[];
  while(pool.length){
   let pos=pool.findIndex(q=>!recent.includes(q.skill24));
   while(pos<0&&recent.length){recent.shift();pos=pool.findIndex(q=>!recent.includes(q.skill24))}
   const q=pool.splice(pos,1)[0];rank.set(q,rank.size+1);
   recent.push(q.skill24);if(recent.length>(age()<=3?1:2))recent.shift()
  }
  orders.set(key,rank)
 }
 let rank=orders.get(key);
 d.bank16.sort((a,b)=>(rank.get(a)||0)-(rank.get(b)||0));return d
};
