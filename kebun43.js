// Distinct garden observations, sorted before repetitive measurement practice.
// Preserve every existing identity and history. Five unrelated weather/sky
// vocabulary records remain available in the optional enrichment bank.
Object.assign(bundle23,audioPlant43);
prompts16.plant43='Pilih jawapan terbaik tentang tumbuhan.|Choose the best answer about plants.';
const plant43prior=pool20,plant43memo=new WeakMap();
const plant43art=i=>'<i class="space39art plant43art" aria-hidden="true" style="background-image:url(./kebun43-'+Math.floor(i/25)+'.webp);background-position:'+(i%5*25)+'% '+Math.floor((i%25)/5)*25+'%"></i>';
const plant43labels=new Map([
 ['Akar|Roots',0],['Akar kecil|A tiny root',3],['Batang|Stem',1],['Daun|Leaves',20],['Daun hijau|Green leaves',25],['Bunga|Flowers',44],
 ['Kelopak bunga|Petals',44],['Bunga besar|A big flower',44],['Buah|Fruit',14],['Anak pokok berdaun|Leafy seedling',1],['Benih baru bercambah|Newly sprouted seed',3],
 ['Akar serabut|Fibrous roots',17],['Akar tunjang|A taproot',18],['Urat daun selari|Parallel veins',19],['Urat daun jejala|Netted veins',20],
 ['Batang berkayu|A woody stem',22],['Batang tanpa kayu|A non-woody stem',21],['Rizom|Rhizome',33],['Tuber batang|Stem tuber',34],['Akar simpanan|Storage root',35],
 ['Bebawang|Bulb',36],['Anak pokok|Sucker shoot',37],['Keratan batang|Stem cutting',38],['Spora|Spores',31],
 ['Sarung tangan berkebun|Gardening gloves',12],['Label tanaman|Plant labels',13],['Para buluh|A bamboo trellis',15],['Kulit pisang|Banana peel',8]
]);
pool20=function(m){
 const base=plant43prior(m);if(m.id!=='plant14')return base;
 let memo=plant43memo.get(base);if(!memo){memo=new Map();plant43memo.set(base,memo)}
 const key=age()+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=plant43rows.filter(r=>r[0]<=age()).map(([min,tag,art,line,...opts])=>{
  const pict=opts.every(x=>plant43labels.has(x));
  const q=card24('plant43','plant43:'+tag,'<span class="space39scene">'+plant43art(art)+'</span>',[line],
   opts.map(label=>['<span class="space39choice plant43choice'+(pict?' plant43pic':'')+'">'+(pict?plant43art(plant43labels.get(label)):'')+'<b>'+esc(tx9(label))+'</b></span>',[label]]),Math.max(0,min-4));
  q.plant43={min,tag,art};return q
 });
 const merged=base.concat(next);memo.set(key,merged);return merged
};
const plant43oldBasic=basic36,plant43offtopic=new Set(['name:awan','name:bulan','name:bintang','name:pelangi','name:ombak']);
basic36=function(m,q,a){if(m.id==='plant14'&&plant43offtopic.has(q.fact20))return false;return plant43oldBasic(m,q,a)};
const plant43book=book19;
book19=function(m){
 const d=plant43book(m);if(m.id!=='plant14')return d;
 const first=q=>q.plant43?0:plant43offtopic.has(q.fact20)?3:/^(measure:|cm:)/.test(q.fact20)?2:1;
 d.bank16.sort((a,b)=>first(a)-first(b));return d
};
const plant43prompt=prompt30;
prompt30=function(m,q){return q.plant43?tx9(q.voice[0]):plant43prompt(m,q)};
const plant43engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 plant43engine(b,c,g);
 const q=g.current17;if(!q?.plant43)return;
 const choices=b.querySelector('.choices16');if(!choices)return;
 const buttons=[...choices.querySelectorAll('.answer16')];
 const group=document.createElement('div');group.className='listen40 audio42 plant43audio';
 group.style.setProperty('--choices42',buttons.length);
 group.setAttribute('role','group');group.setAttribute('aria-label',T('Dengar pilihan jawapan','Listen to the answer choices'));
 buttons.forEach((el,i)=>{
  let words=option17(q,g.lastChoices17[i]);
  el.setAttribute('aria-label',tx9(words[0]));
  el.insertAdjacentHTML('afterbegin','<span class="number40">'+(i+1)+'</span>');
  const btn=document.createElement('button');btn.type='button';btn.className='hear40 hear42 hear43';
  btn.setAttribute('aria-label',T('Dengar pilihan ','Listen to choice ')+(i+1));
  btn.innerHTML=vIcon9()+'<b>'+(i+1)+'</b>';
  btn.onclick=async()=>{
   if(game!==g||!c.alive())return;
   if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}
   group.querySelectorAll('button').forEach(x=>x.classList.remove('speaking42'));
   btn.classList.add('speaking42');wait9();
   await say9(words);btn.classList.remove('speaking42')
  };
  group.append(btn)
 });
 choices.before(group)
};
