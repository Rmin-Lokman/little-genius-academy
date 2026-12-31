// Original illustrated weather observation questions. Semantic IDs are stable
// and independent of the language, the order of choices and the illustration.
Object.assign(bundle23,audioWeather40);
prompts16.weather40='Pilih jawapan yang betul.|Choose the correct answer.';
const weather40prior=pool20,weather40memo=new WeakMap();
const weather40art=i=>'<i class="space39art weather40art" aria-hidden="true" style="background-image:url(./cuaca40-'+Math.floor(i/25)+'.webp);background-position:'+(i%5*25)+'% '+Math.floor((i%25)/5)*25+'%"></i>';
const weather40labels=new Map([
 ['Bayang-bayang|Shadow',1],['Pelangi|Rainbow',4],['Kabus|Mist',20],['Kilat|Lightning',16],['Cahaya bulan|Moonlight',48],
 ['Tuala|Towel',9],['Titisan air|Water droplets',0],['But getah|Rubber boots',7],
 ['Stratus|Stratus',45],['Sirus|Cirrus',46],['Kumulus|Cumulus',43],['Kumulonimbus|Cumulonimbus',44]
]);
pool20=function(m){
 const base=weather40prior(m);
 if(m.id!=='weather10')return base;
 let store=weather40memo.get(base);if(!store){store=new Map();weather40memo.set(base,store)}
 const k=age()+'-'+state.lang;if(store.has(k))return store.get(k);
 const next=weather40rows.filter(r=>r[0]<=age()).map(([min,key,art,line,...opts])=>{
  const pict=opts.every(x=>weather40labels.has(x)),wide=opts.some(x=>tx9(x).length>26);
  const q=card24('weather40','weather40:'+key,'<span class="space39scene">'+weather40art(art)+'</span>',[line],opts.map(label=>['<span class="space39choice'+(wide?' wide39':'')+'">'+(pict?weather40art(weather40labels.get(label)):'')+'<b>'+esc(tx9(label))+'</b></span>',[label]]),Math.max(0,min-3));
  q.weather40={key,min,art};return q
 });
 const result=base.concat(next);store.set(k,result);return result
};
const weather40prompt=prompt30;
prompt30=function(m,q){return q.weather40?tx9(q.voice[0]):weather40prompt(m,q)};
// Children who cannot read can listen to each actual, shuffled option before
// choosing. This is a separate control; it never selects an answer or scores.
const oldWeather40=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 oldWeather40(b,c,g);
 const q=g.current17;if(!q?.weather40)return;
 const choices=b.querySelector('.choices16');if(!choices)return;
 const buttons=[...choices.querySelectorAll('.answer16')];
 const labels=buttons.map((el,i)=>option17(q,g.lastChoices17[i]));
 const speak=document.createElement('div');speak.className='listen40';
 speak.setAttribute('role','group');speak.setAttribute('aria-label',T('Dengar pilihan jawapan','Listen to the answer choices'));
 buttons.forEach((el,i)=>{
  el.insertAdjacentHTML('afterbegin','<span class="number40">'+(i+1)+'</span>');
  const btn=document.createElement('button');btn.type='button';btn.className='hear40';
  btn.setAttribute('aria-label',T('Dengar pilihan ','Listen to choice ')+(i+1));
  btn.innerHTML=vIcon9()+'<b>'+(i+1)+'</b>';
  btn.onclick=()=>{if(game!==g||!c.alive())return;wait9();say9(labels[i]);};
  speak.append(btn)
 });
 choices.before(speak)
};
