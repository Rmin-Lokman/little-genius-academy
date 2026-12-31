// Familiar 2D/3D geometry contexts. Each problem has its own art and stable
// fact key. The 2D choices have mathematically exact outlines, not AI shapes.
Object.assign(bundle23,audioShape41);
prompts16.shape41='Pilih jawapan yang betul.|Choose the correct answer.';
const shape41types=new Map([
 ['Bulatan|Circle','circle'],['Segi empat sama|Square','square'],['Segi tiga|Triangle','triangle'],['Segi empat tepat|Rectangle','rectangle'],
 ['Bujur|Oval','oval'],['Bintang|Star','star'],['Hati|Heart','heart'],['Rombus|Rhombus','rhombus'],['Separuh bulatan|Semicircle','semi'],
 ['Heksagon|Hexagon','hexagon'],['Pentagon|Pentagon','pentagon'],['Oktagon|Octagon','octagon'],['Segi empat tepat panjang|Long rectangle','rectangle'],
 ['Segi empat selari|Parallelogram','parallel'],['Trapezium|Trapezium','trapezium'],
 ['Sfera|Sphere',50],['Kubus|Cube',51],['Kuboid|Cuboid',52],['Silinder|Cylinder',53],['Kon|Cone',54],['Piramid|Pyramid',55]
]);
const shape41digits=new Map([['Satu|One','1'],['Dua|Two','2'],['Tiga|Three','3'],['Empat|Four','4'],['Lima|Five','5'],['Enam|Six','6'],['Lapan|Eight','8'],['Tiada bucu|No corners','0'],['Tiga bucu|Three corners','3'],['Empat bucu|Four corners','4']]);
const shape41art=i=>'<i class="space39art shape41art" aria-hidden="true" style="background-image:url(./bentuk41-'+Math.floor(i/25)+'.webp);background-position:'+(i%5*25)+'% '+Math.floor((i%25)/5)*25+'%"></i>';
function shape41icon(label){
 const type=shape41types.get(label);
 if(typeof type==='number')return shape41art(type);
 if(type)return '<i class="shape41glyph glyph41-'+type+'" aria-hidden="true"><span></span></i>';
 const n=shape41digits.get(label);if(n!==undefined)return '<i class="shape41digit" aria-hidden="true">'+n+'</i>';
 return ''
}
const shape41games=new Set(['bentukKenal','bentukCari','blocks14']),shape41prior=pool20,shape41memo=new WeakMap();
pool20=function(m){
 const base=shape41prior(m);if(!shape41games.has(m.id))return base;
 let memo=shape41memo.get(base);if(!memo){memo=new Map();shape41memo.set(base,memo);}
 const key=age()+'-'+state.lang+'-'+m.id;if(memo.has(key))return memo.get(key);
 const cards=shape41rows.filter(r=>r[0]===m.id&&r[1]<=age()).map(([id,min,tag,art,line,...opts])=>{
  const pict=opts.every(x=>shape41icon(x)),wide=opts.some(x=>tx9(x).length>26);
  const q=card24('shape41','shape41:'+tag,'<span class="space39scene">'+shape41art(art)+'</span>',[line],opts.map(label=>['<span class="space39choice shape41choice'+(wide?' wide39':'')+'">'+(pict?shape41icon(label):'')+'<b>'+esc(tx9(label))+'</b></span>',[label]]),Math.max(0,min-2));
  q.shape41={tag,min,art};return q
 });
 const merged=base.concat(cards);memo.set(key,merged);return merged
};
const shape41prompt=prompt30;
prompt30=function(m,q){return q.shape41?tx9(q.voice[0]):shape41prompt(m,q)};
// Read the currently displayed answer without selecting it. Tap or drag the
// answer itself through the existing touch-compatible question engine.
const shape41engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 shape41engine(b,c,g);
 const q=g.current17;if(!q?.shape41)return;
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
