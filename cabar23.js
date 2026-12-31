// Single situation per card. No template permutations, and option order is never a key.
const priorExtra23=add22;
const bank23=new Map(),bundle23={...audioJob23,...audioSense23};
async function raw23(part){
 if(!bank23.has(part)){
  if(bank23.size>=6)bank23.delete(bank23.keys().next().value);
  bank23.set(part,fetch('./bekal23/'+part+'.bin').then(r=>{if(!r.ok)throw Error('clip');return r.arrayBuffer()}).catch(err=>{bank23.delete(part);throw err}))
 }
 return bank23.get(part)
}
const clipBase23=clip9;
clip9=function(lang,t,buf,opt,token){
 const x=lang==='en'&&bundle23[t];
 if(!x)return clipBase23(lang,t,buf,opt,token);
 const [part,offset,n]=x;
 return raw23(part).then(a=>playBuffer11(a.slice(offset,offset+n),'audio/mpeg',n/4,opt,token)).catch(()=>false)
};
Object.assign(prompts16,{
 kerjaKenal23:'Ini tugas siapa?|Who does this job?',
 kerjaCari23:'Cari orang yang sesuai.|Find the worker.',
 kerjaSiapa23:'Siapa yang boleh buat tugas ini?|Who can do this task?',
 kerjaTeka23:'Pilih pekerja yang betul.|Choose the right worker.',
 shift1423:'Siapa yang bertugas?|Who is on duty?',
 badanKenal23:'Anggota badan mana yang membantu kita?|Which body part helps you?',
 badanSentuh23:'Sentuh anggota yang betul.|Touch the right body part.',
 badanLabel23:'Namakan anggota ini.|Name the body part.',
 bodyPair1223:'Padankan anggota badan.|Match the body part.',
 sense23:'Deria apa yang kita gunakan?|Which sense do you use?',
 sense1423:'Pilih anggota yang betul.|Choose the body part.',
 contour23:'Padankan bentuk ini.|Match the same shape.',
 edge23:'Cari garis bentuk yang sama.|Match the outline.',
 draw23:'Surih bentuk ini.|Trace the outline.',
 tone23:'Padankan tona warna.|Match the same shade.'
});
const work23=ids21('kerjaKenal kerjaCari kerjaSiapa kerjaTeka shift14');
const senses23=ids21('sense sense14 badanKenal badanSentuh badanLabel bodyPair12');
function scenario23(type,id,line,choices){
 const cue='<span class="say23">'+esc(tx9(line))+'</span>';
 const options=choices.map(v=>v.pic);
 return one21(type,id,cue,[line],options[0],options,{audio21:v=>[choices[options.indexOf(v)].label],level22:Math.floor(tx9(line).length/16),scene23:true})
}
function occupations23(m){
 let workers=JOBS9.map(x=>({pic:pic9(x.p),label:nm9(x)}));
 const avoid=[[0,2,9,13,22],[1,13,14],[2,13,16],[3,10,11,12,13],[5,20],[4,18,21],[6,8,12],[7,16,22],[10,17,19,21],[15,22],[4,5,20],[0,17],[4,12]];
 return tugas23.flatMap((group,k)=>group.map((line,i)=>{
  const no=new Set(avoid.filter(a=>a.includes(k)).flat());
  const alt=workers.filter((_,j)=>j!==k&&!no.has(j));
  let card=scenario23(m.id+'23','work:'+line.split('|')[0],line,[workers[k],...shuffled17(alt,hash16(line)).slice(0,5)]);
  card.job23=k;return card
 }))
}
function sensesSet23(m){
 const tongue=core21(catalog16.find(x=>x.id==='sense')).find(q=>q.voice[0].includes('madu')).right;
 const labels=['mata|eye','telinga|ear','hidung|nose','lidah|tongue','tangan|hand'];
 const sense=['Penglihatan|sight','Pendengaran|hearing','Bau|smell','Rasa|taste','Sentuhan|touch'];
 const parts=[pic9(446),pic9(447),pic9(448),tongue,pic9(449)];
 let opts=parts.map((p,i)=>{
  const l=m.id==='sense'?sense[i]:labels[i];
  const titled=m.id==='badanLabel'||m.id==='sense';
  return {pic:titled?'<span class="part23">'+p+'<b>'+tx9(l)+'</b></span>':p,label:l}
 });
 return deria23.flatMap((group,k)=>group.map(line=>{
  let card=scenario23(m.id+'23','sense:'+line.split('|')[0],line,[opts[k],...opts.filter((_,i)=>i!==k)]);
  card.sense23=k;return card
 }))
}
const parts23=new Map();
function silhouettes23(){
 if(parts23.has('all'))return parts23.get('all');
 const uniq=new Set,all=[];
 for(let key of tileSet21(9)){
  const points=[...key].map(v=>parseInt(v,36)).map(i=>[i%5,Math.floor(i/5)]);
  const forms=[];
  for(let a of [1,-1])for(let b of [1,-1])for(let swap of [true,false]){
   let pts=points.map(([i,j])=>swap?[j*a,i*b]:[i*a,j*b]),x=Math.min(...pts.map(v=>v[0])),y=Math.min(...pts.map(v=>v[1]));
   forms.push(pts.map(([i,j])=>((j-y)*5+i-x).toString(36)).sort().join(''))
  }
  const f=forms.sort()[0];if(uniq.has(f))continue;
  uniq.add(f);all.push(key);if(all.length>=550)break
 }
 parts23.set('all',all);return all
}
function outlineCards23(m){
 const forms=shuffled17(silhouettes23(),hash16(m.id));
 return forms.map((code,i)=>{
  const type=m.id==='bentukLukis'?'draw23':'contour23';
  let q=shapeCard21(m,code,i,forms,null);q.type=type;q.audio21=()=>[prompts16[type]];
  q.sample21=()=>cube21(code,true);return q
 })
}
add22=function(m,core){
 if(work23.has(m.id))return occupations23(m);
 if(senses23.has(m.id))return sensesSet23(m);
 if(['bentukKenal','bentukPadan','bentukLukis'].includes(m.id))return outlineCards23(m);
 if(m.id==='warnaKenal')return tones22(m).map(q=>({...q,type:'tone23',audio21:()=>[prompts16.tone23]}));
 return priorExtra23(m,core)
};
Object.assign(bundle23,audioBuah23,audioSayur23);
const marketGames23=ids21('buahKenal sayurKenal makanCari makanAsing feed');
Object.assign(prompts16,{
 buahKenal23:'Buah apa yang diperlukan?|Which fruit do we need?',
 sayurKenal23:'Bahan apa yang diperlukan?|Which ingredient do we need?',
 makanCari23:'Cari bahan utama.|Find the main ingredient.',
 makanAsing23:'Di gerai buah atau gerai sayur?|Is it fruit or a vegetable at the market?',
 feed23:'Pilih pesanan yang kamu dengar.|Pick the order you hear.'
});
function produce23(veg){
 const pics=veg?[95,160,161,162,163,164,166,165,168,23,310,311,312,313,314]:[170,171,172,173,18,19,17,16,21,47,22,20,157,158];
 return (veg?menuSayur23:menuBuah23).map(([label,...orders],i)=>{
  const n=i-pics.length,pic=n<0?pic9(pics[i]):'<i class="pic9 food23 '+(veg?'veg23':'fruit23')+'" style="background-position:'+n%5*25+'% '+Math.floor(n/5)*25+'%"></i>';
  return {label,pic,orders,veg,i}
 })
}
const fresh23=[...produce23(false),...produce23(true)];
function foodSet23(m,core){
 const sort=m.id==='makanAsing',listen=m.id==='feed';
 const items=fresh23.filter(x=>m.id==='buahKenal'?!x.veg:m.id==='sayurKenal'?x.veg:true);
 const out=[],known=new Set(core.map(q=>q.right));
 const stalls=[{label:'Gerai buah|Fruit stall',pic:'<span class="part23">'+pic9(17)+'<b>'+T('Gerai buah','Fruit stall')+'</b></span>'},{label:'Gerai sayur|Vegetable stall',pic:'<span class="part23">'+pic9(95)+'<b>'+T('Gerai sayur','Vegetable stall')+'</b></span>'}];
 for(const item of items){
  if(sort&&item.veg&&[5,7,37,39].includes(item.i))continue;
  let similar=items.filter(x=>x!==item&&!x.label.split('|').some((s,i)=>item.label.split('|')[i].includes(s)||s.includes(item.label.split('|')[i])));
  for(const [n,line] of [item.label,...item.orders].entries()){
   if(n===0&&(known.has(item.pic)||sort&&item.i<(item.veg?15:14)))continue;
   const alt=similar.filter(x=>!x.label.split('|').some((w,i)=>line.split('|')[i].toLowerCase().includes(w)));
   const others=shuffled17(alt,hash16(line)).slice(0,5);
   const ticket=x=>({label:x.orders[n-1],pic:'<span class="order23">'+x.pic+'<b>'+esc(tx9(x.orders[n-1]))+'</b></span>'});
   let opts=sort?[stalls[+item.veg],stalls[+!item.veg]]:listen&&n?[item,...others].map(ticket):[item,...others];
   let q=scenario23(m.id+'23','market:'+line.split('|')[0],line,opts);
   q.level22=n?1+Math.floor(tx9(line).length/10):0;
   q.cue='<span class="dish23">'+(age()<=5||sort?item.pic:'')+q.cue+'</span>';
   q.food23=item.label;out.push(q)
  }
 }
 return out
}
const baseLesson23=add22;
add22=function(m,core){return marketGames23.has(m.id)?foodSet23(m,core):baseLesson23(m,core)};
Object.assign(bundle23,audioAdab23,audioSOS23);
Object.assign(prompts16,{
 safe23:'Adakah tindakan ini selamat?|Is this safe?',
 kind23:'Adakah ini adab yang baik?|Is this good behaviour?',
 rideKenal23:'Ini kenderaan apa?|Which vehicle is this?',
 rideCari23:'Cari kenderaan dalam foto.|Find the vehicle in this photo.',
 ridePadan23:'Padankan gambar.|Find the same picture.',
 rideTeka23:'Pilih kenderaan yang sepadan.|Which vehicle matches?',
 rideAsing23:'Kenderaan ini bergerak di mana?|Where does this vehicle travel?'
});
function habits23(safety){
 const good=safety?'Selamat|Safe':'Adab baik|Good manners',bad=safety?'Bahaya|Unsafe':'Perlu ubah|Needs changing';
 const opts=[good,bad].map((label,i)=>({label,pic:'<span class="action23 '+(i?'negative23':'positive23')+'"><i>'+(i?'×':'✓')+'</i><b>'+tx9(label)+'</b></span>'}));
 return (safety?selamat23:adab23).map(s=>{
  let line=s.slice(1),yes=s.startsWith('+');
  const q=scenario23(safety?'safe23':'kind23','action:'+line.split('|')[0],line,yes?opts:opts.slice().reverse());
  q.positive23=yes;return q
 })
}
const rides23=ids21('rideKenal rideCari rideAsing ridePadan rideTeka');
const modelsByKey23=new Map(angkut23.map(row=>[row[0],row]));
const photosByKey23=new Map();
async function showPhoto23(node){
 const [key,name,kind,part,start,length]=modelsByKey23.get(node.dataset.ride);
 try{
  if(!photosByKey23.has(key)){
   const data=await raw23(part);
   if(!node.isConnected)return;
   if(data.byteLength<start+length)throw Error();
   if(photosByKey23.size>=36){let id=photosByKey23.keys().next().value;URL.revokeObjectURL(photosByKey23.get(id));photosByKey23.delete(id)}
   if(!photosByKey23.has(key))photosByKey23.set(key,URL.createObjectURL(new Blob([data.slice(start,start+length)],{type:'image/webp'})))
  }
  node.style.backgroundImage='url('+photosByKey23.get(key)+')';
  node.textContent=''
 }catch{node.textContent=name}
}
function vehicles23(m){
 const kind={rail:['Kereta api|Train',27],car:['Kereta|Car',459],sky:['Kapal terbang|Plane',458],sea:['Kapal|Ship',455]};
 const surface={rail:0,car:0,sky:1,sea:2};
 const surfaces=[['Darat|Land',452],['Udara|Air',423],['Air|Water',468]];
 const type=(arr)=>({label:arr[0],pic:'<span class="part23">'+pic9(arr[1])+'<b>'+tx9(arr[0])+'</b></span>'});
 const choice=x=>({label:kind[x[2]][0],pic:'<i class="veh23" data-ride="'+x[0]+'">…</i>'});
 return angkut23.map((x,i)=>{
  let [id,name,k]=x;
  const item=choice(x);
  let options;
  if(m.id==='rideAsing')options=[surfaces[surface[k]],...surfaces.filter((_,j)=>j!==surface[k])].map(type);
  else if(m.id==='rideKenal'||m.id==='rideTeka')options=[k,...Object.keys(kind).filter(y=>y!==k)].map(y=>type(kind[y]));
  else options=[item,...[31,89,129,197].map(n=>choice(angkut23[(i+n)%angkut23.length]))];
  let cue='<span class="vehCue23">'+item.pic+'<small>'+esc(name)+'</small></span>';
  const q=one21(m.id+'23','transport:'+id,cue,[],options[0].pic,options.map(v=>v.pic),{vehicle23:id,level22:/Proton|Perodua/.test(name)?0:1,audio21:v=>[options.find(y=>y.pic===v).label]});
  if(m.id==='rideTeka'){
   q.cue='<span class="vehCue23">'+item.pic+'<small>'+esc(name)+'</small></span>';
   q.opts=options.map(y=>'<span class="vehWord23">'+tx9(y.label)+'</span>');q.right=q.opts[0];
   q.audio21=v=>[options[q.opts.indexOf(v)].label]
  }
  return q
 })
}
const oldAdd23=add22;
add22=function(m,core){
 if(m.id==='sos'||m.id==='world:doa')return habits23(m.id==='sos');
 if(rides23.has(m.id))return vehicles23(m);
 return oldAdd23(m,core)
};
const baseRender23=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 baseRender23(b,c,g);
 if(g.current17?.vehicle23)for(const node of b.querySelectorAll('[data-ride]'))showPhoto23(node)
};
// Children can trace a silhouette with a finger, or use the large matching tiles.
const label23=showCount17;
showCount17=function(g,q,t){return q.type==='tone23'?show21(g,q,t):label23(g,q,t)};
function traceShape23(svg,code,win){
 const cells=[...code].map(c=>parseInt(c,36)),width=Math.max(...cells.map(i=>i%5))+1,height=Math.max(...cells.map(i=>Math.floor(i/5)))+1;
 const r=85/Math.max(width,height),edges=[];
 for(let i of cells){
  let a=i%5,b=Math.floor(i/5),x=(100-width*r)/2+a*r,y=(94-height*r)/2+b*r+2;
  for(let [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
   if(a+dx>=0&&a+dx<5&&cells.includes(i+dx+5*dy))continue;
   const dot=document.createElementNS(svg.namespaceURI,'circle');
   const cx=x+r*(1+dx)/2,cy=y+r*(1+dy)/2;
   dot.setAttribute('cx',cx);dot.setAttribute('cy',cy);dot.setAttribute('r',3.6);
   dot.setAttribute('fill','#ffdb68');svg.append(dot);edges.push({dot,cx,cy})
  }
 }
 svg.style.cssText='touch-action:none;pointer-events:auto;user-select:none';
 let pen=null,done=false;
 function mark(e){
  if(done||e.pointerId!==pen||!svg.isConnected)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  for(const d of edges)if(!d.hit&&Math.hypot(p.x-d.cx,p.y-d.cy)<10){
   d.hit=true;d.dot.setAttribute('fill','#54ffbb');d.dot.setAttribute('r',5)
  }
  if(edges.every(d=>d.hit)){done=true;win()}
 }
 svg.onpointerdown=e=>{if(pen!==null)return;e.stopPropagation();pen=e.pointerId;svg.setPointerCapture(pen);mark(e)};
 svg.onpointermove=mark;
 svg.onlostpointercapture=svg.onpointercancel=svg.onpointerup=e=>{if(pen===e.pointerId)pen=null};
 svg.onclick=e=>e.stopPropagation()
}
const traceBase23=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 traceBase23(b,c,g);
 const q=g.current17;
 if(q?.type!=='draw23')return;
 const svg=b.querySelector('.cue16 svg.design21');
 if(svg)traceShape23(svg,q.fact20.slice(5),()=>{if(c.alive()&&g.current17===q)c.demo()[0]?.click()})
}
