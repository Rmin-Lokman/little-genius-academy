// 3D illustrations are mapped to the actual subject, never used as a distinct fact.
// A5×5 atlas uses row-major positions. Each cell was checked against the named subject.
const atlas32=[
 ['warna-merah-biru32',[1,2,3,4,6,8,9,10,11,12,13,14,15,18,19,21,22,33,34,36,46,47,48,49,50]],
 ['warna-kuning-hijau32',[84,85,86,87,88,89,90,91,92,93,94,96,97,98,99,100,102,103,133,134,135,136,137,138,139]],
 ['warna-jingga-ungu32',[191,192,193,194,195,196,197,198,200,201,204,205,206,208,209,210,211,212,213,214,223,224,225,226,228]],
 ['warna-pelbagai32',[238,239,242,243,247,248,250,251,255,257,258,259,260,261,263,264,265,302,306,315,354,355,356,357,358]],
 ['warna-kelabu-hijau32',[443,444,445,447,448,450,453,454,455,456,458,459,460,461,462,463,464,467,140,141,142,143,144,145,146]],
 ['warna-putih-coklat32',[359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,266,267,268,269,270]]
];
const subjects32 = new Map(atlas32.flatMap(([file,ids])=>ids.flatMap((id,i)=>id==null?[]:[[id,[file,i]]])));
function illustration32(id){
 const a=subjects32.get(id);
 if(!a)return '';
 const [file,i]=a;
 return '<i aria-hidden="true" class="art32'+(id===19?' stop32':'')+'" style="background-image:url(./'+file+'.webp);background-position:'+i%5*25+'% '+Math.floor(i/5)*25+'%"></i>'
}
// Keep previous semantic keys and answers. New art does not inflate bank counts.
const priorColour32=colours27;
colours27=function(m){
 const cards=priorColour32(m);
 for(const q of cards){
  if(!q.real27)continue;
  const [ink,id]=q.real27,art=illustration32(id);
  if(!art)continue;
  // Toddlers compare a swatch with the pictured object. Older players identify the real colour.
  const sample=age()<=5;
  const chip=sample?'<i class="swatch27 swatch32" style="--ink:'+COLOURS9[ink].c+'"></i>':'';
  q.cue='<span class="scene27 scene32">'+art+chip+'</span><span class="say23">'+esc(tx9(q.voice[0]))+'</span>';
  q.type=sample?'sample27':'hue27';
  q.art32=id;q.level22=0
 }
 return cards
};
// Ask about the actual pictured subject and the particular game action. Speak the
// existing offline recordings (subject + matching instruction), not a new network voice.
const previousPrompt32=prompt30;
const acts32={
 warnaKenal:['Apakah warna','What colour matches'],
 warnaCari:['Cari warna','Find the colour of'],
 warnaPadan:['Padankan warna','Match the colour of'],
 tanglung:['Pilih tanglung sewarna dengan','Choose a lantern matching'],
 selipar:['Cari selipar sewarna dengan','Find slippers matching'],
 balang:['Pilih balang sewarna dengan','Choose a drink jar matching'],
 wau:['Pilih wau sewarna dengan','Choose a kite matching'],
 crayon12:['Pilih krayon sewarna dengan','Choose a crayon matching'],
 sock14:['Pilih stoking sewarna dengan','Choose a sock matching'],
 pop14:['Pilih belon sewarna dengan','Choose a balloon matching'],
 swap14:['Pilih cat sewarna dengan','Choose paint matching']
};
function lower32(s){return s.charAt(0).toLowerCase()+s.slice(1)}
prompt30=function(m,q){
 const bm=state.lang==='ms';
 if(q.real27&&q.voice[0]){
  const terms=acts32[m.id]||acts32.warnaKenal;
  const text=tx9(q.voice[0]);
  const lead=terms[bm?0:1];
  return lead+' '+lower32(text)+(m.id==='warnaKenal'?'?':'.')
 }
 if(q.type==='train24'||q.type==='repeat24'){
  const numbers=[...q.cue.matchAll(/<b>([0-9?]+)<\/b>/g)].map(v=>v[1]);
  if(numbers.includes('?'))return (bm?'Nombor apakah yang hilang?':'Which number is missing?')+'\n'+numbers.slice(numbers.length/2).join('  ·  ')
 }
 return previousPrompt32(m,q)
};
// On non-illustrated cards the situation is already in the large activity title.
// Avoid a second copy if an illustration or sample is available.
const priorRender32=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 priorRender32(b,c,g);const q=g.current17;
 if(!q?.real27)return;
 const cue=b.querySelector('.cue16');
 if(!cue)return;
 cue.classList.add('colour32');
 if(cue.querySelector('.illustration27,.swatch27,.art32'))cue.querySelector('.say23')?.remove()
};
// Preserve per-game history. In related games, do not interleave repeated facts
// ahead of fresh ones, even when the subject-diversity pass changes the order.
const beforeBook32=book19;
const shared32=[
 ...families27,
 ['tambah','tambahBaris','lazim+','calc'],
 ['tolak','lazim-','calc'],
 ['duitBayar','cashier12','balance'],
 ['numKenal','numCari','numTulis','numPair12','numKira','box14'],
 ['number15','numTren'],
 ['rideKenal','rideCari','ridePadan','rideAsing','rideTeka','trip14'],
 ['pack10','shop10','buahKenal','sayurKenal','makanCari','makanAsing','recipe14','feed']
];
book19=function(m){
 const d=beforeBook32(m);
 const related=new Set(shared32.filter(g=>g.includes(m.id)).flat().filter(id=>id!==m.id));
 if(!related.size)return d;
 const used=new Set([...related].flatMap(id=>reads20(id)));
 const fresh=[],remaining=[];
 for(const q of d.bank16)(used.has(identity17(m,q))?remaining:fresh).push(q);
 // Show illustrated cards before cards without illustrations if both are fresh.
 const prioritise=bank=>modes26[m.id]?.startsWith('colour')?
  [...bank.filter(q=>!q.real27||q.art32!==undefined),...bank.filter(q=>q.real27&&q.art32===undefined)]:bank;
 return {...d,bank16:[...prioritise(fresh),...prioritise(remaining)]}
};
