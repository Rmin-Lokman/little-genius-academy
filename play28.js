// A basket is identified by its contents. A trip is identified by its endpoints.
// Helpers, illustrations, row order and the position of wrong answers are never part of that identity.
Object.assign(prompts16,prompts28);
Object.assign(bundle23,audio28);
const before28=pool20,cache28=new Map();
const market28=ids21('buahKenal sayurKenal makanCari makanAsing feed shop10 recipe14 pack10');
const travel28=ids21('rideKenal rideCari ridePadan rideTeka rideAsing trip14');
const fruits28=sources26('fruit','');
const veg28=fresh23.slice(39).filter((x,i)=>![7,8,13,17,20,32,37].includes(i));
const food28=fruits28.concat(veg28);
const kit28=sources26('kit','');
const lines28=sources26('road','');
const stalls28=[prompts28.fruitStall28,prompts28.vegStall28];
const surface28=[prompts28.land28,prompts28.air28,prompts28.water28];
const numbers28=a=>a.slice().sort((a,b)=>a-b);
const pairs28=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
const subset28=(a,b)=>a.flatMap(x=>b.map(y=>[x,y]));
const split28=(a,n,id)=>shuffled17(a,hash16(id)).slice(0,n);
const safeFood28=food28.map((v,i)=>i).filter(i=>!['timun','terung','labu','peria','jagung','serai','kunyit','halia','daun pudina','bendi','kacang pis','kacang panjang','avokado','kelapa'].includes(clean27(food28[i].label)));
const fruit28=range24(fruits28.length),vegetable28=range24(veg28.length).map(i=>i+fruit28.length);
const stock28=range24(food28.length);
function menus28(id){
 const two=(a,b)=>a.flatMap(x=>b.map(y=>x.concat(y)));

 // Reserve the required pair and the whole tray. A different rejected item
 // or pre-filled slot can never turn an old selection into a fresh one.
 if(id==='recipe14'||id==='feed'){
  const pool=id==='feed'?fruit28:vegetable28,used=new Set();
  return split28(pairs28(pool),528,id).map(([u,v],i)=>{
   const z=shuffled17(pool,i+431).find(k=>k!==u&&k!==v&&!used.has(numbers28([u,v,k]).join('.')));
   if(z==null)throw Error('No new tray');
   used.add(numbers28([u,v,z]).join('.'));return [u,v,z]
  })
 }
 const candidates=()=>{
  if(id==='buahKenal')return pairs28(fruit28);
  if(id==='sayurKenal')return pairs28(vegetable28);
  if(id==='shop10')return subset28(fruit28,vegetable28);

  if(id==='pack10'){
   const pack=[0,1,2,3,4,5,6,7,8,9,10,11,12,15,16,17,20,21,22,23,24,25,26,27,28,29,30,31];
   return pairs28(pack).flatMap(([a,b])=>pack.filter(k=>k>b).map(k=>[a,b,k]))
  }
  if(id==='makanCari')return two(pairs28(fruit28),vegetable28);
  if(id==='makanAsing')return two(pairs28(vegetable28.filter(i=>safeFood28.includes(i))),fruit28.filter(i=>safeFood28.includes(i)));
  throw Error('Unknown order')
 };
 return split28(candidates(),528,'market.'+id)
}
const mealBank28=new Map();
function order28(m){
 const id=m.id,isKit=id==='pack10',items=isKit?kit28:food28;
 const pick=id==='makanAsing',basket=id==='shop10',cook=id==='recipe14',feed=id==='feed';
 if(!mealBank28.has(id))mealBank28.set(id,menus28(id));
 const rows=mealBank28.get(id);
 return rows.map((raw,index)=>{
  const ingredients=numbers28(raw),fact=(isKit?'luggage:':'order:')+ingredients.map(i=>clean27(items[i].label)).sort().join('/');
  const list=feed||cook?shuffled17(raw.slice(0,2),hash16(fact)).concat(raw[2]):shuffled17(ingredients,hash16(fact)),except=feed||cook?raw[2]:-1;
  const wanted=list.filter(i=>i!==except);
  const spoken=i=>items[i].label;
  const voice=wanted.map(spoken);
  if(except>=0)voice.push(cook?prompts28.done28:prompts28.skip28,spoken(except));
  const names=items.map(x=>clean27(x.label));
  const alt=range24(items.length).filter(i=>(id!=='buahKenal'&&!feed||!items[i].veg)&&(id!=='sayurKenal'&&!cook||items[i].veg)&&!list.includes(i)&&!list.some(j=>names[i].includes(names[j])||names[j].includes(names[i])));
  const other=shuffled17(alt,index+89);
  let goals=[],ways=[];
  if(basket){
   const [x,y]=ingredients,sub=i=>other.find(j=>items[i].veg===items[j].veg);
   ways=[[x,y],[x,sub(y)],[sub(x),y]];goals=[0]
  }else if(pick){
   ways=[[0],[1]];goals=wanted.map(i=>Number(items[i].veg))
  }else{
   ways=wanted.concat(except<0?[]:[except],other.slice(0,2)).map(i=>[i]);
   goals=wanted.map((_,j)=>j)
  }
  const opts=ways.map(group=>[group.join('.'),pick?[stalls28[group[0]]]:group.map(spoken)]);
  const q=one21(id+'28',fact,'market-'+list.join('.'),voice,opts[goals[0]][0],opts.map(x=>x[0]),{
   audio21:v=>opts.find(x=>x[0]===v)[1],level22:list.filter(i=>i>11&&(i<37||i>47)).length,
   play28:{id,list,except,ways,goals,items,pick,basket,cook,feed}
  });
  return q
 })
}
// Fictional stations named for local landmarks. Five districts, ten fixed lines.
// Any two stations in different districts have a single direct service.
const lineTable28=[[-1,4,12,10,2],[4,-1,1,13,5],[12,1,-1,11,17],[10,13,11,-1,14],[2,5,17,14,-1]];
const link28=(a,b)=>lineTable28[a%5][b%5];
const ports28=places28.map((x,i)=>i);
const stopPairs28=pairs28(ports28).filter(([a,b])=>link28(a,b)>=0);
const title28=i=>places28[i][1];
const place28=i=>'<span class="stop28"><span>'+places28[i][0]+'</span><b>'+esc(tx9(title28(i)))+'</b></span>';
const linePic28=i=>'<span class="bus28">'+lines28[i].pic+'</span>';
const journey28=id=>['rideCari','trip14','ridePadan'].includes(id);
function transport28(m){
 const id=m.id,transfer=journey28(id),district=id==='rideAsing',hub=id==='ridePadan',ticket=id==='trip14';
 const rows=split28(stopPairs28,530,'routes.'+id);
 return rows.map(([x,y],i)=>{
  let [a,b]=i%2?[y,x]:[x,y],k='trip:'+x+'/'+y;
  // Direct each pair along the short side of the five-district ring.
  // This midpoint makes both the first and last legs injective, even undirected.
  if(transfer&&(b-a+40)%5>2)[a,b]=[b,a];
  const pool=shuffled17(ports28,hash16(k+id)),c=transfer?(Math.floor(a/5)+Math.floor(b/5))%8*5+3*(a+b)%5:-1;
  const origin=transfer?c:a,correct=link28(origin,b);
  const others=pool.filter(j=>j!==a&&j!==b&&link28(origin,j)>=0&&link28(origin,j)!==correct&&(!transfer||link28(origin,j)!==link28(a,c)));
  const choices=[b];
  for(const v of others){
   if(choices.every(j=>link28(origin,j)!==link28(origin,v)))choices.push(v);
   if(choices.length===3)break
  }
  let edges=choices.map(v=>[origin,link28(origin,v),v]);
  const intro=transfer?[a,link28(a,c),c]:null;
  let goals=[0],ways=edges.map(e=>e[1]),kind='vehicle';
  if(hub){
    const h=pool.find(j=>j!==c&&link28(a,j)>=0&&link28(j,b)>=0&&j%5!==c%5);
    const z=pool.find(j=>j!==c&&h%5!==j%5&&c%5!==j%5&&link28(a,j)>=0&&link28(j,b)>=0);
    edges=[[a,link28(a,c),c],[c,correct,b],[a,link28(a,h),h],[z,link28(z,b),b]];
    ways=[c,h,z];kind='stop'
  }else if(district){
    kind='medium';ways=[0,1,2];goals=[lines28[correct].bin]
  }else if(ticket){
    kind='ticket';ways=[intro[1],correct,edges[1][1]];goals=[0,1];edges=[intro,edges[0]]
  }else if(transfer)edges=[intro,...edges.slice(0,2)];
  if(!hub&&!transfer&&age()<5)edges=edges.slice(0,2);
  if(!district&&!ticket&&!hub)ways=edges.slice(transfer?1:0).map(r=>r[1]);
  const shuffle=es=>shuffled17(es,hash16(k));
  if(hub)edges=shuffle([edges[0],edges[2]]).concat(shuffle([edges[1],edges[3]]));
  else if(!ticket)edges=transfer?[intro,...shuffle(edges.slice(1))]:shuffle(edges);
  const speech=kind==='stop'?title28:kind==='medium'?j=>surface28[j]:j=>lines28[j].label;
  const voice=[prompts28.from28,title28(a),prompts28.to28,title28(b)];
  const keys=ways.map(String);
  const q=one21(id+'28',k,'route-'+a+'-'+b,voice,keys[goals[0]],keys,{
   level22:Math.floor(Math.max(a,b)/10),audio21:v=>[speech(+v)],play28:{id,a,b,c,edges,ways,goals,kind}
  });
  return q
 })
}
pool20=function(m){
 if(!market28.has(m.id)&&!travel28.has(m.id))return before28(m);
 const key=state.lang+'/'+age()+'/'+m.id;
 if(!cache28.has(key)){
  if(cache28.size>=5)cache28.delete(cache28.keys().next().value);
  const core=core21(m).filter(q=>['match','pack','travel','word','shop','cook17','feed17'].includes(q.type));
  const rows=market28.has(m.id)?order28(m):transport28(m);
  cache28.set(key,core.concat(rows))
 }
 return cache28.get(key)
};
families27.push([...travel28],[...market28]);
const priorDraw28=ENG9.quest16;
const face28=(x,word)=>'<span class="item28">'+x.pic+(word?'<b>'+esc(tx9(x.label))+'</b>':'')+'</span>';
function optionView28(v,j){
 const w=v.ways[j];
 if(v.kind==='medium'||v.pick){
  let icon=v.pick?['🍉','🥬'][w[0]]:['🛣️','☁️','🌊'][w];
  let label=v.pick?stalls28[w[0]]:surface28[w];
  return '<span class="sign28"><span>'+icon+'</span><b>'+tx9(label)+'</b></span>'
 }
 if(v.kind==='stop')return place28(w);
 if(v.kind==='ticket')return '<span class="ticket28">'+linePic28(w)+'<b>'+tx9(prompts28.ticket28)+'</b></span>';
 if(v.kind)return face28(lines28[w],v.id==='rideTeka'?age()===5:age()>=6);
 return '<span class="tray28">'+w.map(i=>face28(v.items[i],!v.basket&&age()>=6)).join('')+'</span>'
}
function map28(v){
 const departure='<span class="journey28">'+place28(v.a)+'<i>➜</i>'+place28(v.b)+'</span>';
 const lanes=v.edges.map(([a,b,c],i)=>'<button type="button" class="lane28" data-lane="'+i+'">'+place28(a)+'<i>›</i>'+(v.id==='rideTeka'&&age()>=6?'<b class="read28">'+esc(tx9(lines28[b].label))+'</b>':linePic28(b))+'<i>›</i>'+place28(c)+'</button>').join('');
 return '<div class="routes28">'+departure+lanes+'</div>'
}
function request28(v){
 const icon=({feed:'🍽️',recipe14:'🍲',pack10:'🎒',makanAsing:'🏪'})[v.id]||'🧺';
 return '<div class="request28"><span class="bag28">'+icon+'</span>'+v.list.map((i,k)=>'<button class="want28 '+(i===v.except?v.feed?'avoid28':'filled28':'')+'" data-want="'+k+'">'+face28(v.items[i],age()>=6)+'</button>').join('')+'</div>'
}
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];
 if(!q?.play28)return priorDraw28(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 const v=q.play28,s=g.step28?.q===q?g.step28:(g.step28={q,at:0});
 let locked=false;
 g.current17=q;b.dataset.kind=q.type;
 b.innerHTML='<div class="stage16 task28"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="taskCard28" data-t="goal">'+(v.kind?map28(v):request28(v))+'</div><div class="choices16"></div></div>';
 const root=b.querySelector('.task28'),box=root.querySelector('.choices16'),wants=[...root.querySelectorAll('.want28')],lanes=[...root.querySelectorAll('.lane28')];
 const alive=()=>!locked&&g.current17===q&&c.alive();
 const hear=(el,voice)=>{prepareAudio17(el,voice);el.onclick=()=>{if(alive()&&voiceOn9())say9(voice)}};
 wants.forEach((el,i)=>hear(el,[v.items[v.list[i]].label]));
 lanes.forEach((el,i)=>{let [a,r,d]=v.edges[i];hear(el,[title28(a),lines28[r].label,title28(d)])});
 function paint(){
  const goal=v.goals[s.at],used=v.goals.slice(0,s.at);
  wants.forEach((el,i)=>{
   el.classList.toggle('active28',i===s.at&&!v.basket);
   if(i<s.at)el.classList.add('filled28')
  });
  if(v.kind==='ticket')lanes.forEach((el,i)=>{el.classList.toggle('active28',i===s.at);el.classList.toggle('filled28',i<s.at)});
  const others=range24(v.ways.length).filter(i=>i!==goal&&(v.pick||!used.includes(i)));
  const size=age()<5?2:3;
  const opts=mix9([goal,...mix9(others).slice(0,size-1)]);
  box.innerHTML=opts.map(j=>'<button class="answer16" data-v="'+j+'">'+optionView28(v,j)+'</button>').join('');
  box.querySelectorAll('[data-v]').forEach(el=>prepareAudio17(el,option17(q,q.opts[+el.dataset.v])));
  c.demo=()=>[box.querySelector('[data-v="'+goal+'"]'),root.querySelector('[data-t]')];
 }
 function check(el){
  if(!alive()||busy9||!el||!el.isConnected)return true;
  const expected=v.goals[s.at];
  if(+el.dataset.v!==expected){c.bad([],el);return true}
  s.at++;
  if(s.at===v.goals.length){
   locked=true;el.classList.add('hit16');
   if(wants.length)wants.forEach((el,i)=>{if(v.list[i]!==v.except)el.classList.add('filled28')});
   saveCard17(g,q);g.at16++;delete g.step28;c.good();return true
  }
  ding9(true);paint();wait9();
  if(voiceOn9())say9(v.kind?[prompts28.next28]:[v.items[v.list[s.at]].label]);
  return true
 }
 paint();dnd9(root,{tap:check,drop:check});
 c.ask(prompts16[q.type],[prompts16[q.type],...q.voice]);
};
