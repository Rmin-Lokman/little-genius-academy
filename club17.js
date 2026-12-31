const lines17={
 single:'Tanpa ulang|No repeats',
 free:'Main bebas|Free play',
 quest:'Misi tiga ratus enam puluh|Three hundred and sixty missions',
 change:'Pilih kawan kamu.|Choose your friend.',
 tap:'Pilih permainan. Tekan lama untuk dengar namanya.|Choose a game. Hold to hear its name.',
 done:'Syabas! Semua soalan sudah selesai.|Well done! You finished every question.',
 restart:'Main semula|Play again',
 more:'Pilih permainan lain.|Choose another game.',
 listen:'Tekan lama untuk dengar.|Hold to listen.',
 retry:'Bagus mencuba! Mari cuba lagi.|Good try! Have another go.',
 praise:'Tahniah! Bijaknya kamu!|Well done! Clever thinking!',
 title:'Pilih gambar kamu.|Pick your picture.',
 place:'Cari kumpulan yang betul.|Find the right group.',
 count:'Kira dan pilih nombor.|Count and choose the number.',
 air:'Udara|Air',land:'Darat|Land',sea:'Air|Water',
 fruit:'Buah|Fruit',veg:'Sayur|Vegetable',
 tick:'minit|minutes',hour:'pukul|time',
 learn:'Dengar soalan. Sentuh atau seret jawapan.|Listen. Tap or drag your answer.',
 head:'Kawan saya|My friends'
};
const nick17=['Aina','Amir','Mei','Ravi','Tomi','Biru','Madu','Oren','Sara','Jali','Mira','Dani','Comel','Koko','Ceri','Kiki'];
const itemIcons17=['🧥','🩱','👔','☂️','📖','🎁','👟','🧤','⛈️','🌧️','🧂','🧼','🪨','🌙','⛏️','✏️','🧹','🪴','📚','🛏️','🍄','🌵','🪵','🌰','👅','👋','🚰','🗑️','🧲','🔍'];
const itemWords17=['baju hujan|raincoat','pakaian renang|swimsuit','kemeja|shirt','payung|umbrella','buku|book','hadiah|gift','kasut|shoe','sarung tangan|gloves','ribut petir|thunderstorm','hujan|rain','garam|salt','sabun|soap','batu|rock','bulan|moon','penyodok|spade','pensel|pencil','penyapu|broom','anak pokok|seedling','buku|books','katil|bed','cendawan|mushroom','kaktus|cactus','kayu|log','biji benih|seed','lidah|tongue','tangan|hand','paip air|tap','tong sampah|rubbish bin','magnet|magnet','kanta pembesar|magnifying glass'];
function picture17(value){
 let i=itemIcons17.indexOf(value);if(i<0)return value;
 return '<i class="pic9 real17" style="background-position:'+(i%6*20)+'% '+Math.floor(i/6)*25+'%"></i>'
}

;
// Classroom and home missions. Only offer distractors that do not also fit the clue.
const beforeContent17=bank16;
Object.assign(prompts16,{
 task17:'Pilih jawapan.|Choose an answer.',
 locate17:'Di mana kenderaan ini bergerak?|Where does it travel?',
 group17:'Buah atau sayur di pasar?|Fruit or vegetable at the market?',
 half17:'Cari gambar yang lengkap.|Find the whole picture.',
 feed17:'Beri makanan yang diminta.|Find the food I ask for.',
 cook17:'Cari bahan di dapur.|Find it in the kitchen.',
 route17:'Ikut anak panah. Ke mana kita pergi?|Follow the arrow. Where do we go?',
 road17:'Pilih kenderaan yang sesuai.|Choose the right vehicle.',
 tools17:'Siapa yang menggunakan benda ini?|Who uses this at work?',
 coast17:'Terapung atau tenggelam?|Float or sink?',
 room17:'Cari barang untuk dibawa ke sekolah.|Find the item to take to school.',
 missing17:'Huruf apa selepas ini?|Which letter comes next?',
 first17:'Cari huruf pertama.|Find the first letter.',
 care17:'Cari haiwan ini.|Find this animal.'
});
function classroomCards17(m,a){
 const id=m.id,cat=m.cat,scene=scene16(m),D17=[],p=pic9;
 const make=(type,cue,right,opts,voice=[],s=scene)=>D17.push({type,cue,right,opts,voice,scene:s,label:'',key:JSON.stringify([type,cue,right,voice])});
 const img=n=>typeof n==='number'?p(n):n;
 const set=(rows,type='task17')=>{for(let [q,...os] of rows){let opts=os.map(img);make(type,tx9(q),opts[0],opts,[q])}};
 const sprite=(v,t='word',os=v)=>{for(let x of v)make(t,tx9(nm9(x)),p(x.p),os.map(z=>p(z.p)),[nm9(x)])};
 const names=n=>[...imgs15,...ANIMALS9,...RIDES9,...JOBS9,...FRUIT9,...VEG9].find(x=>x.p===n);
 const kit=[425,426,427,428,406,441,407,408,474,431,481,480,429,430,417,461,485,486];
 const veggies=VEG9.filter(x=>![168,313].includes(x.p));
 const soundParts=[
 ['Apa yang kita guna untuk melihat?|What do we use to see?',446,447,448],
 ['Apa yang kita guna untuk mendengar?|What do we use to hear?',447,448,449],
 ['Apa yang kita guna untuk menghidu?|What do we use to smell?',448,446,447],
 ['Sentuh kain dengan apa?|What do we touch cloth with?',449,447,446],
 ['Bagaimana kita mendengar bunyi gendang?|How do we hear a drum?',447,446,448],
 ['Bagaimana kita melihat pelangi?|How do we see a rainbow?',446,447,449],
 ['Hidu bau durian.|Smell the durian.',448,449,447],
 ['Rasa manisnya madu.|Taste the sweet honey.','👅',447,446],
 ['Rasa masin garam.|Taste the salty flavour.','👅',448,446],
 ['Dengar bunyi hujan.|Listen to the rain.',447,449,446],
 ['Baca buku bergambar.|Look at a picture book.',446,447,448],
 ['Hidu haruman bunga.|Smell the flowers.',448,449,446],
 ['Raba permukaan meja.|Feel the table with your fingers.',449,446,448],
 ['Tepuk tangan bersama kawan.|Clap with a friend.',449,447,448],
 ['Dengar kucing mengiau.|Hear the cat meow.',447,446,448]];
 if(id==='sense14'||id==='sense'){
  set(soundParts);sprite([445,446,447,448,449,475,478,479].map(names));return D17
 }
 if(id==='pack10'){
  const items=kit.filter(x=>![407,417,461,408].includes(x)).map(names);
  sprite(items,'pack');
  set([['Saya mahu melukis. Cari pensel.|I want to draw. Find a pencil.',426,441,408],
   ['Pilih alat untuk mengukur buku.|Find a tool to measure a book.',428,426,429],
   ['Bawa roti untuk waktu rehat.|Pack bread for recess.',441,429,424],
   ['Apa yang dipakai di kaki sebelum kasut?|What goes on before shoes?',481,406,426],
   ['Saya hendak membaca.|I want to read.',425,408,471]]);
  return D17
 }
 if(id==='share10'){
  const food=[...FRUIT9,...[440,441,442,497].map(names)];
  if(a<7){
   for(let x of food)for(let i=1;i<=3;i++){
    let tray=colour=>'<span class="pile16" style="display:flex;justify-content:center;border:2px solid '+colour+';border-radius:12px;margin:3px auto">'+p(x.p).repeat(i)+'</span>';
    make('share',tray('#028476')+tray('#b15316'),String(i),['1','2','3'],[num9(2*i),nm9(x),'bahagi|divided by',num9(2)])
   }
  }else for(let x of food)for(let i=1;i<=(a===7?4:6);i++)for(let j=2;j<=(a===7?3:5);j++){
   let cue='<span class="spell16">'+p(x.p)+(i*j)+' ÷ '+j+'</span>';
   make('share',cue,String(i),[i,i+1,i>1?i-1:i+2].map(String),[num9(i*j),nm9(x),'bahagi|divided by',num9(j)])
  }
  return D17
 }
 if(id==='world:doa'){
  set([['Baca Bismillah sebelum makan.|Say Bismillah before eating.',443,425,405],
   ['Baca doa sebelum tidur.|Say a prayer before sleeping.',413,457,420],
   ['Beri salam apabila bertemu kawan.|Greet a friend with a wave.','👋',443,410],
   ['Basuh tangan dengan sabun.|Wash your hands with soap.',473,444,404],
   ['Letak kasut di rak kasut.|Put your shoes on the rack.',408,480,406],
   ['Kemas buku selepas membaca.|Put your book away after reading.',425,441,473],
   ['Kongsi buah dengan kawan.|Share fruit with a friend.',18,425,456],
   ['Tutup paip selepas mencuci tangan.|Turn off the tap after washing.','🚰',444,434],
   ['Buang sampah ke dalam tong.|Put rubbish in the bin.','🗑️',407,433],
   ['Pilih air untuk diberikan kepada tetamu yang dahaga.|Offer water to a thirsty guest.',401,444,445],
   ['Kemas mainan selepas bermain.|Put away the toy after playing.',405,434,444],
   ['Berus gigi sebelum tidur.|Brush your teeth before bed.',485,486,429],
   ['Bantu ibu melipat baju.|Help fold a shirt.',480,433,403],
   ['Simpan sudu selepas makan.|Put the spoon away after eating.',429,426,444],
   ['Ketuk pintu sebelum masuk.|Knock on the door before entering.',410,411,430]]);
  return D17
 }
 if(id==='old:jawi'){
  for(let [g,ms,en] of D.jawi.items)make('letter',T(ms,en),g,D.jawi.items.map(x=>x[0]),[ms+'|'+en]);
  return D17
 }
 if(id==='rideAsing'){
  const options=[452,423,468].map(img);
  for(let x of RIDES9.filter(x=>![316,42].includes(x.p)))make('locate17',img(x.p),options[x.bin],options,[nm9(x)]);
  return D17
 }
 if(id==='rideTeka'||id==='trip14'){
  set([['Pergi ke sekolah dengan bas.|Take a bus to school.',63,31,24],
   ['Naik kereta api di stesen.|Take a train at the station.',27,25,28],
   ['Kenderaan mana ada pedal?|Which one has pedals?',24,27,31],
   ['Kenderaan mana ada layar?|Which one has a sail?',153,25,24],
   ['Kenderaan mana ada kipas besar di atas?|Which one has a large rotor on top?',31,28,25],
   ['Kenderaan mana membawa pesakit ke hospital?|Which one takes patients to hospital?',319,24,152],
   ['Pesawah membajak sawah dengan apa?|What does a farmer use to plough a field?',152,25,63],
   ['Terbang dari Kuala Lumpur ke Kota Kinabalu.|Fly from Kuala Lumpur to Kota Kinabalu.',41,29,63],
   ['Pilih bot laju ke pulau.|Take a speedboat to the island.',28,27,41],
   ['Muatkan kotak ke dalam lori.|Load the boxes onto a lorry.',150,24,154],
   ['Kita naik LRT di Kuala Lumpur.|Take the light rail train in Kuala Lumpur.',154,63,28],
   ['Dayung sampan di sungai.|Paddle a canoe on the river.',30,25,31],
   ['Pilih teksi di lapangan terbang.|Find a taxi at the airport.',26,31,152],
   ['Kenderaan mana boleh ke angkasa?|Which one can fly into space?',42,41,318],
   ['Cari motosikal di tempat letak motosikal.|Find a motorcycle in the parking area.',148,26,63]],'road17');
  return D17
 }
 if(id==='makanAsing'){
  const labels=[p(17),p(95)];
  for(let x of [...FRUIT9,...veggies].filter(x=>![17,95,161,162,165,310,23].includes(x.p)))make('group17',p(x.p),labels[FRUIT9.includes(x)?0:1],labels,[nm9(x)]);
  return D17
 }
 if(id==='recipe14'){
  sprite([429,430,431,432,433,434,440,441,442,443,444,403,404,495,498,499,...FRUIT9.map(x=>x.p),...veggies.map(x=>x.p)].map(names),'cook17');
  set([['Apa yang kita guna untuk menggoreng telur?|What do we use to fry an egg?',434,431,426],
   ['Apa yang kita guna untuk menyenduk sup?|What do we use to scoop soup?',429,430,428],
   ['Cari bahan untuk membuat telur dadar.|Find the main ingredient for an omelette.',440,464,424],
   ['Pilih buah untuk jus tembikai.|Find the fruit for watermelon juice.',47,95,172],
   ['Apa yang membuat makanan rasa masin?|What makes food salty?',444,404,403]]);
  return D17
 }
 if(id==='feed'){
  const foods=[...FRUIT9,...veggies,...[401,403,404,441,443].map(names)];
  sprite(foods,'feed17');return D17
 }
 if(id==='faunaCantum'||id==='jig'){
  const list=id==='jig'?[...imgs15.slice(0,45),...FRUIT9]:ANIMALS9;
  const os=list.map(x=>p(x.p));
  for(let x of list){let im=p(x.p);make('half17','<span style="display:inline-block;clip-path:inset(0 43% 0 0)">'+im+'</span>',im,os,[nm9(x)])}
  return D17
 }
 if(id==='shift14'||id==='kerjaSiapa'||id==='kerjaTeka'){
  const options=JOBS9.map(x=>p(x.p));
  for(let [i,x] of JOBS9.entries()){
   let exclude=[53,300,301].includes(x.p)?[53,300,301]:[57,307].includes(x.p)?[57,307]:[];
   let q=CLUES9[i];make('job',tx9(q),options[i],options.filter((_,j)=>j===i||!exclude.includes(JOBS9[j].p)),[q])
  }
  return D17
 }
 if(id==='planetKuiz'){
  const opts=PLANETS9.map(x=>p(x.p));
  for(let [q,n] of SPACEQ9)if(n!==5)make('task17',tx9(q),opts[n],opts,[q]);
  sprite(PLANETS9);return D17
 }
 if(id==='maze'){
  const routes=[405,406,407,415,417,425,428,438,451,454,460,461,462,463,471,472,487,18,17,21],list=routes.map(img);
  for(let i=0;i<list.length;i++)for(let j=0;j<list.length;j++)if(j!==i){
   let dir=(i+j)%2;
   let cue='<span class="pile16">'+list[i]+(dir?'➜':'⬅')+list[j]+'</span>';
   make('route17',cue,dir?list[j]:list[i],[list[i],list[j]],[nm9(names(routes[i])),nm9(names(routes[j]))])
  }
  return D17
 }
 if(id==='abcTren'||id==='abcJambatan'){
  let letters=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for(let i=0;i<25;i++)make('missing17',letters[i]+' → ?',letters[i+1],letters,['huruf '+letters[i]+'|letter '+letters[i]]);
  return D17
 }
 if(id==='abcKebun'&&a>=5){
  let letters=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for(let x of [...FRUIT9,...veggies]){let word=tx9(nm9(x));make('first17','<span class="spell16">'+p(x.p)+word+'</span>',word[0].toUpperCase(),letters,[nm9(x)],0)}
  return D17
 }
 if(id==='float'){
  let os=['<span>⬇️<br><small style="font-size:0.58em">'+T('Tenggelam','Sink')+'</small></span>','<span>⬆️<br><small style="font-size:0.58em">'+T('Terapung','Float')+'</small></span>'];
  const list=[465,471,435,402,416,493,455,405,28,29,30,315,153,490];
  for(let n of list)make('coast17',p(n),os[[465,471,435,493,490].includes(n)?0:1],os,[nm9(names(n))]);
  return D17
 }
 if(id==='faunaPadan'||id==='animal14'||id==='ridePadan'){
  let targets=id==='ridePadan'?RIDES9:ANIMALS9.filter(x=>x.p!==44);
  sprite(targets,id==='animal14'?'care17':'word');
 }
 if(id==='odd'||id==='pattern'){
   const targets=[405,436,437,438,439,460,461,462,463,464,470,472,459,455,456];
   const objects=targets.map(names),pictures=targets.map(img);
   for(let [i,x] of objects.entries())for(let [j,y] of objects.entries())if(i!==j){
    const slot=(i*7+j*5)%3,indices=id==='odd'?[0,1,2].map(k=>k===slot?j:i):[i,j,i];
    const cue='<span class="pile16">'+indices.map(n=>pictures[n]).join('')+(id==='pattern'?' ?':'')+'</span>';
    make(id,cue,pictures[j],id==='odd'?[pictures[i],pictures[j]]:pictures,indices.map(n=>nm9(objects[n])))
   }
   return D17
 }
 const cards=D17.length?D17:beforeContent17(m,a);
 if(id==='planetSaiz'){
  for(let q of cards)if(q.type==='large')q.voice=q.cue.split(' • ').map(n=>nm9(PLANETS9.find(x=>tx9(nm9(x))===n)))
 }
 if(cat==='badan'&&a>=6){
  return BODY9.map(x=>{let opts=BODY9.map(z=>body9(ring9(z))),right=body9(ring9(x));
   return {type:'word',cue:tx9(nm9(x)),right,opts,voice:[nm9(x)],scene,label:'',key:x.ms}
  })
 }
 if(cat==='fauna'||id==='listen15'||cat==='ride'||id==='makanCari'||id==='shop10'||id==='sayurKenal'){
  const groups=[[44,49,64,77,70,140,139,141,138,65,142,143,43],[0,3,75],[27,154],[25,26],[41,316],[30,315],[415,469],[49,44],[464,76],[411,454],[416,417],[441,307],[409,436],[95,313]];

  for(let group of groups){
   let gs=group.map(img);
   for(let q of cards){
    if(gs.includes(q.right))q.opts=q.opts.filter(x=>x===q.right||!gs.includes(x))
   }
  }
  return cards.filter(q=>!(q.type==='name'&&q.cue===p(44)))
 }
 return cards
};
const contentPics17=new Map([...imgs15,...ANIMALS9,...VEG9,...FRUIT9,...RIDES9,...JOBS9,...PLANETS9].map(x=>[pic9(x.p),x]));
bank16=function(m,a){
 let cards=classroomCards17(m,a);
 if(['num','suku','warna','bentuk','duit'].includes(m.cat)||['eja','post14','times','division','calc','balance','blocks','solid'].includes(m.id))return cards;
 for(let q of cards){
  const face=contentPics17.get(q.cue);
  if(!q.voice.length&&face){
   if(q.type==='name'){q.opts=q.opts.map(n=>pic9([...contentPics17.values()].find(x=>tx9(nm9(x))===n).p));q.right=q.cue;q.cue=tx9(nm9(face));q.type='word';q.key=JSON.stringify([q.type,face.p])}
   q.voice=[nm9(face)]
  }
  q.semanticKey=q.type+'|'+(q.voice.length?q.voice.join(';'):q.key)
 }
 return cards
};

;
// Offline card factories. Use shared vocabulary and short voice fragments, never speech URLs.
(()=>{
 const prior=bank16, phrases=
[
"darab|times",
"bahagi|divided by",
"tambah|plus",
"tolak|minus",
"sama dengan|equals",
"ringgit|ringgit",
"sen|sen",
"berapa|how many",
"Berapa lagi perlu disimpan?|How much more do we need to save?",
"Berapa penumpang yang tinggal?|How many passengers are left?",
"Berapa bilangan bongkah?|How many blocks are there?",
"Berapa hasil darabnya?|What is the product?",
"Dengar dan pilih masa yang betul.|Listen and choose the right time.",
"Padankan bentuk objek ini.|Match the shape of this object.",
"Cari pasangan mengikut warna.|Match by colour.",
"Kira gambar yang sepadan.|Count the matching pictures.",
"Cari nilai wang yang sama.|Find the same amount.",
"Dengar dan pilih suku kata pertama.|Listen and choose the first syllable.",
"Yang mana satu bunyi akhirnya?|Which is the last syllable?",
"Apakah nombor selepas ini?|Which number comes next?",
"Apakah nombor sebelumnya?|Which number comes before?",
"Cari nombor di tengah.|Find the middle number.",
"Sfera|Sphere",
"Silinder|Cylinder",
"Kon|Cone",
"Kubus|Cube"
]
 ;
 Object.assign(prompts16,{save17:phrases[8],bus17:phrases[9],tower17:phrases[10],product17:phrases[11],clock17:phrases[12],solid17:phrases[13],colour17:phrases[14],count17:phrases[15],rm17:phrases[16],syllableStart17:phrases[17],syllableEnd17:phrases[18],after17:phrases[19],before17:phrases[20],middle17:phrases[21]});
 const arithmetic=['tambah','tolak','tambahBaris','lazim+','lazim-','calc','times','balance','division','bus14'];
 const first=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
 const alt=(n,fmt=String,max=Infinity,min=0)=>[0,1,-1,2,-2,3,-3].map(d=>n+d).filter(v=>v>=min&&v<=max).map(fmt);
 const rm=n=>'RM'+n;
 const sayNum=n=>n<=100?[num9(n)]:[num9(100),num9(n-100)];
 const sayRM=n=>[num9(n),phrases[5]];
 const picNames=new Map([...imgs15,...FRUIT9].map(x=>[pic9(x.p),nm9(x)]));
 const picWords=new Map(imgs15.map(x=>[x.ms,x.p]));
 const cueWord=x=>'<span class="spell16">'+pic9(picWords.get(x.w)??x.p);
 const fmtCash=n=>n<100?n+' sen':rm(n/100);
 const cash=n=>n!==100?money9(n):svg9('<rect x="2" y="12" width="96" height="76" rx="9" fill="#2775b4"/><rect x="7" y="17" width="86" height="66" rx="5" fill="none" stroke="#cdefff" stroke-width="2"/><text x="50" y="61" text-anchor="middle" fill="white" font-size="32" font-weight="900">RM1</text>');
 const palette=(c,id)=>{
  if(id==='sock14')return svg9('<path d="M40 8h39v58q-2 11-17 16L33 94Q16 94 12 78q-4-13 11-19l17-7Z" fill="'+c+'" stroke="#24314a88" stroke-width="3"/><path d="M42 22h35M27 60q15 13 11 30" stroke="#24314a99" fill="none" stroke-width="4"/>');
  if(id==='pop14')return svg9('<path d="M50 64q-20 12 0 30" stroke="#233849" stroke-width="2" fill="none"/><ellipse cx="50" cy="36" rx="29" ry="33" fill="'+c+'" stroke="#13324966" stroke-width="3"/><path stroke="white" fill="none" stroke-linecap="round" stroke-width="7" d="M32 28q2-7 9-10"/>');
  return ({tanglung:lantern9,selipar:x=>slip9(x,0),balang:jar9,wau:wau9,crayon12:window.crayon12} [id]||blob9)(c)
 };
 const tower=(n,c)=>svg9(first(n,k=>{
   let x=8+29*((k-1)%3),y=70-30*Math.floor((k-1)/3);
   return '<g transform="translate('+x+' '+y+')"><path d="M0 5L7 0H26L19 5Z" fill="'+c+'"/><path d="M0 5H19V25H0Z" fill="'+c+'"/><path d="M19 5L26 0V20L19 25Z" fill="'+c+'"/><path d="M0 5L7 0H26L19 5Z" fill="#fff6"/><path d="M19 5L26 0V20L19 25Z" fill="#0003"/></g>'
 }).join(''));
 const solids=[
 '<circle cx="50" cy="48" r="40"/>',
 '<path d="M15 20H85V75Q50 98 15 75Z"/><ellipse cx="50" cy="20" rx="35" ry="12" fill="#fff6"/>',
 '<path d="M50 6L87 75Q50 98 13 75Z"/><path d="M50 6L87 75Q75 84 68 84Z" fill="#0002"/>',
 '<path d="M15 28L34 10H90V67L71 86H15Z"/><path d="M15 28L34 10H90L71 28Z" fill="#fff6"/><path d="M71 28L90 10V67L71 86Z" fill="#0003"/>'
 ];
 const solid=(i,c)=>svg9('<g fill="'+c+'" stroke="#21395966" stroke-width="2">'+solids[i]+'</g>');
 bank16=function(m,a){
  let {id,cat}=m,scene=scene16(m),b=[];
  const push=(type,cue,right,opts,voice=[],semanticKey='',optVoice=null)=>{
   let key=JSON.stringify([type,cue,right]);b.push({type,cue,right,opts,voice,label:'',scene,key,semanticKey:semanticKey||key,optVoice})
  };
  const num=(type,cue,n,voice=[],fmt=String,max=Infinity,min=0)=>push(type,cue,fmt(n),alt(n,fmt,max,min),voice);
  if(id==='jam'){
   const interval=a<7?60:a===7?30:a===8?15:5;
   for(let h=1;h<=12;h++)for(let t=0;t<60;t+=interval){
    let clock=clock9(h+t/60).replace('d="M50 50V20"','d="M50 50V20" transform="rotate('+t*6+' 50 50)"');
    let fmt=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
    let values=[h*60+t,((h+10)%12+1)*60+t,(h%12+1)*60+t];
    if(interval<60)values.push(h*60+(t+interval)%60);
    push('time',clock,fmt(h*60+t),values.map(fmt));
    if(t===0)push('clock17',fmt(h*60),clock,first(12,n=>clock9(n).replace('d="M50 50V20"','d="M50 50V20" transform="rotate(0 50 50)"')),[clockT9(h)])
   }
  }else if(cat==='duit'){
   if(id==='duitKenal'){
    let list=CASH9.map(x=>x[0]),labels=list.map(fmtCash),pics=list.map(cash);
    CASH9.forEach(([n,v],i)=>{
     push('rm17',labels[i],pics[i],pics,[v]);
     push('rm17',pics[i],labels[i],labels)
    })
   }else{
    let limit=a<=6?10:a===7?20:a===8?30:50;
    if(id==='save14'||id==='change12'){
     let totals=id==='save14'?first(limit,n=>n):[5,10,20,50,100].filter(n=>n<=limit||(a>=9&&n<=100));
     for(let total of totals)for(let spent=1;spent<total;spent++){
      let amount=total-spent;
      num(id==='save14'?'save17':'change',rm(total)+' − '+rm(spent),amount,[...sayRM(total),phrases[3],...sayRM(spent)],rm,total)
     }
    }else{
     for(let i=1;i<limit;i++)for(let j=i;i+j<=limit;j++){
      let cue=rm(i)+' + '+rm(j);
      if(id==='cashier12')cue='<span class="spell16">'+pic9(FRUIT9[(i+j)%FRUIT9.length].p)+cue+'</span>';
      num('price',cue,i+j,[...sayRM(i),phrases[2],...sayRM(j)],rm)
     }
    }
   }
  }else if(arithmetic.includes(id)){
   let mult=id==='times'||id==='division',sub=['tolak','lazim-','bus14'].includes(id),max=a<=5?7:a===6?10:a===7?20:a===8?35:50;
   if(mult)for(let i=1;i<=12;i++)for(let j=(id==='times'?i:2);j<=12;j++){
    if(id==='times')num('product17',i+' × '+j,i*j,[num9(i),phrases[0],num9(j)]);
    else num('share',i*j+' ÷ '+j,i,[...sayNum(i*j),phrases[1],num9(j)])
   }
   else for(let i=1;i<=max;i++)for(let j=1;j<=i;j++){
    if(id==='calc')sub=(i+j)%2===0;
    if(id==='balance'){if(i!==j)num('before',j+' + ? = '+i,i-j,[num9(j),phrases[2],phrases[7],phrases[4],num9(i)]);continue}
    if(!sub&&(i+j>max||i===j&&j>10))continue;
    let op=sub?'−':'+',cue=i+' '+op+' '+j;
    if(id.startsWith('lazim'))cue='<span style="display:inline-block;text-align:right;font-variant-numeric:tabular-nums;border-bottom:3px solid">'+i+'<br>'+op+' '+j+'</span>';
    if(id==='bus14')cue='<span class="spell16">'+pic9(456)+cue+'</span>';
    if(['tambah','tolak'].includes(id))cue='<span class="spell16">'+pic9(FRUIT9[(i+j)%FRUIT9.length].p)+cue+'</span>';
    num(id==='bus14'?'bus17':sub?'sub':'add',cue,sub?i-j:i+j,[num9(i),phrases[sub?3:2],num9(j)])
   }
  }else if(id==='blocks'){
   COLOURS9.slice(0,6).forEach(x=>first(9,n=>num('tower17',tower(n,x.c),n)));
  }else if(id==='solid'){
   let os=solids.map((x,i)=>solid(i,'#3397f7'));
   for(let i=0;i<4;i++)for(let y of COLOURS9.slice(0,6))push('solid17',solid(i,y.c),os[i],os,[phrases[22+i]])
  }else if(cat==='num'&&(id==='numTren'||id==='number15')){
   let max=a<6?10:a<7?20:a===7?40:100;
   for(let i=1;i<max;i++){
    if(i+2<=max)num('middle17',i+'  ?  '+(i+2),i+1,[num9(i),phrases[7],num9(i+2)]);
    num('after17',i+'  →  ?',i+1,[num9(i)]);
    num('before17','?  →  '+(i+1),i,[num9(i+1)])
   }
  }else if(cat==='num'){
   let max=a<4?3:a===4?5:a===5?10:a===6?20:a===7?40:100;
   let pics=(id==='box14'?[17,19,16,21,170,171,172,173,440,441,442,497]:[405,406,407,409,415,425,426,429,430,431,435,436,437,438,456,459,460,461,462,464,470,472,480,17,19,16,21,170,171,172,173]).map(n=>pic9(n));
   if(!['numKira','box14'].includes(id))for(let i=1;i<=max;i++)push('listen','♫',String(i),alt(i,String,max,1),[num9(i)]);
   if(a<=5||['numPair12','numKira','box14'].includes(id))for(let pic of pics)for(let n=1;n<=Math.min(6,max);n++){
    let pile='<span class="pile16">'+pic.repeat(n)+'</span>';
    if(id==='numPair12'){
     const dim='width:min(9.6vw,6.8vh,67px);height:min(9.6vw,6.8vh,67px);';
     const small=pic.replace('style="','style="'+dim);
     const sets=first(Math.min(6,max),j=>'<span style="display:grid;grid-template-columns:repeat(2,1fr);place-items:center">'+small.repeat(j)+'</span>');
     push('match','<span class="spell16">'+pic+n+'</span>',sets[n-1],sets,[num9(n),picNames.get(pic)])
    }
    else num('count',pile,n,[picNames.get(pic)],String,max,1)
   }
  }else if(cat==='suku'){
   let list=SUKU9.filter(x=>a>=6||x.w.length<=4),seen=new Set;
   for(let x of list)for(let k of ['a','b']){
    let first=k==='a',cue=cueWord(x)+(first?'__ · '+x.b:x.a+' · __')+'</span>',opts=[...new Set(list.map(y=>y[k]))];
    if(id==='sukuPadan'&&first){push('word',x.a+' · '+x.b,pic9(picWords.get(x.w)??x.p),list.map(y=>pic9(picWords.get(y.w)??y.p)),[x.w+'|'],x.w);continue}
    push(id==='sukuKenal'?(first?'syllableStart17':'syllableEnd17'):'syl',cue,x[k],opts,[x.w+'|'],x.w)
   }
  }else if(id==='eja'||id==='post14'){
   const alphabet=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
   for(let x of spellList15(state.lang,a<7?1:4)){
    let w=x.w.toUpperCase();if(!/^[A-Z]+$/.test(w)||w.length>(a<=4?4:a===5?5:8))continue;
    for(let i=0;i<(a<=4?1:w.length);i++)push('spell','<span class="spell16">'+pic9(x.p)+w.slice(0,i)+'_'+w.slice(i+1)+'</span>',w[i],alphabet,[state.lang==='ms'?x.w+'|':'|'+x.w],w)
   }
  }else if(cat==='warna'||cat==='bentuk'){
   let colours=COLOURS9.slice(0,a<=3?4:a<5?6:11),shapes=SHAPES9.slice(0,a<=3?4:a<5?7:12),colour=cat==='warna',shape=(s,y)=>shape9(s.s,y,'#183b5b88');
   let opts=colour?colours.map(y=>palette(y.c,id)):shapes.map(x=>shape(x,id==='bayang'?'#243850':'#187ac8'));
   shapes.forEach((x,i)=>colours.forEach((y,j)=>{
    let right=opts[colour?j:i],cue=shape(x,y.c);
    push(colour?(id==='warnaKenal'?'shade':'colour17'):'sort',cue,right,opts,[nm9(colour?y:x)])
   }))
  }else return prior(m,a);
  if(b.length<12)throw Error('Short bank '+id+' '+a+' '+b.length);
  return b
 }
})();

;
// Free-play access, voice and question rotation.
(()=>{
 // No full-array allocations for very large decks (3x3 towers have 262143 layouts).
 // A coprime stride gives a complete traversal in constant space.
 const smallDeck=next7;
 next7=function(id,n){
  if(n<300)return smallDeck(id,n);
  let pair=historyList15('deck17.'+id+'.'+n),last=pair[1][0];
  let stride=Math.floor(n*0.61803398875);
  function gcd(x,y){while(y)[x,y]=[y,x%y];return x}
  while(gcd(stride,n)!==1)stride++;
  let value=Number.isInteger(last)&&last>=0&&last<n?(last+stride)%n:Math.floor(Math.random()*n);
  remember15(pair,value,1);return value
 };
 // Preserve the local voice bank on flaky networks, including during the transition to offline.
 const normalSet=set9;
 set9=function(id){
  if(id==='faunaBunyi')return ['x',ANIMALS9.filter(x=>BUNYI9[x.ms]&&(lv9()>=2||MUDAH9.includes(x.ms)))];
  return normalSet(id)
 };
 // End short packs gracefully instead of starting another cycle within the same round.
 const previousMount=mount9;
 mount9=function(){
  let g=game;
  if(g&&g.i===0&&g.mode==='k9'&&g.eng!=='quest16'){
   let cap=({planetSusun:1,plant14:1,jam:12,pop14:4,trip14:4,shift14:6,animal14:4,sense14:5,land14:8,save14:9,duitKenal:CASH9.length,badanSentuh:lv9()<2?8:BODY9.length,tanglung:[4,6,8,11,11][lv9()],abcKebun:lv9()?26:10,weather10:age()<=3?4:2,pack10:age()>=6?1:3})[g.id];
   if(g.eng==='pick'||g.eng==='word')cap=set9(g.id)[1].length;
   if(cap&&g.n>cap){
    g.n=cap;
    document.querySelectorAll('.dots9 i').forEach((e,i)=>{if(i>=cap)e.remove()})
   }
  }
  return previousMount()
 };
 // More than one planet has rings. Ask specifically about the large, clearly visible rings.
 SPACEQ9.find(x=>x[1]===5)[0]=planetHints14[5];
 const oldQuestions=question7;
 question7=function(a){
  let q=oldQuestions(a);
  if(a.mode==='feed'){q.food=take15('feedfruit17',[16,17,18,19,20,21]);q.prompt='Ambil buah mengikut jumlah yang ditunjukkan.|Give the monkey the number of fruits shown.'}
  return q
 };
 const oldRound=round7;
 round7=function(){
  let cap={sense:4,solid:4,feed:age()<4?3:5}[game?.a?.mode];
  if(cap)game.total=Math.min(cap,game.total);
  return oldRound()
 };
 function rm17(n){
  let words=[];
  if(n>=100)words.push(num9(Math.floor(n/100)),'ringgit|ringgit');
  if(n%100)words.push(num9(n%100),'sen|sen');
  return words
 }
 function lines(g){
  const {q,a}=g;
  if(g.mode==='trail')return [OLDSAY9.maze];
  if(g.mode==='memory')return [OLDSAY9.memory];
  if(!a||!q)return [];
  let out=[a.mode==='orbit'?U9.planet:q.prompt];
  if(a.mode==='feed')out.push(num9(q.goal));
  if(a.mode==='float')out.push(OLDSAY9.float);
  if(a.mode==='times'||a.mode==='division'||a.mode==='calc'){
   const [x,op,y]=q.pic.split(' ');
   out.push(num9(+x),({'+':U9.plus,'−':U9.minus,'×':'darab|times','÷':'bahagi|divided by'})[op],num9(+y))
  }
  if(a.mode==='balance'){
   let [x,y]=q.pic.split(' − ').map(s=>Math.round(+s.slice(2)*100));
   out.push(...rm17(x),U9.minus,...rm17(y))
  }
  if(a.mode==='order')out.push(nm9(PLANETS9[q.pic-96]));
  if(['science','float'].includes(a.mode))for(let option of q.opts)if(typeof option==='string'&&option.includes('|'))out.push(option);
  return out
 }
 const oldVoice=oldVoice9;
 oldVoice9=function(){
  if(screen!=='activity'||game?.mode!=='studio'||!game.q||game.finished||game.answered)return oldVoice();
  let k=game.a.id+game.index+state.lang;if(k===oldSaid9)return;
  oldSaid9=k;say9(lines(game))
 };
 function speaker(){return '<button class="small" style="min-width:48px;min-height:48px;font-size:24px" aria-label="'+T('Dengar lagi','Listen again')+'" onclick="repeatFree17()">🔊</button>'}
 const oldStudio=studio7;
 studio7=function(){
  let s=oldStudio();
  if(!game.answered&&!game.finished)s=s.replace('<div class="task7">','<div class="task7">'+speaker());
  return s
 };
 const oldTrail=trail5;
 trail5=function(){
  let s=oldTrail();
  if(!game.answered&&!game.finished)s=s.replace('<div class="guide5">','<div class="guide5">'+speaker());
  return s
 };
 window.repeatFree17=()=>{if(game&&screen==='activity')say9(lines(game))};
 const move=step5;
 step5=function(i){
  let g=game;if(g?.mode!=='trail'||g.answered||g.finished||g.route.at(-1)===i)return;
  const from=g.route.at(-1),n=g.n;
  const wrong=g.rocks[i]||Math.abs(i%n-from%n)+Math.abs(Math.floor(i/n)-Math.floor(from/n))!==1;
  move(i);
  if(wrong||g.tip){let t=take15('retry',RETRY9);reward15(t);say9([t,wrong?'Ikut petak bersebelahan.|Move one square at a time.':'Kutip semua bintang dahulu.|Collect the remaining stars first.'])}
 };
 // Cards use the same named local art in both languages. No remote requests for a reveal.
 const animateMemory=flip;
 memoryPage=function(){
  const g=game;
  if(!g.pictures17){
   g.pictures17=true;
   const n=age()<5?3:age()<7?4:age()<9?6:8;
   let chosen=mixSet15('memory17',listenBank15,n);
   g.cards=mix9([...chosen,...chosen])
  }
  let columns=g.cards.length===6?3:4;
  return '<div class="section-head">'+speaker()+'<h2>'+T('Cari pasangan yang sama','Find the matching pairs')+'</h2><span class="pill">'+T('Cubaan','Moves')+' '+g.moves+'</span></div><div class="memory" style="grid-template-columns:repeat('+columns+',minmax(0,1fr));gap:8px">'+g.cards.map((x,i)=>{
   let match=g.matched.includes(i),open=g.open.includes(i),show=match||open;
   let label=show?tx9(nm9(x)):T('Kad ','Card ')+(i+1);
   return '<button class="mem '+(match?'done':open?'open':'')+'" style="padding:3px;display:flex;align-items:center;justify-content:center" onclick="flip('+i+')" aria-label="'+esc(label)+'" '+(show?'disabled':'')+'>'+(show?pic9(x.p):'?')+'</button>'
  }).join('')+'</div>'
 };
 flip=function(i){
  let g=game;if(g?.mode!=='memory'||g.busy||g.open.includes(i)||g.matched.includes(i)||g.finished)return;
  animateMemory(i);
  if(g.busy)encourage16();else if(g.open.length===1&&g.pictures17)say9(nm9(g.cards[i]))
 };
 const oldAdventure=ENG9.adventure14;
 ENG9.adventure14=function(b,c,g){
  let ask=c.ask;
  c.ask=function(t,v){
   let voice=[].concat(v||t);
   if(g.id==='save14'){
    let amount=b.querySelector('progress')?.max;
    if(amount)voice.push(...rm17(amount))
   }
   if(g.id==='bus14'){
    let m=b.querySelector('.stage14 b')?.textContent.match(/(\d+) − (\d+)/);
    if(m)voice.push(num9(+m[1]),U9.minus,num9(+m[2]))
   }
   if(g.id==='box14'&&b.querySelector('[data-t] strong')){
    const goals=Array.from(b.querySelectorAll('[data-t] strong'),el=>+el.textContent.split('/')[1]);
    if(goals.every(Number.isFinite)&&goals.length===2)voice.push(num9(goals[0]),U9.plus,num9(goals[1]))
   }
   return ask.call(c,t,voice)
  };
  return oldAdventure(b,c,g)
 }
})();

;
const rotation17={"12": "JKBGLHFCADEIKJHBDEGALFICJHAELDIGFBCKHJILCBEKAGDFBIAKJCGFDHLEDABJKHLFCEIGADBIKELJGFHCAKJGIEBDFLCHDJAEBFCIKLHGEAKCDFHGIBLJHFIAECJKLDGBCJEGDBKIFAHLGFBJAEICKLHDEBIAGDCLHKFJDIKGHALCFEJBGAIFCBHJEDLKAFBEKDHIJGLCBAGHDIFJECLKJBFDEKHAILCGDKHBIALGEJFCIHALGBDFKEJCLADJCIBFGHEKJDBILFGECHKAFLIJDBHECKAGDFJBLICHKGEABFHKCIEDJAGLBHIFLGADCKJEFKCAIDEGLBHJCIKGFDBELJHAFGLJBHICEDKAFLGHJEDCKIABJEHDFIKAGBLCFADIEKHJLGCBKFJEHAGDCBLIJEDAGKHCLIFBEJDLCGIHBAFKGELFDBHAIKCJFBKILHEJGACDFJEIKGADCHBLFGJDBCIHEKLAEIGJDBCLAHKFGDCELJBHKFAIEKFLHCGDJBIACEFKAGIJHBLDAKJIHEBCGLDFBAKHCIJFLEDGKCJDABFGELHIDKJAEGLICFHBIELDGJBACHKFLICJHADKBFEGBIALCFKJGDHEKBFHEGJICLDAKEFILCHBDGAJBHCKLAIDEJFGBLCJAHKDGIEFJBKLCFEAHDIGCFEAGKJHDLBICHLJKFABIEGDKBJLECFIAGDHECLFIKBAJGDHFBAECGHLIJKDAFEJKHCGDBILKHABGJLFECDIGLJFBDICHKAEFGACJLKHDBEIDFHGAELKIBJCEFDAIKHJLGBCIFKAHGECLBJDKAHIDEGCJLFBIHALEKGDCBFJLGKAIECBJDFHILGHJEFABKCDJHAGBLFIEDCKIAHFBDJKEGCLAIGBHCKEJLDFCKJEILBFGDHAEBKGHCFJDALIGAJFKHBEDLCIAKFGLIJBDCEHGIJDALFBHKCEAHBIJCFEKGDLHJIBCELFKDAGILBHKDJCAFGEKCBJEFAGIDHLBFCEIJGDLKHADIFJBGECLAKHGJILEHABKDFCLBGHAEJIDCFKLGJIEFHCDABKJIGHAEFKBLCDKBFEAGJLDIHCEGJALDIBKFCHAEJFIGCLDBHKACIJGFHEKDBLIGFDEABJCKLHAECJBGKFHDILCKEALBGDIHJFCHLDEBFIGJAKLBECAFHIJKDGBCLEAJHFGKDIJGCHBEIAKLDFIGHFDJLKEABCILHDKJAGEFBCJGDAHKIBEFCLJDHIFBEACLGKFABHIGLJEDKCGIHJLACFDBEKHCBLDJKFEIGALJKDEBHACIGFBECAKIGFLJDHGFLAEJIHBDKCLGJDCFIHKBEAGHCFLBAKEJDIBACHEIJFKDLGBCJLKFIDGAHELKGDJEBFAICHELDHJCAFGBKILFDBEHGCAIJKHDLCAEBGJIKFDHIJKBLFGECAIKJDHGLFECBALHDJKFEAGBCIHFKLGAIJECBDLIKAEBFGHCDJIABHCLKFDGJEDABCIJHFGKELBAJCIHDKELGFIHCBKDGLJAFEKILDJBFCHAGEIDAJGKLFHBCEDGKFLCHBIEJAKLFJCEBHDAGICKBAEJHGDLFIKHABJGIDFLCEAJIKDCGBELHFBKIEDGLAHCFJELKDAFCJIHBGKHIECLDJGAFBJDEIHKGFBCALJHECBAGKLIFDAHCKEJGBIFLDEKGIHFLDJABCILAKDGFEHJBCKEGDLFHJBAICDEBFLJIKGCAHELJDKBACGIHFABJFIGKCHLDEJKICGBLFDAHELFJGCAHIKEBDGJLBKACIFHED", "13": "IHALGKCMDFBJEIALBGCKJDFMHEJIAFMBLDKGHECJAGHDKBLFEMCIGHDJIKAFCELMBDKGIEJLBMHCFADBLGHFIMCAEKJICMHLGKEBDJAFLKCMGFIDBEJAHGCIFJHLBEAKMDGLKIHMECFBJDAEMHFKBLJDAIGCMFAHECKGDBIJLCHGFDALKIJMEBCKLMDEIAFBHGJIMDKBHLFACGEJHFLBKCMJEAIGDHEBKDILFAMGJCLDKMEAFHBGCIJLEHCMBFAJKGDICJBLIGHAMFDEKLHGKEBFMIDJACFHLIGJBDMCEAKHDEIJCFGLAKBMICEDBAGFMJLKHIDBEKMHGCFAJLIHEABGCDFKJMLCJFKGDALMHBEIAJMDKBICEHLGFCIEKAMDGHJFLBEKJHAGLMFDCBIAHEMFKBLJCDIGMEFCLDAIHKGBJIFHJEMLBADCGKFEDCMGKAIHJLBMKIDHEBCAGJFLCMGBKLFIHJAEDKBFCGMLIDHAEJMCKFELDABGIJHDGCLBMAKHEIJFEKDHBJLGCAIFMGKDCIHEMFBLJAGKCFJELMIHDBAKIMEHLAGBDJFCGKMAEBDCHLFIJBDCGILFJMAKHELJDMIKABHCFGEJLDBIMKFAEHGCDAIKBCHLJMGFELKCEADGMHIJFBGLIDFACKJEHBMGFCAJDLHMIKBEDAJLKHIFBGEMCIJFHAGMBEDKLCGIHLBAFEMKCDJHIECKDMAGBLFJMBGICELHFKAJDFIMHBECKGJDALICMJKHBLGDEFAMEBJGKDHCFLIAHGJKIMFCLBAEDLMIKADCHJBEFGKLBCHFMEAJGIDBHCEKLIAJFGMDHCAEMIBJLDGFKIMEGKBJLCAFHDMIALFKBCDGHJEMLDCHBKJEGFIAMEHDKFGBCAIJLFMCKJHBLAEDIGBCHLFEJIAGKDMFIKBGHMLAJCEDIBHGCFKLDAMEJGFIELMHKJCDABGMDEIAFJBKLCHAEIFDHMLKGJBCGLEIHJFDMKBCAHGLBDFEIKCAJMEBJFGADKCLMIHAEMJDBLHGIFCKHMGLABIECKFJDCEMLFHDJIABKGCDLKAJBFIMHGEJABIDEGMFHCLKEBGIACFKJLDMHKGIAMHDLCBFJEGKLFJCBDEIMHACJIEGHLKFBMADHEIKLFGAMBDJCKIMDCAJGLFEBHJDEIMFCLAGHBKFLGMIBHJCKAEDGJHCELIKMFBDACIEBMFHAGKDLJMICBFKAHELJDGCBJLIAEHDFGKMEBHFLDJKGMACIDHLKICJAEFGBMHKDEJLGCMFBAIKEGLDBCMFJHIAKEMCAJGDHBILFKGCLFBDIEAJHMCGHELBFIKJMDACJFMIGAHBEKLDBHGCMJKFILDEAJGBKMEDLIHCAFDGKHACILBFEMJGIALKFHEDJCBMIDLFHBGJAKCMELGBKHFJAEDCMIABCMJFDGIL", "14": "MNHAIBJCLKFGEDIHNKGCLAMJBDFENJHKMCDLBFEIAGCJEALHMFDIGBKNICJFENGDAHBLMKFDMEGCHKALBINJGCFEJNLMBDKHAIFJDGMAHIBCKELNACJHDIEBFGKNLMBCNAIKFGJDMLEHDCNBGFMKELHJAINMFAJLBIGDKCEHLNKDGHABEICFJMNAJDGEBMCHLKIFHDCMFNAGILEJKBMIJHKAGLCENDFBEJHCFMGAKLNBDIEALDGHJMCNKFBICLAMIBHDGNJFEKIAGCFBJENHLKMDCJBLKADGNIFEHMKNJLFDACBHIEGMBKNIMDFLJEHACGLBDKACINGFJEHMGLBICMFHAKENDJIMNGFEHCAKJDBLKHCJGFIEANDMBLFIDGEKMBNAHCLJEFIDLCGHMKAJBNDHMGJBNEICLKAFELIDJNBMAGCHFKJDNCBALEGKIMHFBKJNGFHCMLEADICJFGBNIHLEDMAKEBFCIJNAKHMGDLFIKNAJBLCEDHMGJLNAKMCHGBFIEDGLJBIKFHCAENMDKIAJLENBHGMFDCBJEKAMDCLNHIGFKMJCEGBFLNIDHAMBGLNJCAEFIKHDIBMFGAENDCHJLKGMECFNIHJKDLBAMCHNEGBDJFLKAIGJAHLDEFMNIKCBFDHLIKGBEMJCNAKGCMHJNFBIELDABFKCLGADJIMEHNLCEHFMJAKGDIBNFAEDLMINBJCKGHLIJBCMGHANEKDFIBLAGJMHDKNEFCLIMBHFADJKGENCIDMGFCBAEKHLJNBADKCLFHEGJNIMCADFEHGBLJKNMICBFNHAJILDEMKGENCDFGKIMBLAJHKFIEBGDJLMCNAHIKDEHJNBLCMGAFKNAIMCHBGLFEDJHGKACILNJEBDFMICGNFLMBAKEDJHNLBCKAJEDMGFHIKBGAEJNMCFILHDMEGAKDJHNFBCILDAFHEKGIJCNBMLGAIKMJCDENFLHBJGNEADFHCIMKLBAFMNHKBLGJIECDKHBICALEMJDFNGIDEMLHAFCJGBNKHILNFCBKEADMGJDCFIMLGJAEBHKNDJCLBFIEHNKGMAFLKEIABJMGCNDHBMKGLCDHIANJEFCADBHFLEMIGNKJDBNKEFMIHCLJGABEDLHAJNIMKFCGEJKFAHBCGINMLDNECBHIMJGFDKLAICMHBKEFGALDNJHGEMFJKAICBNLDKAGFNHCEDJBLIMEAFNDMKBCHLIGJKCHFAINJDMLEGBNIMFGBDJALCEHKDALGIENKCFHJMBKLAIGNJMBEHFDCBLMAKHFCGJNDIEKHBAGILDFCMJENKICFAJLBDMGHNEMBJIDCAHKGLNEFJANGCDLMFBIHEKCFMABINLDKEJHGIALCKJEMGBHFDNEKCABNLHJFMGIDACHMJNFIELBDKGEFMAHGCINBDKLJNCFHGBALKMDJEIGBFLKNAHCJEI", "15": "EMGJANBFIDOLCKHIBDGOELHNCKJFMACNDFJBKMALIOGEHBNLDEIGKOCFHJAMGIHBDEKCJLANFMOEKGINOHDLCFJABMILGAKCDNJEFHMOBIEDLAKBNCHOMFJGHDOCNKBFLIEMAGJBILAMHENDGOFJCKMLAOEFKBIJGHDCNGMKONJCEIFLADHBAMCELGDBOIJHFNKODFEBGLHCMJAIKNLHIFJBDMENGKCOABMLODCNGAHIJKFEJGLAEMBDHNICKFOJALDNBKMGHCIFEONLAEDFMKCOGJHBIELDFCJINAGHKOBMHIJLGDCOAFEMKBNOHCGFBDINAMJKLEINAOMKGHEFLBDCJILNEBFHJKCGADOMKBNLDFGCAHEJOMICFEBNGHLODJMIAKHOLMJFGEDAKBNCIGDFJKNLACMOBHIECJFDEALONMBKIGHOJKLFICEAMDNGBHAJECMBFLDNKHGIOCDMJIEKLOGFANHBLFKMEAGIHJDNCBOIDFELOGJHKNCAMBJKGNDAFOMBLIECHGAJBNCHDLEMIKOFIAHBGNFJMOKLCEDJHCKALMDIOENBGFLJKHDMCAGEOFINBOLKMFHINDAJGECBFLIHBAODEKGJNCMEKLFGBOHJCIAMNDJCIAKEGHLNFBDOMNCKLADJOBIGHEMFOILCHABGFEKDJMNGIBFEJKNAOCHLDMANOFDEGHIJMBCKLHDIMLAOJNBCFGEKDAHNCBGFJOMLIEKHLGIJCFNBDOKEAMNGFDOKBLEHIMCJAHNODBFCLKEMAJIGBMOCINKLJGDAHEFIGCJLBFAHKEDNMOGILJAEHDNMBFKCODEHOMJBGFNAKLCIHEJOFGMCIKNADBLMDKHEJBONLGACFIHJDKNBOMLICEFAGHJLBCIDNEGMKOFALKDINMAFHJCGBEOMINGJELHAKBCODFJIBMLGADHEOKCNFMDOIFCENLHABJGKCDBAGKIFMNLOEHJCMKIADBNFGJEOLHBMCFOLJIDENGKAHBCOEAMDHIFNGLJKMCNBEKFADIJHLGOKBJHDANGIMECFOLINCMAHDLJKBFGEONKLDOCAMGFBHEIJADCMGLFEHKONJBIHGANLECMIJKFDBOIHCFKDEABMNJOLGDINCAOGLKHMFEJBGONLIDCFAJBEHKMINEADBHFMGCLOKJBDLKFHOIGAJCMENGJKBOMDLICHAFNEKOGMDNBEFHJLICAGOFNHCILJKBDEMAKCEGJLMBDFAONIHBEMNLHOIAGFJCKDOFGMDNKHIALJBCEOLJBKHNFACMIDGEBKNOJGMLDFEHAICKDGFAEHBIMJLNOCBLHKAIEMFDOJGNCEHFIBLJNCGDKMOAIEDJGOMKHBCNLFABEOCMHKFJINDAGLEJBDINMHGOAKCLFHCABEFKIMGDLONJHMAODLBCJFIKGENDOFKENALIHGMCBJ", "16": "KIMBDFPLHEAJCOGNEFHPLANKIBGDOCMJPFAIOBEDGLHNJCMKEPDIOMBCAJNLGFHKOEMLBNDGFPJACIKHPMADHGKIEFCJNOLBHCGDOPEMKLJAIBFNMEHPAJCFGNILODBKIGLMBKEDHAOPNFCJKPHENLODAFMBJICGMKHNFJABDGLIECPOGNDFCEMBJKPOIALHGOKNPHELBIFCJDAMPGILKAFOMEHBNJCDAFBHOJLPMGINEDCKALHMCGNPIOBFJDEKCHGNOBMFKAJEDIPLAEKNJIPFGLDMHCBOFDELBAOCIJNHGPKMNFCDIPGALHOEMJKBPODLMNJAEHGICKBFPLMHCDBNGAKEJFIOGEPKCFDABLNJOHIMBEDAHLJFOMNCGIPKBNOHGDACLPFEIKMJEDGNIFMPALCKBHJOIPCEDNBMGHJFOKALPCNEFMLHODBIJAGKMLODPFBGKCJEINAHEKGOAPICFJBMNDLHOBAPJILFGHNKCEMDLBJFPGEMAKHCNOIDCFKPAIONDEJLBMHGIJNDAPOMKHEBCGLFPKEMCAOJDBLNIHGFKPLMCFOBIEJHNADGOMIPGCJBLFADNEKHLGBIHDFMCOKEPNAJKHLIDOBJCMFENPGADOCLAJNHIPFGKBEMDHNABICEJLKOMFPGJOIKNELDBMFHCAGPHFMEONDJCPKGIABLOCJNKPLDGAMIHBEFKNGMPOJFCHLAEIBDFCNGIEDLAMJKBOPHFGDCOLANKHJMIPEBHJGLOAFCBDPIKENMCHAFJDOMLEGKPINBFDAEIHJGNCMLPBOKHDGNALCFJKOEBPIMKCNEOJLIHBGDPMAFJKIGHLNPDFMOEBCAMKDLBGPOJEAFHCINABJLNOPGIMKEDHCFIEOLDMGCNKBJFHAPKJILOFDCHPENGMBAJIKCFGONMEPLDHABCMNFLJAIBDPKOGEHIMNKDCOHPAGBLFJEGOMIFNAPKLBHDEJCLIAKMCPHFDBNOGJEBLKDMNPAJCHOGFIEJMPNEKFODGIHCLABMGDFAHEKJBCOIPNLKECANPLMFBDHIJOGMCLPNGHEJOIDKBAFEDNCIBLFAKHOJPGMOLAHDGMKEBFCPJINKFGAHODEMBJLCINPKDAJHCEPBGOILFMNOAIECKDFPHLJGNBMILFABGOMDHPKCENJDOGBJCFLKAIPHMENDICOMHEKBNGFAPLJDFKBHNOECMLAGJIPLNKBJOIHDAGECPMFAOEDHFJCLIPMGNKBFIDMNCJPAOKBEGHLDPFKLACNJEMIBHOGAEPMBJDKLFCNGOHICFKLNEBJAIGODMPHBFJIALOMDKENGCPHKELONBMJIDAHGFPCNKJODEGHCABIPFLMIEGBPJCKAMDNHOFLGMPABKLCONEJDIHFMBLGOEHCNFKPJDAIHFKEJNDGPLOABIMCHJKPNABOICEGFDML", "17": "GKOJEPBLMAHCNIQDFKOMELNQFCHIADGJBPKLAMJGEPHNIFDBCOQLNBJAMGCHDKOPQFIEMHADLGICEFJOPQKNBCEIMOPQLJFKGANBHDEIFQCMHKPGADJOLNBFGIMHNDKEQPJCAOBLPFHCGJBKOQLNEAMIDPNQAMJHLCDIOEFBGKAQELHOMGJICDFBNKPJDOGBIMKPECLHNAQFOKCEMNDBHPILQJAFGDNCOQBKGEIPLHMFAJIBECLGHOQKFPNDAJMQPNEDIBKFCMHOLAGJMCKOBAPGFLQJDNHEIJMBCHNGFPELODKAQIMCHEBKFNPJIDOQGLAPNCFMEQOAKJDLBIHGOMDLCJNPEGKIHBAFQEKGBFJDOICALQMPNHJCAQEBNFOKMHGLDPIBMECAHONDKIPQJGLFQDOHAENGPJLFCMKIBAPQKOIFBNEDGHLJCMOFDQGBNCLAJPEMIHKOFEQDAJCNKIHPGLBMFQCEGODMHKAJLNPIBKAFPHJQOIEMNCBGDLEQBPFMAHJOLCKNGIDOLAHNQJECFBIGDPMKNJQFOACBDGKEPMILHAFDKLEJPBMQOHCNGIFKPHBEGQOANJLMDCIKBQHPGJANELIOMFCDEJAKILCBFGHPDOMQNPKLGBEIDMFJOQNCHAIKMPNQAGCEFOHLJDBIGQENFACMDLHPJBOKPGHDINLCBKAMOEFQJCGKEAHILNQDOPMFJBDGFHQIMOLCAJBKPENQKLOGFHDNPIJEBMACHEQJDBCILGPOFKNAMOEJHPDKFMNGABQICLEPHQKDBFNMALIJCGOBDNHPGQMCIEOFAJLKEBNQOFPJAGKIDCLHMJKINGBDHMOALFPQCEKGJLODANPFIEQHCBMPFNHLCEIKJGDQBAMOKIHNJLOEMDQGCFBAPONQBFIALDGJHPMECKQJFAINEPMKDOCLBHGNLDFKAJBHGQOPMECIKHLFNBPJAIEGMCOQDIGFKBOMEQDHJPLCANDFCOGKPMEINLQBHAJDEGPQOJNCAKLBMHIFCNEDJOQPFGMHBLIKAPHOECNMGQBADIKLFJHQAMDGKBNFCPEILJONQBGHJOIFPCMEADLKJIEOQBDCPHMFLNGAKJHMLDQAGFNCIBEOKPHNOBAJFCELGKIDMPQHJDCFMNKPQGBEIOLABHFQGKPIDLNACEJOMFIDJKEHOGAPCBLNMQFHDGKNAPQLOIECMJBFHPCKGBAOIJDLMNEQCHDBFOIQJPGKEMLANQCBFDEMOGKILJPHANKDMHFOEPBCJNAQIGLKPBAOMJCNGILQEDHFKCINFHBGEOPQJADLMKPCJGHNFEOLQBAMIDFLNQECHOPMIDABJKGENBHDGAIOJMQLPFCKDNAEMLOQPBFGICKJHQENKLIMHOJFACGDPBHLMGENIQFKDPAOCJBNMKEAHCPGQJDBLFIOMGACLFNODHKI", "18": "PIQMAJOKEDBHGLFCRNIJPRHCBGQEOLNKDAFMQHBKPCMIODNEJGLFARJNGAOPBQCHMDFLKRIEHNQJPMEBIDOFRCLKAGQCFDABKHJERPNMOIGLEFPQICRNLDJGBMAHKOFDLIAQBCPROEJKGHMNRQFPAHOJBICLKENDGMBLEDJKRHQONIGFMCAPDEBOLGQJCPFAMIKRHNGJIFQBNKHRPMODACELPFQGORJBLEIHNKAMCDFHJKLRIPCMDNEBOQGAPIHKEFGQMRBNJLODACLBPHAKMCNDQFJROGEINMPHEOGDCQARLIKFBJCRDBOIEMKGQJANHLFPEOJFABCMPLGDRIHKQNFDMGLEKAQHPROJCINBDJMPAENLOFIBKQCGRHNPDIROALEMHGJKQCBFRDPNJBHIKEAMFCOGLQFMBKGOLDRHINEPJCQALNMOQPBIRKCHJFGAEDQHPJCILKADNBFMOEGRPHFMNEOAKBQRDIGJLCQPDHMEBRGNLICFKJAOMPFQNGIABLDCHJORKEPDCJLRIHGOAMKNBQEFKRJQLEBDGCFIMOHAPNJFERQKNABIDLPMGHOCIFEJMNQBLGHOPADRKCQFAJNOHCIGLKEDRPMBANIPCERJGQKLOHFDBMJRHGEBAQDLMICPNOFKGJHQMPIDCLOARFNEBKMRJCBGLIPEQHADKNFOEBJARIPNHOMGFQLDKCGHNBLDFJKMQAOCEIRPCNABKHQDEIFGLOMJRPLHKMBOFGDQAJEINPRCGBMEKPOHALCNIFJQDREPBHLFGOAKQDJRNCMIPRFGBHDALKINCEJQMOLBNIJARKDQMHOEFPGCORHKDFQIBPALECNMJGAFKOJPDBQLEMNRIGCHNBEGPQIHALRFMKJDCOFELJABQINPKGCHDOMRGKEFQJIPAHMCORBLDNIKGHBMFDJCPOQNLEARJPDCGKNMFEIOBHAQLRNOELIFMJHPGDARCBKQPJNMCFQABIRKOHLGEDIJQPMOBDFHEGKCLARNIFMCAGJLHDPOBEQNKROBFCHPNMARGDJEKIQLAEOFKQJBRLNHIPDGMCLJAKEQBPIOFGMRCNHD", "19": "NHARCEFLSJOMQPDKIBGSNKOIPGHEFRAQJCBMLDHOCJQLPGSDEANMFIKRBPMNKOGRADJQBICSEHFLRONPIEGJKQCFDMBHLASDFPNKOBJGMHQSACILREAMOSCPFKEHNDLGIQRBJOGAFQRPICLBJHDMENSKLIDRECNFAJQPSOKHBGMRIEJNAKMPFODQGCSHLBRPQANHLCJOBDGFMKIESPGOBNLRKCHJFMSIADQEFBHNPKIOJSEDAMRCLGQPJFIDHEALSNGCKMBQROAKMGNDQLRIHCOBJSFEPIRJAQOMFELCDBHGKPSNDCLGOARPIBMQFESNJKHGBASMJDCQHORKINELPFNGJQIRKDALBPSMCHOEFJSHCAONKQFDPGMBRLIEKOQCBSRGIJDEFNAMLPHCKOLAGRHMBSNQFIJDEPSAOHQLBFNIJGMEDKPCRQMKALCIOBSPRJDENGFHOACQGESLIFNMHPBDKRJAOPNGSRHLBKMDIJEQCFPRGDCNKEMBJIHLSAFQOIKHRGQCSNAFMLPDOBEJFKRCMSOQPDNGIBLHEAJCRIFHKEDJLNMSGAQOBPLMGFQCJENPBKSRIHOADQKOJEPIMDNBAHFSGCRLPBGJCKDQMISOELNFARHSQDEOGAJBRINMLPFCKHLJOIRKCESFMPBAHQGNDIHLQMAPNRFCEGSKJBDOGLSMCJPHDBIRQKNFEAODMHIBSLENGFPROKQJACBEIMPGOSDLJHKQRNAFCLGRNISHCMFOAJPKDBQEOAFICQMEDSJKNLRPHBGKPAOEMSFRQGHJBDCNLIFPRLNEOADQIGKBSMJHCBOLEIJHFNDKGACSPRQMJDGLSARIPBKMHCFEQNOMBKEIPJONAQDHFLRGSCFHRQLMACSIGJPDKOEBNGMLFCJKBISRHDOEQNAPBSFAKRPOQNHJDCGEMLIDHAKNQFMOELPCRJBISGOMLBHNEDGKSIPJFCQRAIMOBHNJLQGAEPDCRSKFOMEJIBFQGLKHSDNARCPQKLMFPHNSRCEJBOIGDALSOGIPFDHRJKCMQBENARFIMCKOAELJGPBNDSHQKIAGBJCNQHDOLMFP", "20": "LBREIMFKHJGONADTPCSQLIFOECNBJGMDQPAKRTSHOLJQFANSEDHRCKTGMPBIOSRACLIFJKQBDHPEMGTNCQALEOKMRNBJIGDPTSFHAENRKCJFDHMTILBQSOGPITFLNKSERGDCHMPABOQJITMAHENKCLFPGRBQDSJOFGILCKDJOEPHRMQNSBATQIECGKSOBDMANRHJPFLTQIHKRCNBEJAMSTOGLPDFMBJOKRQPLIHCSDATFGNESBHJCMRTFONLIEKQDPGAOKJLBRNCPQTEGHIAMDSFBJRTNCIHOGEKMQPDFASLQJHNMBEGSDTOLPFRCIKANGDQPKTJCBHMAOESFIRLQMGKOCBDLFEHPTSJAIRNHCQGOSNTBFPIMLERAKDJOGIEBHNCKAFMLDRPJTSQFDMBCJEAOGQTLRPSHKINECQGLOKJHFDIPSMTRANBCSIOKQGEMJHFNDARPBTLIKQFOBMGHDJTLPNSCRAEQKFMDBIACOLTERHJSPGNMRFJOCQDAPNGHESLTIKBPNLHROAMCQJKTBFESDGIQMNECPBDISAGTHRFJOKLACDIFKESBLORMGJNQTHPALJBOCIQDFGHESRPNKTMFHJLCPIDOTSGQMBNKERAFSBCLDTRJGHPAIMKONEQDICSOTJKQGEBAPRNFHMLOTQGFHLANRDBMPCISEKJFBPCMTOKDQARLGJHENISDTFQEOASIPHCMNGLRBJKAGTCDESFQBOHJRLKMPINJLSTCBQHOGRDIPAENFKMDOCGBAFENPHQSKLJMRTIACOKDGLNHJSIBFRTMQEPJSADLMRENFPKCGTIOQBHMSEDPNICTFBHQKJALORGFSPHOMCLJERTNGDAQIBKPFSLQIRKAHEDONTJCMGBNLOIJGADRFQKEMBSTHCPKQAEBDTCSRHJOPLNFIMGOQKEAIJDSRPMNGFLBTHCOGPNICKFEBHLMTASQJDRBCLAGFMOIHSQJNDPETKRBOCDHEPIFMANGJRSTLKQHIMREAFJBKDNPTOLCSGQHKRSJCNMLAEBFOTQGIPDNAHFJLQCOMPGBITESKRDGJHETBRCSIPMFONQADLK", "21": "EBSRUOHMQIDPACGJKNTLFQMEBAIPFSNGJULDTRCKOHNBSPTLHCRUOJKIDAQEFGMBKARDLMGQICSUPFOEHJNTPMBFRIJKSELTDHGUANCOQRIDGEANCSQTHOJBKMUFPLORJTSABUQFEGMHNKLDCPIRKBQSOATEGJHUFICPDLNMQBILSUEAKPTNCGFJMHRDONECMIFPDLSUBKGJRQAHOTJGBFIKECMSNPAHORTDULQSPKJRTCIFMBQGAOUNHELDQJKTNFERDULAMBICSGPHOTBMFKRCLEDINSAJUPQOGHLUKTSNERFPMHGIQDJCAOBMPQCHJULGTEIANRSOBFDKHARLTUDOFJISMQNPKBECGLRPIBEFSAMCOGUTHNJQDKTFICGMUJPEODRSAQKHBLNTUAJIMGEHCSDLQBFOKPRNUDJIPKECTFLGABMHNOSQRBHPSKEUTRIJQCGNLFADOMCRBJQHAGKENOTMPLIFUDSKBGILHERCTFDNMPOJASUQECHNTRIMUDGSQOAKJPFBLDQTORPGUCFHKLAJBINSEMFADIKCPQHJNREOLMGSTBUOQFRGEKLPDMTNAHSBIUCJETFKONSIHAGDURLCMPQBJKUCIPGANMEHLSDFTBJQRODPELGNFJHTORKMCBAQUSIKTDGHLFJPSORBCQENMUIARJGCKBQNILFOPUETHDAMSPKQLIOMBSHDNAUFJRCTGEPOJABRLNUFCKDMHGTIESQGROBHELQDINCKPTMSUJFAMQTLKNAPDJRUFCHIGBSEOCHIPGNQJMDSERTAUFLKBOPAJMCTUEQHIKBRDNGOSLFUIEQGDRSBHTPCOKLJNMAFLDBQPIJFCUMGNSKREOHATNSJOPKLGCEMAHBQDUIRTFBHALDMSGOIJFRTQKNEUCPQFDLMHKEPAONJTUIGRBSCAHDMGKPLSENRUCFIJTOBQIKLNCHADRTUOPSMEGQJBFRSLOMINPUGTKQJFACEHBDMGAIONLFCKBSHQURJPETDSKMNHFACUQEBOPILTGJDRPSUOLMIQRAEJBFTHCKGDNSFUIOKLCBQPDTJAHMERNGJIUHDQGAN", "22": "SNITBGLJEFKMOARDUPVHCQESBMPNVHLRJFCIAOUTKGDQBUVLTRMSHPOAJKQCNGDFEINAUSPGVRJLCIOMDEBQTKHFGUCJEPADIVOBNMFTQKHSLRPFGELBTCRJOKNSMHAUQDVIANBSQUTOVDLKEFPJICGHMRQTJDUPHNBCLESVMGROKIFATJOMFRHASBLVQPKUGCNEDIPUHAEBRINQGCVDKOMSJFTLKNSRHGQJMOVTPBFLUACEIDHQFLVBJNGURKTCMDPOSEIACNJMPFHLSDOTVRKIQEGAUBRTSJPIAVDOUHCFQELNBGKMONLIJGVUECDMTASFBPQHKRDMNTHUSGJFCQBPAOELIRVKCMGITOQKEDUFVJLBNAPRSHQCOANDEJMFSKBGPILTVURHCSDQFUGHNLRVOKEIPTJMBAHGCLENATUJKFIRDPVSQBOMICKGNOHRSQJDMVBFEAPLTUKJSGDFMEPQLCARUTNHVBOIKUSREODIAPQHTBFLMCJGVNEIDLKOPSRJTHGUMCABFVQNGJPFMERQUCVSDLOKNIABTHFLMSNORUBEPJIKDTAHGCQVJPFLMHDABIKTESQNVURCOGDTQVPIJHSCFMRBGALOKEUNCMDKHFVGUJRNPQOAIBTSELVMCIPUJFBEOKAGLTRSDHNQFIUHEBRPGJNDCLMAKSOTQVIGONMUBSDKRHTJECQLPAFVMRUTJODBHIEFVLKPGNQSACIKTBNEQSFPHCDVOGLJUMARDFNGJILSEBUOKCPMRTAHVQOBGPCNEQMATDFILJRUKHSVFMNGTCBQAJIDLSOPHRVEUKMJBIVTEPCAHNLRSGQDUKFOMTNCIJEFROVHGUSDBPLKAQDTVEONPCQGSALKFUBHMIJRCUMPVEGNRKISDALOQJTBHFNDUIHCRETQVKGOAPBFSLJMQKTGISJALPDHONBVCUMREFJPCOBAVKSHIMGDUNQEFRTLIKPQEDFRCLTMAOHUJBGNVSREIGLFUDHCBVMSJNOAQPTKUFALNCTVIPKMBGQJDORESHADGQKVLMSICUJTPHFNEROBIUAHQKORCDPLMBFJNEVSTGFJ", "23": "ORBCJEKHTAFMGQPDVWSLUINOJCKLHPBTIWUMNGAVESQFDRBAHQIDWSJLEMGKPVUFCONRTVPIBJCLDOFHNERMSKGTWUAQPRGHEIUVNCWFAMSLDTKBOQJIGUBPNQCMOEHJTSLRVDAWFKTLCQGBAPVERUSMWOIDHJNFKPBDQWHLOCGEFJNSAVIURTMKWAVOHTQCJKPGILEFSBDMURNLSBFWQIGONHTARCPKVMDUEJBNGODVIAQTKLUWEHPRMJSCFITPRQNSJWBEGDUKMVFACLHOSPWVQFGBMNEDHIJACTORKLUPFEHSDNUVGQCABOIJRLMKTWPUNSFWHKRVMQCJTLIGAODEBUQNITARKEDHOPCBWSVJGLMFKHVRAGDWMIOFUSEPBLJNCTQAMHWODKVSJQPNGFUTRCEBLIAJWBNGDKSOQLUEHTCRPFIMVHGSOFATRBKVEIMJNWLQDCPUJEIAONQGCDLMWFSURBPHTVKERFNJLOCHPKMASVWIQUGTDBPLWMEITUODKCBNGJAQVRSHFIWGREMVATUQJSLHDPFBCKONGWTVKQUFILMJASHBCDREPONQARUKTCFVJPHNDIMLESOGWBKHCNOIALRDFQEJPSMTUBWGVTHOJKERLIBPNCSVFQAGWUMDLRSCKJUWIHQETMVDAFOPBGNIHRQMNLWBVEPAFTKSCDJOGUEMLCFHADBRJGNWVISOKPTQUHVKITFEAOWQGMNBCLUJSPDRTWHICMJEGKLAFBUVODRNSQPDHIRKTSOVLFAGEWNUBQMCJPOTHRCKDJQVFLNEISGMWPAUBIRKQOFGDHSJETPCUBMWNVALPKIVBNGQLHDRCWMFSUJTAOEFHWUPCQBTNKJDMVERASOLGITRSVFJOGQWELUANBDCIMPKHJFAEDGWCSUNIRVKMHTOPBLQVMRNTBJPSCAGIELUFOWKHQDFNVGMTLHUQDRPJOIWCEASKBOTWADLNVIUEGMSHRCKPJBFQMSOLEUVCTWARKPQJNGFBDHIPQBGKITURFNEOLAWCJMHVSDFQIHNBTEVAOKUMPDCWSLGRJQAKPVHNUOICJFTMSRLGDWB", "24": "BDNRAMIVJHSTQPOWGXUKECFLOSWKJVDFCQHLIBRXMTPGAUNEIFVXTGDQOCUPHAKSEBWNLMJRIOBELXDAPVSHCKNMTQUGJFWRASNMIJOLPDKTUEQRGBVXFCHWESIFJXGCKRQNALPUMWBVHODTWJILGXQOSNUHAVFEPTRCKMDBOGLNVHCKTFAIMQPSDURWXBEJOVUFKTPGRDEBAMCJSLNIHQXWEUDIPNKLMCAOVGXHFRTWSJBQDRVXWNTGKSFBMAPQJILHCUOEIMGRHCTUWEAFBODVNJXPSKLQHJCSABTNOPLGXKRIFDWEVUQMIRANGLKMSWVFBECXTODPUQJHFLVUXEKGNWOPCDTIHBRQASMJXVTNKPFEULBRIDJMCGWOHAQSEJLRWTQIUHMGBFKPNXOVASDCEFXLAWOSGIMPTDBURKNJHVQCSELJXMAGFHRWOCVQTKNPBUDIQWFOSNGXPCEUKBHVTALJIMDROVFSJBNAXQULMGRPHEWCTKDIFRMNOGIDTXKBSCVPJEWQLHUAJGMBVERICXWLNTHFPODSAKQURNTCPSXUMKDJQFHBLVGOWEAIDQUKOPVJGMSHBFNXCALTWIERPOVSXGNTEJDWBHRCQFLKIAMUFBXORWMNTPVHDLSEAGUJIQKCGEOISRBQKXUVLDAHMCNPTFWJKOUHCISLWMXARJEQGVPDNTFBRKSPDQXCTUWHLFGMBONIEVJASRQFCENVXLHMAWUIGKTOPJBDHIEUQWCRJXMSDVLOAPFNKGBTOIAMJFESWRBPDLUXKQHCTNVGERAFPMWOLQHITJXDBKUSVCGNQHEPMSTRCOIVXFAKBNUDWJGLNQKCRMUAEXHILWDSBVTFJGPOARXJUQISCPGVWTOEDNMFBLKHJAETFGVCPISLBNRHUODWQKXMALEVHCUSGFPRDOJQBINXTMWKQHAROFSXKCNUJWLTBMIGPDEVLKNPIQEFMUCSJXOTHGABRVDWTNUJEOAKBVWMQRCFPHXILGSDHMJRVPCXWBKEFLQNOAGTUISDPJRMBHFTALQGXCEIVUKSDWNOGCJABLIRQMUNEOFTSVPKXHWD", "25": "XHRIDVMLPWYQOSUFAEBTJKNCGDUSOLTYCHVBIKAXEJWNQPGRMFVEXSKWIADMQUHOGNYPRBJLTCFAQONLWVFGDHYEIJPTMCBRUXSKVLQMTNPSCOGAUHKDWFEYIXJBRPEGQWVMOLIUCXTKYJDHFRNABSEGWFXMDYCKUPNASOIQLTBRHJVGSXUYQNRTCAPEKILFVHJOBMWDECYGMURSQTNLVKHDIFXJWOABPCMXISTVGPHBFNWUYOLADRQJKETNYFWXCSEGHKUQLPOIBRDAJMVQGOHYKLBFRCTSAWDMXJVINEPUDLXYAWHIJBEKVUPGMSCQROFNTHPISLBUQDWCJEYGVXNKTFMRAOIVJLSKNPERXGUDYAMBQOFHWCTGJEBYPWMNKAXLSDURTCIQVHOFKENMUGLVRWXOYFDTJPIAHQBCSOKFAYNUHBTIELSXJPQCMRGDWVEPQOMJTNDSXFAYBUIKWCHRVGLXJPEWKIYDHNORTLAFBVQUGCMSWLETFHAQXSBYKRNPCOVUMIDJGLBVWXHFJUDEIONPTRQAYGCSMKNOTHYLRACFWKGUESBXDPQIVJMLCYKDVABFGMQPNRSJTXWEUOHIAFPETMCIHVYLDGNJRQOKUBSXWMHPLVTDUJEKAROXCGFSBNIQWYPRTCVUHDBIKEYANFWSQMXGLJODAKWXEQLMRSVJCGPNFBOIUHYTPQAXSOBKMUERVDWIJLNHTFGCYSLMKPOBQYAERVWGXFJHIDUCTNEVPKMSXTWAJQRUBHFDGNCOIYLBERUVHAWOQTXDIPCYKFMSNJGLDTXPNRKLGIHABEFVWCJUMSQOYAPCDFBTUERIJLQVXWOGKHYSNMWDCKJPFHIRXLOGSTVBUEYMAQNKLBIOTJCYXGEAVPSHWQRUFNDMHVWUEKFBNOMDYPGLSTCRXJIAQHKMCUBGWJRXEDTOVLNPQFSYIAWNXPQCUBRGYVFHSMTKOELJDIAOKRCJXFUGPLWEDQNMHBTVIYASCEUMFTIAWLKBVYSJRHPNGDXOQFPTENSMCQLKXVGYODBRAJWIHUOGDYKWVNXAHSPQLTBEFIRCUJMAKNQO", "26": "OZUTXKNVFADBSIQGECJWHRPLMYVOCJIWZLYHFNPUAMRBESQXDKGTUOVNQEJSBZXGHLTIDFMPYWRACKGMHSLTQYJCEKVONADIRUXBWPFZELCUKXOBVAGRPYFIQHTZWMNJDSYHMFEUICLJWRNZXPVAOQGDTSKBFJAWVPHGTSEOBIYRUDNMCXKLQZSGOALRWUDYFPQTCMXJHBKZVEINDSQULIREHGFVZKJBCXPNTMOWYAPSCNGTLRQIUWJDMYKFBVHAZEXOCPVREIFBDHGXSOJYUMQAKTLWNZVJOCFNAXMBSHETPQKUZIDWRYGLUVJETOIXRDMNKPGSCFLWBAZHQYGFEUIOLBPAYHRTNSJZCWMKDVXQGNUMZVRKLBPTCXWEFAIQODSHYJFZAUVORHBSIEKCJPWLMXQNDYGTSQVEYNWZIDURLBCAPTMKOJXFGHWTJVOZKILQSDYMNXHFPGBCEURAPNSLIVRYAFOBEDTHUJCXZWQMGKAPCELXBZGJFTHQDMSKYRVIUONWDAXVQTPFSLZKCWUMRNBIHOJEYGMCLZRFEBYWTVGKHNOXDJAISUQPRCTBIWESZGANLQYVUJMOKDHFXPGWSJVMIHTPUOYNRXAEQLCZBKDFUVEBTWCGLHODRFIKJSQZNXPMAYTQHSIXUGYCNZMLOFKPVRJEBAWDMVPHUISOBAFZQLCTKGWDYERXNJUWMEIPRDVFXSAJBZOGHKNQCLTYRDAEJWVTBXFMIQGKCSOZNHLYPUJDVSGHZWLKOMQNPCFEIUBXYTRADVFLQIUAOMPRSKWGJYECHZNBXTDVLJENBSCAZWFYPTIGMUXOQHRKVIMDAWFBNOSXRQUKZLHCEJTPYGSQBCXRLKTMEHGWFYZJNAIDVPUOWIEGMKYAQTDNHCVJUORSXBFZLPAWHDCKYVFGUSRJMBPELOZQITNXHGAZSPNBXMKLIFDWJYTQCUEORVFCQKDIPVUNJROLYEGAWXSMTZHBKIXOJMSFTDQHWCGPZAUYNLEBRVTWGFQYUMXOCNRLDEHBPVJAIZSKFHXPAECLQKJRVIUOTWDMZGYBSNWTQEJPBHDZNIKC", "27": "YZLUDQKXAWBVIHNGCSFRJEPTMO[SWAUDKZFQE[IYHGNRCPMJTXOLVBWIPADEUBHLGZKTOYSVJXCNQRMF[BLXJPZTNAO[IGECVFWRMUYKQSHDTEVFJAXG[DHLCPMNOBYWQRZUSIKETAWZQXVMPRFYKSNGICULHO[DJBMAEP[FKCTXINRLWZYSODQHGVJBUPCZTGV[SQBKWEMHYJXUFLONDIAR[UYXEZCRQGIMTKDBPAFLSHNVOWJKAZLMTPUHWEVRSGXDFOCBINQYJ[DPGVLHCMTEFSNIYQJOU[ZBKXWARITS[PLDBMECWRGHJOZXUKAFNYQVEPJSAMGCKONXR[YDQVFWZLTBHIUPNOREDGHCXYMIQ[JWKABTZSLVUFHTXJD[FYLQNGWPRSMKUACBVZIOERYQTCFSXJGHKMV[PIUDANEBZOWL[XDFTPAGUZMYIREJCLQSWVNOBHKREUYM[LZVGNOCPFXADKWTSJHBQIVWMXJNPEKHIS[FQDUARTOBLGZYCMDAWB[CYUJVEGPIKQZORSHLFXTNVDKJZBLASYN[WIGEFHCXUQRPOTMCVEIRKUTQDLZFJWGHB[ASYXPMNOVHREKWABFGQODNJMLYTSXZUCI[PWRQBXUJKNFCHOAGEPZYLSITMV[DURNJWIYMETAFQPGSDKXZCHOLVB[QFNKUAOBVGPJWZSIC[EHXLMDTYRWAFPZGJISTVKCLEDBYOUQXNR[HMWPTIDJLSNAK[QUEOFCGXMVHZYBR[QPSJULIWYVBZXMADCTNEHOKGRFPIT[SCXVQRUOYEKNMFJALBGZWDHPVFRONCZTIHYKUQJDSGEAW[LBXMJRAVHOTPNMSFCDBIWXUYKZ[GLQEYHB[XKFQRPDMOGIAZNUVTCWLJESIXBAGDNHSVJUMOLYZWTQRFCKEP[HZIUXYVSONBAWMGT[KDCPRFLJQEKSANFDYRZEXWVG[BLUCTJPHIQOMFRUKYBXOENWSMCDT[IQLAZVGPJHWCQME[VPUKONLARXFYBSTIDGHZJEVNAPDHKTZCOBSJQLUYFMRGW[XICFDRYL[XBUAVTGPIWKJSQHOEMZN", "28": "YLVWBORMIQDNAEJUFZST\\KHPXG[CUVIYRGAQX\\HMNDSKFOWT[CELZJPBIOXMLCQKUETNDPZ\\YFJ[GAWRBSVHNEJQDUSTZOHWKRMICXAGLVPFBY\\[OQAWGUFCVBNYJTS[XE\\KMHZLPIRDBJECL[KUPWSMFRAXHDOZTQYGI\\VNLBKUMFWPVHJDGAO[CZYRSXTQNI\\EZGXADNSTLUFHIJCEMKOPQYBRVW[\\KFEAVJLRUO[IHNCSTXPGDMQBZ\\WYNGSXTRD[OKYIJMBEWZHAC\\UFVQLP[DJYGHN\\CQEASIKOWTBFZMXVULRPADHBCIVLYOTWRKUFJGEZXQMP[NS\\ETXRVQCSFG[UOA\\LJWDKBIZPHMYNSOTBAD\\VPN[JXECUHFLZGIRWKMYQHA[XG\\CQUVTDSORIENBFLYWKPMJZQFIRGAW\\SNJTOUZLBEMVPKXDCHY[EJPNTLXVWBAS\\OHKMUYQDRIFC[GZUA\\NFKIPR[YCJLDZMSWTQGHBXOEVJLPAQZGHKYBEFUV[NIDRMOWC\\XTSEVHOBQWDYPLZU\\FSJ[RCMKGTXNIAOYKVBEJFXRQWUTAM\\SGDILC[NZHPFKMAXJSHNYPRZIOUQ\\[DTGCWVELBXRMSOVZAGKCPTULF[BHY\\ENWJIDQLMOFVJ\\QSKHAIECUTDGZNWPB[XRYZCQLWIOFRKDEJSH\\VA[BXNTUGYMPVDHNJUG\\ZKIOYCMQEWFABRTP[SLXCVKATH\\EDUYXMNBLGJRWZPO[FIQSUXCZDBI\\TGFJSMVONQER[WAPHLKYFTMSXLVPBCWUKNDZ[IOQR\\AHYEGJT\\SQNIXGEFZJAPYDM[WVLHRCUKOBLZM[PGWTQXKV\\CRUEFYAJIHDBSONGKTEIR\\DYXU[ZFSLNVJOQHWCBAMPGXIYV\\RTCKAJSPWOQUNLDBHE[FZMVJGEYXUIRCH\\QPWAOL[NBTSKDFZMCIHU[FLBTOZXGQAVENPW\\KJYDMSRHELWFKV\\MRUXZBOTG[QNCIJPDYSATUBZQEXMN[H\\DGAVSLCRJKIPFWOYZT\\GMHDQLSWONKVE[BJRICYAUXFPJBMQDRCKENYUW\\IF", "29": "W]IAXUDHS[MNPLGFJOR\\YQCBKEZTVGYNIPRES[QXVFZWCHMJUOBTKDL\\]ARH[JIEUMOWZCXTL\\YBDGKQA]NPSFVY\\EGICNJKX[UOTP]VDQLMARBHFZWS\\MRPKHF[BWDLIYXTNCSAJZ]QGOEVUXIM]\\HWBOE[DRJTALQUCFSPVYZGNKRIHOXDA]\\ZECN[GVWLUSJYQTKPBMFSNXCGDJZVKYQ\\LHTIB[RMOAEFUP]WZJCMGQAVDKYIOETL]WBFS\\PHRX[UNOQGKYFRBM[IHNXACWUJSE]\\TLVDZPH[WILNMUERZXBSKJG\\A]FDVYTQPCOAUHNGSIQXOJ]MCWPKLFZTED[Y\\RVBKLEDMGARI\\NOWVYSP[CXUJQZBT]HFSUEOYDJT[CKQR\\WLNHMBVPFA]IGXZMKRACI]DXVGNTBWYUZPO\\EFQHSJL[YDATRPIJXFSNG[VQC]MUKBZWH\\OLEMNGUSRAE[VDBPJCKF\\TWZYX]LOHIQJ\\TBXKUVQGELODYCN]WMAPZFIS[RHEUXIFYPZDC[J\\RNQLBTA]VMOGHSKWJBLCIDHU]\\AXKSPEQWVFN[YOGTZRMUSXLVB\\WQ]DRAEFPCKYNJG[ZOTMIHJRPLKQIUEHTCOMYFGB]XVWNDS\\[AZUFBYOL]RICAGE[\\JSPWMHZQTXNVDKCLHRG\\[TPFA]JIVQNBXWKSZYMUOEDLFPMAXISCE]HDGT\\UY[VJWNZBRQOKXUN]I[VAJLMCTBYDRHSQFWGZ\\POEKVXTGQWFUH\\EMLBZYDI[AONRP]KCJSOVWAPT\\C[QRIEUNBXJGSZ]MKFHDLYPRCGABFLINUQHEWXM\\JDVKSY]TZ[OPUIAMJSYLKTN]FBRWZEOGHXDCV[\\QPNGSBOWJUITE\\MZHKC]RF[DYLXAQVSWIHDX]CNJUFKM\\OL[RYAVEQPGZBTWKAHYNCDSZ[EB\\]RTVPIFJXLOUGQMEFW]OXYRLVZT\\N[HCGMJIBSDPQAUKJMWRBQPKS]CTEGLUFA\\VXZDOIY[HNVEJLSGYKXTAOFBH\\[MIQUDZCRP]NWUHVR\\MCGXZQBAOIYE[SDKWJTNLP]FGERDLT\\", "30": "^SKDNME\\]JQTZFRUAPH[WXBOIYVGLCPUKWOADGI[TSZVNEX^JL]FMRC\\HYBQ^[XRSZUDKENBWIA\\CVGJOM]HTQLFPYODWJ^RAZ\\UPYGEQFI]LV[MTXBCNSHKZIPGVJBM[ELKY\\QOXR^ADNTU]WFSHCEXJBT^GMPUR]K\\SQNACHDZILYF[OWVTXBCDFR]QZGE^NLSPVKOAUM\\WHY[IJNZUORQEMGAKTPLSF[W\\J]HDIY^VCXBESGLOKYUVABMNPCXDTJH]FZ[^\\QIWRSOYDL[^QJIRXUCHGKEF\\TVBP]WMANZR[L\\BUAFNJWE^IKYTVXSZC]PHDOMQGF^Z]VUOQJIPWTHEMN\\YCKG[RDSALBXMGO^T[RJDSHFBYNCP\\LEXVWUKA]IQZGMCV\\OYJH]TRSXLWEAB[KUNDFQPIZ^RCLNWHKQ\\TUI^FEVMZYDSXPBA[JG]OREXTVMHCPQ^IWJ]UKSFBZ\\YOAN[LDGUZ^X]QTYLGOCFJBHDMR\\SEVW[KINAPRYBGFMUDLAKW[TCS]N^OVXEP\\ZIHJQOTEPVXDKAC\\^NIYUMB]QHWSZJGRFL[TK]UA^YGHMQS[XJFBRLVDNZOWCIE\\PQKAWZ[VNS]EJHG^UL\\BRIXFDPYTMOCXVJSRF[\\WEQTZOLMPCDGAIUYBH^]KNDQWHCRJPMVZSKY]UL^X\\B[FIAGOTNERPBY^QOUCEVS\\NHWXA]TMFJLKD[IZG]QPXDHTAEUOYNW^FZKCRIJVL\\MBSG[H^C\\UZQNFDOYM[XEWIPBGATJ]RKVLS[OXG^FVNWAECZ]TU\\KQLJSIRYPMBHDL^AIOQUWE\\]BCFGSNM[HYTXRPJZKVDWQYS]AOMRVKETPF\\LNBDZJ[CGXHIU^RQLTCWBPHK[ZYNA^FXV]\\UGESIJMDOBWNHREX^QD\\ZULJF]ACK[IPTOYVMGSEBA[]IRFDTPSUMHNWK\\OQYZCXJGVL^ZDWEMUQXFATCBGOR\\^HJIYKN[SP]VLZFUMQTOPRWXI[LGN\\DJ^VK]CBHSAEYPW\\B[OXRZGCH]^LJNAMIVFSQYUKTEDOVNPRHCMAZ\\YQITJU^WDEGK[L]FBXS", "31": "KO^WLIRBDYXUFJ[_NT]QMGVAC\\HEPZSWKGT\\FJNMZBHV^_IXEDSPQCYUOR[AL]NYIB\\ET^AP[UOZ_VHXMFWKQSDJG]CRLX[E\\MISOVHZR]PQBNYC^FGTJLUA_KWDM^IGLB[EY]WVZU_KQJRAS\\THDXPNFOCV[TYNZDPBFJ\\HIGXRLOMA^QCE]WU_SKB^[AXYSROZ]_WTIGVQLCJHFUNKPD\\EMJINULBKFAEVYTZ[_]XOWRDMSQ\\GHC^PTWSMHD\\^J[LPAO_ICZEN]RYVGBFQXKUNI_^PZLGEOH[KCQJXAMVRSYD]TF\\WBUHNY^XIJVFL[_SCDQWGTEZMP]OU\\KARBE_IQO^YAC]DJRGH[BPZXVUNMSWLFKT\\ORYUNJEB^D]TFXKQGCAHSPILMZV\\[_WBCFRKNMZ^IGY_TSJWUPD[XVL\\OAEHQ]ZWXIGVBT_]FKN[\\SQMJCHUEDORAP^YLVMJODUXTG^IEANWP[S\\]LFYRKZ_HCQBS\\RWO_V]P[GUMTXIYZL^BNKCJQEHDAFM_XBLVE[WIKO]DFSUPAY^GJRC\\ZNHTQFKVPGZIYJL^QTHNOSBC[_U]\\WRDEXAM^ZQIBJCGU_WLHDEXKATYRF\\]N[PVMSOZKNGPXWQVTUYA[B]IOLCJM_RDS\\EHF^GNJQDZR_MXP^WUBHKL]OIT[VYACF\\ESRG_NAMVCK^YDQFLOZWIH]SEJP[XT\\UB_]M^WKVOBXUR\\CZATSIFLYPE[JNDQGHEB]\\FVK_^IMSAXHZ[GDNTLPROJWQYUCGPSXVO_FEZ]NAT\\QRIKJ^[DCWUMLBYHTRQCOUVBYPLW_XZMHG][E\\JN^KFDISAOERK]\\PLVSHBTG[NCYIW^DQUXZFJAM_GQVRILBDYOWP^[CFKTMAU_]XHSJN\\EZGBQDH]COSYUE_JZRNXMAPFTLKW\\[IV^ONMF_BWD\\YRXA^[TGILESHCJPQV]ZKUBGP[Q\\IJXUASYVFZ^_HDMKCTNLEWOR]VAGZCQTLONM\\PBD[SHWIYF^JUX_ERK]FZYNPWIOKATEM\\RXUL_CDJ[V]B^GSQHLXO]CEMI^ZTVAR[P_GFNJDYS\\W", "32": "]NVXKJIPEBYZMHFW_C[^LORATQ`GUDS\\N[]JVXKDYGZTUHSQFB\\EL_O^WPCIMRA`VE^[UBOI_HS`AMNCJWDXQTLFKRYG]ZP\\CF`MTLSB_HIPRNEZAUX^V[QWO]JKD\\GYTQMV`NBRPDFZ[ULSE]WKXH^O_GCYAJI\\KW^XMVAQ[O`HJGUBCEIZPL_TYNFSR\\D]I^KOEMFPHLDNJ]VZGBT_S\\RUWXCYA`Q[NLOPMFECTGV[RD^JHZQUW_KBISY`\\A]XMQOD[WIFUKRAC\\Y^L`_BSHPZ]TGEJVXNRZF]ATQB[WPOEKHCN\\_`LDIGJ^SUMVXY_KENT][WBHQV^SUPLFIORM`Z\\AXJCYDGOPVK`XFLADUWYR_JNC\\MESTQHBG[^I]ZVYETOM_^RUGLQNCHBKAPS\\JWF][XDIZ`^NHFATMLPYZC\\E]KBWJQ_GUV[D`SXIROGN^LC[EDQ\\V]P`MRSBKTIJOU_YHXFAZW\\BIP]VQRULFDKXSJA[^_GNMWEZYTCO`HPIRUFLK\\QYX`GSEH]JWVZNDMT_CAB[O^NS_YLCVG^XFDEBROZHTMK`WAU[IP\\]JQXAEH[OC`Z^QTI]JLWUMRBDF_KSGYNV\\PCEB_T^YRQIPMWJLOFXUSAV\\ZH[NG]`DKXIAQYHOM`]LSFUTGNDB^\\Z_KPC[EVJRWDAY\\QT^JIG]BUSXNWVRP_EKOMF[H`LCZWQGMNK]`TDIVUPAFCJ\\XHZYER_S[B^OLPVHQ`C][DOUIFNAZEBSYMWXG^RL_JTK\\OBVIACLPU`TZW^EKDM[Y_GRJ\\X]NSQHFGOKD`[LPJXQ\\BW_N^]VRUYIATSZEMFCHOQVD\\]RULT_`[B^FENHMXWYGJKZIPACSRTN`ZXFJPVDMA[I\\]WGHBLYKQCE_U^SODKIM`FGCBAQH]\\XLUEO[JT^S_NRPVYZWOL[^XSMFGUVPHQND]IJEAKW`YC_\\RBTZXI]DCK`SPA\\HGB[F^NYVJQZE_OWRTUMLGECVKAD^PBMOJSF`LQX\\RTI]H_NYZ[WUIO\\_XZC^FAWVDH`[GTJE]SKLBUYNRPMQAJFVW[D^GT_K`CQYLNMREXBO", "33": "NCMFaJLSPXTGHA^YBDUV]\\Z[R_EWI`KOQ\\P^FMH_DLJETBW`CGXQURIA]NVaOYKZS[`^CAITLB]U_YS\\GQWDVORH[FNKXZMPJaEQS_WK\\UMN]XFTPA`GRLD[YHBZOVICEJ^aXKLPWBFHJI[QNZ^aYGTAE\\M_DROSC]U`VAZDBRL^OJTC[SIWPNXE\\QaKYHVFMUG_]`aL\\FWJADUYTKGO_[XIPZHEN^B`RQMC]SV[ZOaI_ENW^`MX\\URVADLF]YPQTKSJBCGHDP`^]ZIEWAUOMTX[LFRBHQY\\NGKSJ_VaC^Z`HKTELOSRMNWGYBQ]UP\\a[IADJCVX_F]ZISYGRXV[Q_ODaWPNM^CALEHT`BJFUK\\^SaEBZYWAQKCIHPT\\`UNXLMORFVDJ][G_IYKFUHAEW^B]MGQTX`Sa\\_PJCV[ONRZLD^H]KQ`FAWCPST\\[ODBJIREaLNZVX_GYMUN][EDRYGCPVSHAKUJZQMLXOI\\`a_TFB^WNJXMP\\DAOIY`QRFH[EaTUVKW]_SBL^CZG\\IHVSYRB]DFENQTXA^`WUCGa_[ZKPMOJL]Q\\ASZF_`NDG[LVCY^XPaJUBKHROETMIWVXB[_DYORPH`CNU^MZSQAKL\\TEWFIG]aJPTU^\\Q[VOENMWKLHAaBJGYI_SFX`R]ZDCMIP`LF]_RQ^SVYUHO\\JBaEGDWCKXAZN[THDaR_SJO]IVQ^YPEZNACGMF[W`\\UXBKLTFPYM[ESH]TOZRaD^`IULQGNCK\\A_BXWJVDRU[HKS\\YNGJ]PW_IMB^VAXLQCaZETOF`HNXYUDLWZ[CJEG\\^KQRA`IVBMSPa]F_OT\\UJKCPY[_]F^ZLQDWSMEH`RaAINOVTBGX[CK]`ADNB_OXIWLJESYPUaRZTQGMV^F\\HIDPEJ_VFaKMN`B[H]CS\\^OLXAGUYRZWTQEIJK]`UPHQSGXFWVOAMTB\\_aDYLR^[ZCNQFIHXaR`TGODPJAWCEKNYB_VU\\][^LSMZ_PQGETYFRAXVIJ`\\ZDONBWH[U]aSMCKL^_`\\aR]UBNPDAGLXHCYITKMFJVS^WEOZ[QA\\MGIWLKBD_VJSTPONXFa`EC", "34": "GTXFLJKQHURSPV^]DOEMNB[`AIWbZ\\_CaYQPKNFZ]_G^SB\\MHYOVWIJRADTUCb`LXaE[DBQT`JV_LFHOWbMXS\\NPKZGaC[^U]YIEARHWLM^bZETI\\J[AVQaDPK_FSU`CBGNXYO]RAUFQMGC`H[LJKOSBI^TVP]bXRZ_WDN\\YEa`R]^WMF_NGKSQCTZbAPYBIVELJ\\[XHDOaURZG\\]QVFXKLYWADCTHB`Uba[OIP^MJENS_[b\\TI]CDWUKH^QJXYRNZFMLPASBEVGOa`_Y[QSIPGMAV^aHZK`bNDB_]JLRWOTEC\\FXU]GJ_`^QDNbUYAELaWOTCFKPIRMXSZHV\\[BWYTQGFC`S]a[BJDP_VHKUN^AZL\\MXOERbIKCWHVS[XYROBDE]QL`JbPNGZT\\_MaUAF^IKbBNMTYVJCEL^ZGSR_UWFQ\\`IPH]OAXD[aV_U^HLZCEPXYRJN[`ObK\\ASWaDMQTI]GBFWZOXaYPJE^BKC]LFRNU_TMHS\\[D`VGQAIbKJURLDQ[WXI^EbYPCZ`]\\SVBMFNOTHGaA_DYCWbUQ^RLVBX]KaSE\\MJN[_OH`GFZPIATXKOV_YSMEBHP\\G[A]aZJTQC`DRNIU^LbWFaTSIARYMXHOCV\\FW`]b^JBGELN_DQPZUK[YCFEO`BQJaVXLUN_WR]HIbD^TAKS[\\GMZPNORFIDL[WJB^XS`ZU\\P]KaVCMQEAGYH_bTWOLGUV_ABKbMRDZaNI\\XCYHPQSJ]E`FT^[CR]ALVDaSYUHXE[J_MNW\\`PFB^GbQOKZITD_XB[V^FJCARaLOYTSGPHEZQb]IW`MUK\\NXbT_CFZG`[\\YBNEDKMHW]SL^RaJOVUQPAIGWEFTXa^PKAMS`bI_QJUOBLD\\RHCNV]ZY[A_bJ\\MUaPXGKI`O^[FSLEYTHNQ]RVDBWCZUPQKabODJ]BNF[MHAVSC\\^Y_RZILX`EWTGVA_COM[HKbP\\ISDWYZJB`a]LRNEUTG^FQXIDVABWL^P`Q_RX][EU\\OMTZKbaSCHFNGJYU[_MRHW^NXGDLVIECKYFJQZBOTS]\\ba`AP[KRFUDQLZTYOX`\\_JaIAHSE^]G", "35": "E_TCNB[OGVa]\\PS^ALWXDRcQFYIHbMJ`ZKU]TP^ONMARcGDXaWb_S\\H[`ICVQUFKZBJELYcMU]QTKWS^CAJND_YIFXOPb[VREL\\aHZ`GBc[UI_AVMEPX\\O^ZNLBCTWS]`baQKYJGRHFD]OVIYCSBbRHK^X\\aD_TMA[UWZcNPLGFEQJ`B[V_HZNOU]GaTSKFARCIcXLYb^MWED`\\PJQLZOKYDc^HBRJAN\\`b[PTXVGQIaM]UWSFE_C^`ZbAS\\JWDEI]acKCOLUMYNTXV[QFB_PRGHaNDOUL[CMJT\\HGbF`_ZVSAK]cRX^IBEWQYPc\\DHa]INKOFTY`GX[_WSQCbRJEBZAPMUL^V_[WBHZTCEFVALb\\^aOPJ]IcUMQRGKYXSN`DAQUL^ZC\\bDJXEaPROcSWYB[TNVIG_F`KM]HSBVUZEILOCR`TP]_XNGcQHMaDbY[AJFWK^\\LIENPY`aVCUc\\KGJMHFOBXAD]QT[SZ^RW_baOJY`]LTHMP^ZANbRDQSFU_c\\XBGK[VECIWXcb]GLEMFT\\WYRHO`SPIK[BDNaVU_^AZQCJESIM[]GQcZLXNYDAV\\UCJBbFTPOK^`H_WaREVLYBcFHZXIMP^_WOJ]`\\ADSUNbaGKRTQ[CV]^aZcPUOLHISBKTM\\Y[_RFXCNDQ`AEJGWbFQaD[E_TWcHbP^\\UXIL]BYNROZS`GAKJMVCE[WY_GPQ\\IJ^`THRa]NbFCMXZUDAcBLKSVOHP\\GWQNEcYARCUI_TZbO[D]aSKJ`L^FXMVBYWCKaA]O^MZc_BEPV\\HJRSbQNT`FDUGLI[XPaZ`CAGDKJNVHWTFM_cILQUbYO]E\\X[SBR^OcHUEKQbMLDCIZGRN][\\aYX_TSVAFP^WJB`a][YFNIDb^ZRULSQCGBMTO`AJKcHPWV\\_EXB]CDU`R^_cGZLWMOAPTVNHIJFE[Y\\QXbaSKNEGZCF`HaLX_]\\bW[VPMc^OTDRSYUJBIAKQG^Z`OMRF_\\AYULSNQbJCVWPHBK[DaE]TcXIOSKUF]JC_MYH`ABWbLZc[\\VNRGPX^DaTIQE[GFLXWP^Y_c`HDRNSEbTQK]CAZMBVa", "36": "^J_XIKE\\aZMbLBONQcPDHCGVF]Y[d`ARUTWSOYQ^IdH\\BZcKGTX]FaRSCENJW`AVL[bDPM_URYHLCGQWS_B`D\\U[MF]TXAaVIbOE^KNJZdPcLSADOHVC[TMPXcQK]^aJR\\dU_bZF`YBNIWGE^JZLQUaPOb]IMVDY_AKN`HBX\\CRTFGESd[cWMHXNLaRIEFb_JWKACU^VcQPGO\\[TS`d]YZBDA[_WCcEGLHB^PDYUNKX`RdZMbOV\\FaTISJQ]dcKRCVW[A_aQFYLHbS^TGZ\\BMNODUP]X`IEJ\\FOANS`MVLa_BZY^bdHKJGE]RQDc[TWXIUPCJEVdA[OYDPNX`QLCRKMBUc\\_SIFaZTWGH]b^B_YQMRZCEcIaNGd`b]AUP\\K[SJ^XHTVLDFOW]^ZaTYJcRIXGd_WPD[OMVUSQLC\\EKAHF`BNbOGVcAP[LdKMSQWUJE^TZXbHFBND_\\C]aYR`IbQTKEB\\^dD[aVYNFIXcPH]AC`SJOLMRZWG_UaPN[EOK\\ZbFdJ_]RXDH`LW^MUTYSABcIVGCQDRNUOJSPTEQFc]CZbK[aG\\AdIWYBX`HM_LV^YOPCNBR`\\[dKXDLFA_TJEbZGQVUWc^MHI]aS\\UGd^_LQIWFYXSATBCNObE`PM[HRcKJZVD]aHWUXQOKP_ZM\\LFSG`YIBEdcD^RaTNCJAb]V[^WXQUENPZICL_BdTOcFHYSJbG`RMAa\\D[V]K_^YISJXdF][RPcGL`C\\UEKQTOWDNVHbMaZBACO^E]PY[Q_bILTdHGDWKaVSFANMX\\ZUJBRc`OW]EGbCQIRN^KSLaPMBA`cZVX_J[TUY\\FdDHNLXUEO]RIH`bGYPCSJDM_QF^dWa[cVAB\\TZK]aPXRYFULDVKMHSJb\\AQETBOZ_[dCIN^cWG`ULHaX_VAEcF^ODBWQGdSIMN`[b\\PR]TCZYKJML^VGaOPAKUXNSJRcB_`\\dCTQZHWb]Y[EDIFGc\\PMbJNOE`DURKXVBaWCQYHFLAI[dT]_^ZS\\HaAPEWJIOR]FN^GMUKBDXYScVC`[LdTbQZ_]cPJCFHb\\dZU^GQDKSVMXLBTYNR_aEOIWA`[", "37": "RUWaMBQFK_YCHV]Geb`^TE\\NdASIZO[XLDJPcFCeGAHREZWB\\Yd_TOQI`^P]KLJaXbDS[VNMUc_LCZDAPJVS[NQIcbEFYdBUWRe`GX^KHO]MaT\\ZWPFbAdQ`CUEH_LMK^a[\\JIGRNSTOBcXDYV]ebELQAGNRZ[OF\\S]VUHXd_e`JcDWCK^BITYPaM_\\V`OCKELbB]PIGMWHQDTNaUJFYSXRAd^ec[Z_aOSBWFMG[NdDAIbE]CYPHV`RLJUQZT^\\ceXKNAdVILDR]YPSc_Ze^aCW\\TU[bFXH`MKQGJEBOUcXNHIDZ`EWCLMK\\RGebBT]QO[PAVF^S_YdJa`\\UTRMKPVJ^WDSIOeNaCLYB_]EG[bHFAQcdZX`LO^PJADSBQ]aZeYKXWRbdc\\HC[NTFUV_GIEMZ[RADcHKWPJ]a^`dUOCBMF\\IYe_LGVbNQSTXEMPdbCZFJIA[]SNcV_XE^`\\UQWaRKLBYODeHGTUCIVAJ`NBXYEFSDGdK]bTR_L^HacM[QWO\\PZeABTGCLVbRWcFQ`SEdN_^JMDe[KXHPOUIa\\ZY]MRcT[dNaSIW\\KQYJ`ULAFDeHEZbG_^VXBOC]PUJcdLAMQSb\\FORa[WI`XTKNY^C]P_EBGeZHDVNLA\\J]bQ^PVR[IHcYUTBe`SEMaG_FdKODZCWX^bTNQKHP]W\\OFAdIS_RDEYMBa`ZGCce[LVUXJKBGH`e\\R]IQJPSW_FUOa^DXbATY[ZVdMcLENCJAQ^PO]WIbKUZ\\MHYNLDEXS[TBcCRedG`_VaFbLOAT[BJSWFDZ`_QCHMX]IYRead\\KPVc^NUEGJ[`FBXHOIN]YZCcDLAS_RTeM^QKbGaEdPVUW\\ZDNRBYIbc`CJMTa_deWAXP[\\^ESKLGF]VOQHUCN\\MZ[R^BU`QP_TVaScJOHLAYGdWDEbXeKFI]U`\\GLBJ^XZAWY_IND[baOQMEcV]CeSdPFKRTHNcOV`W_ZUYSARGKCb\\JdLHBE^IXDP]eTQ[MaFJ\\DVePEcIZUGbBXR`WYaHNMQ^CFO_SKL[ATd]YQ\\EDOSLKcGB[HMXV`dUIF_]ZbeJa^PWTNCARc]BMJU\\", "38": "N_[R\\cLePGfWZK^HCdMAQUJOIEba`SDYXFV]BT[QeOPba_WBMN^LGACHdYT`KfD\\IS]RFJUZcVXEfBSYUeJ^dTbRDOXWAaN[GI]FKP`\\MZECHLQVc_\\PEaSGRKQ^`DdXAIH]ZeWYfTFLbMNBUVJc_CO[WKBMfeF\\G_C`NHROTb^cIULXZDS]QEdPYJVa[AM\\TWQFPf_KJHDGLbSRdEC]^UeVZ`NA[XYOIcaBFCf\\VAD_OU^]EKLd[B`NGbcWSMaRIYeTXJHPZQDc[MEVfUCP`W^_LYFTGJIeBO]AQNS\\KHadRZbXVBE_`^UNAfdOFPTSI\\D[cZX]YHLCRQGMKJbeWaIDZVAPQY^MWU[bKOLRNc`eBF]_GdfaTJHXCS\\E`GBPIL[f]ZAeaNbQYcXDWdESMR^FH\\_JVCTOKULQ_fMXIVRYSHeN^TC[`FUDGOEB]bAKcaZJ\\dPWHMGUFYa`RfeCAZIdJ[ScQ\\^OBKPV]EXTW_DbNLIFSf^dKDMYEcPZRGNbOA_\\W]CXJa[UTQ`VHeBLd[RXQO\\WbS_e^VUF]faDKGACNTIZ`HMEPJcLYBe^dSPEcCfbABOV_MHWRDZ\\`U[FaTJ]KLYXQIGN[_OEFRWDUdMPKNCJG\\a]SQ`cAHfV^bLZeYXBTINRfd\\b_PHZBDK`[^LaG]UMYAWICOXcFSTVeEJQ^RdHNDA\\LfSJcPU_EWKaQ`CTGFbB]Ie[VMOX", "39": "K_\\bLDEagXOV^YSCAfUHBQR[JP`cFIeGW]NMZTdbg\\`[GLEHDeICUM^dYOcFN_VWXfa]JKQABPSTZRedbcNDU^VYCL]fFEZSWA`gPTK\\O_[aIGJRXBHMQ\\ZA[PgSeIdUJfQHXO`KFYab]VCW^RLTDMENcG_BHeFSfaNTOGL]I`PVQZbCKDRUAY\\d^JWMcBE_g[XA\\C^acLQIUTDBYdGJKf]HVF_bERSNMZO`PW[XgeV\\cRDZfLEY^KJQCONXW_UgAGFbTHSB`PMa][dIeXS_^HUEZdBgDTPbe]ONJcCK`LaFY\\VfQGWI[ARMB^E`aXOgLJ_cfTHWCMRNISKAD]UZ\\GF[eVQdYPb^GTFWNLUQ_gDc`JP\\XRMd]YKbHVC[aAfIZeOBESaGAg]^RdeQcHIbYUXDME_C\\WNZJ[fB`FOLPSVKT_gRZGUbYQ^DWJ\\OFMEeLVA`T]S[CcHBaIdXfNKPZb\\SgVRB`^eLdFYaEW]_fUGPCAMJNQ[cIHDOKTXW^SRYMVfH[ZK]a_AETgebD\\dLQCOFIJBNPXUcG`RaCZfYQLIEPH^gbGecADVBWTNU_JMK[\\O]XFd`SWE^gNc]PaJb[_KHVZBIMfSQeOUDCYGFdART\\`XLVScQ_IgaB[XYTeOWZfE]ULDGFKHC\\NdP`RAb^MJDcYWQPER_^NIKVJ`aGgbS\\TCeHXFfU]AMdB[OLZPQcAHaUKRVNefWJZIT", "40": "_OhKa\\NULFT[HPZ^f`YgdGbDQMWACX]SBRJEcIVeOLChDdRTAbMUH^`\\fINGWXBQVJ[]Fa_cEPgSZKeYOT[HCbXg\\QhPdIcWR`_SGVeJZBDKFMEfA^LaYUN]ZDfHdMeOXcRQVhUF_BCEASbK[a`PJ^T\\NL]YGIgW`CKAXdfb^EFWgOG\\MPae[LDhSZ_H]JBTIUVYQNRcK]B`[^X_FgedZGACYcWD\\UaSJHPLNRMbfhQVIOETN`e]RFAJKfCgP\\^XYZVDbcWIaQ_UG[dSEMBHTLhOgZbPFQYWSIMHDTa^XAU`[JVcCN\\OeKG_dB]ELfhRZbXKc^`ICQdHPA_eWMSfR]DNaG[UTYOFVgJ\\hBLE[eAIP^]CYBFDQgfOc\\`ZTNhMbSLVHERdKWGUXJa_NhBLIVeWJKDMF^dCXZfgPYaE`G]U_Ac[ORTbQS\\HDJ`dIXZfMR[\\BEOCPeKT^bNSaYcH_W]ALhUgGQFVMcBbef]`Ja^T[_dYOHKCFXgE\\VWSNZQIPRDALUGhbNMX\\CJRQOegAL^GD]TZWHFc[K`adUSPBVh_EIfY^L\\]ZHaPERhQbGfF[BYKUJDS_CVMgTcNAd`XWOIeB^KFJLQXdch[OaCfNgG]_TbeWEHRYSA\\ZVPUM`DIW[ObQcfaAheNPFB]L_MICDV`XTHKGERY\\Zg^JdSUI[hHGTYbNFRCS\\KPXVMA_`aZUOBJcedWDgQE]L^f", "41": "\\CKaOY^hDGZiPgXQSHf_dMcRJ`LA[FUNIEWeBbV]T[AFDP\\YgfR]KMOEieQHB`hW^SaZbcVNIJXTLd_UGCbMgEA`DdP\\_OGeWfJBK[IHF]LRiCQVYScXT^hUaNZ\\LOSgTiAP^eVKXRdfNY]aEGUMI`JH_hZB[QCWbDFcK^MB`]PLNHeUQWYFR[Cf\\diXZDVOcgTShAGJ_IEbacO`]XNReJZUVfP[b\\BHGiDAIC_WEFagQhKSTdML^YfFOJaebKBVdRLSGWCYTQZI\\D^]EiHgXPMAUcN[_`hZXEQ^FHCD[g]cVTSPU\\KhJ_aRMYfBbeL`NWAIOGdiaYKJ_bZ[HeCRhIBOcG^Ad`FQ\\XVDgNP]UWiSLETMfNOaPh][UQ^HTBDIRGeAZFEVLK`YMcSCgWifJ\\X_dbATDBUIQJ]_XYR\\fabO^`ZKWH[iGFcSeCMNgdhLPEVUCJB^KgW\\ENcYXfhRLDHOG`FSMZIeQa_VPTb][diAHRD`XaPZSWTO^fIdC]JiBLFbYKeM[_gV\\hNQGAEUc^iHO[bV\\BXGefCTAUc`Pa]WIMDFZLEJKdQRNh_SYgfcHVUdTE_CIYJbgMBRXLFaA\\W`hOP^Z]NSKQeDG[iBdA`gM^bPI\\ihXWeLaSVGEROKH_[UcQTDNJfZ]YCFQLg_AHP`Y[]Ib^RJfKWVUTdSBFOehXicaMNGE\\ZCDfbAPd[IgJZciLaDHh]QeF\\^", "42": "PYZaNjiSOdR]A_QhDH[bFUKeTCVf\\`LEWcMIJXGB^gSHKLRUdQPBEMIjf_^NhOa]WDicZ[`TXCgAYFeJGV\\bEOLP_g`DYjVhNd]HCQ[eWAJRM^XFfaZiIGcKbTBU\\SZXJfEFCDRHGAYgTSOMjah[PVB`UdI_iWLcK^e]bQ\\NIgAdjJ^`_FfYKXDcPh[]QMWaGONVSbLBHUCeiTZE\\RAYIB`]JhjO\\iUgC^SDbcZHPefMGEV[LTaXQNWRKFd_cBMTNafZiF]g^HL[IQdh`WUY_jDEJSROGXKAP\\CVebJ[jdFWhNi^eXCHBSM\\YLcG`KgRIObEfQaU]_ATVDZPGRje^]ihMYQPDdKJETAUcaSfWXHBgOZ\\NC`IFb[_VLAaRKGDjbZNPSU]T[BFgEQ_Lif`CchXVOWeY^\\IdJHMBAF]EWNLiGKH_hgcC`SjY[dZfPO\\UDbIQaeTMV^JRXhAI[c\\WL^FabTGgMVdKUJ_HOPjRSDNiEY`ZCBeQ]XfiVadJTULDeNY^cXE_PRAH`GWhMZgIS]B[\\FfQjbCOK`dMLahAe\\FjEYcC]gNWU^DPTJbQHG_fRXiB[SOIKVZdYG^NTc[O`WKZJiC_DVBFM\\QI]fgSXPUbAjLaRhEeHKPFOQGVcfIhZNAbgRe]XBdYT`SE_H[jiLJaDMCU\\^WceSQOXVgP]dMGfL_aFCjYiINKDEAR^WTBhbH\\JU[Z`cEeLAP", "43": "^EJfSkaW`eZUYHADdMi[NjIGbgVP]\\hOCRTBLFcKXQ_VWIBOCJdj]FkTURA^MKZ\\`XHeEaf_DhiYPGSb[QgNcLfW]YRbXh_B^`EDgeJSVKPUcjMZHkIANTCOFi[L\\aQGdNgPfi]hacCGEYkD^WbFQdOT`\\jLIRVXUAZ_eMBJ[SKHGWdcCbFAT[ONIURVDjk\\^K_egfiHJLha`SEZX]BYMPQiNWdKDCeAhUSGg\\^f]RO_c[YXJETPHB`MZQkIaLVbjFTfYgBkZHPCjWi`RhALEeGb_JFMS\\U^I]OQVaDdKX[NcCgRS]eIhK_\\FkaYWZXEATGijPDfHVQMbd^LOU`JNc[BeKhAPIGVHNFE\\cU[Z`]TijX_LfMYbWJRdBDOgSQk^aCLfbZBVcRHNUheQYOkD\\]JW[iXgAEKaSIM`PdFjGC^_TIH[VJYSKAZX^cOCFLURibEaMhTePWDG_jk`NgBQ]\\dfPkX_RFWAic^CehIQDg]NZLYVUHjfaMEGKSO\\b[dB`JTVDScZkAObX_MFhCKWBgI^JTjRdfH[PELaQieY`]U\\GNMhSabECe^VTdIJjcf\\igFRGXN`DHQA]YWK_BLZP[OkU`fY^VeRP]b\\XCTOFj[kaBAHGW_EhNQZISMJUDigKdLckaRhjOZfS^Q_AdWJ[EBTDLKb`ecgG\\ViCPYUXN]FIHM\\OJgEWZbRSC_[HMVKIFGUiDNj]k`BeQA", "44": "DTSMCai]jk[JHUhgd`FfQGNOYEXVZbWe^lALP_KR\\BIcafgALYKdFVXOBSUThCbHR_l\\[`iJDWEN^cjPeQkZM]GI[dXh`lU^a_AHVOWk]SQ\\gYCGfNDBILKiRcbTPJMeZEjFka]NlAVQOR_BMHLXbY`fE\\Kg[cjIPdUFDSTCiZ^hWGeJXbSAMQD\\]RdOeCK_ZUBNiHVJPlGaTf^gF[W`EILcjYkhZPiRGFIXBd^SJKgWDC[kc\\b`_lNUQAjOfEaMeLTHYV]h[CWdSJUPHXQkDOjANgbRLKVBhMTiG\\_I]`EFeYZf^aclPiHS`jAK[]\\FTkCXDIfcM^JNdRgUWhZlLBbEQYGOaeV_N[kUBchbRg^i_OdEWAYTZCjfPel]S\\GVFIJMK`XDQaHLiYBCe^VKTMdHRjISELglQcfXDNahPFb[kOG`A\\JWZ_U]eV[GdIOYlJKj_QaLAbgThiCMPRF^EHWfkc`USN]B\\XDZFacH`SRUgeVhZQBbYW\\]^PO[CKD_fLXAJTjdGiMNEkIlefKbgVjScZBOXkDEUYL\\PIWRQ[F`ldN^JaM_GACiTh]HVRlfPQX_`MET]OkNhALZa\\bgSFjCJDcYUeBWI[^HidKGRZgCFOY\\c]^d_hQBNbAMKaHIEPeXiWkG[VUDfSLlJjT`K\\ZAVWPbNlhFXEfI[^_`RYHed]BTgSJGajLkUcMODiCQVS^KPgLFaR[BfCcA", "45": "XHFN^BVhkfZ_MCYQKIi`LPgJO\\TcaDjGSAdelE[b]URWmhi\\O_^gNbE`aMBWJlQdCKcUejA[HFRVmIGDYZLTkPfSX]N^YRaBIdgTFbJQW`cmlHkM\\DGZES_XA]LePUj[VKhOiCfXTkZdAYNGOQPKEWfVB_c^UFhegbjRi[\\mIa`DJHCSl]MLdR_aKk\\CBcQWjY]mHG^ZJXOIUTE[g`VLFfANihDbMeSPl\\amiTdHfIJOEcXgPbChAVRDKZeQW^G_`[BLMNFSYlk]jUcQXZdGWMmNSYJ^[gEePADkFKjVO`T]fb_hCRaL\\IUHBilQ[PeGTbF^]CjkUYiJS`haNHV\\WlmZKBR_cXAdLgfEMOIDSWJaF]fe\\A_IK^CXkGgDiVUhRZQBYHPmjclNdLMb`TEO[aClYFXdbWm^kA]VROIijMG[KSTBcPh`_eDfNQULHEJ\\ZgeS[Wj_mdDE\\kMBI^lAXKG`FTOVaQLRPifUZ]HcYhCJgNbGKWM_QT[d]IUaC^lbcLXO`BFkhRJZgHjmSVNPYDE\\fAiea`mHKJjX]^ZfMhIAL_SbeTCgFGkiN[lVP\\WYcdUDREBOQHbLcG_TDXkIBgdiME`]WFlSNamQ[UY^fC\\KVZPhJRjAeOTGXMUB`_aW^kOKYEFZQ[eVNjgIcDibALJPCdSRfl\\h]HmAMGFc`k[KgPhX]LeZYOHCVJ^fEUSBld_DbjQIWiNTa\\Rm", "46": "YFHBMdLTZR^IiAGCfeOlQSUXK[_kcPWDEgbmNa`njJVh\\]gUEdIAnjMlkGS]aYBfRJcWOQXZeF`KbiP[hT^C_mDH\\NLVEkUW_cFT`RCbGVdZLBNJHI]nS^lgPD\\KYXfMAQijam[eOhS\\ZLWC^fbRVJ`egIdiGmT[DjhMYknHQNFKUOAc]PXEl_aB[jKYSUAPhmkN]EF\\aDGWOBCdgi_nQRfIec`LHXlb^JTMZVWf\\QRBKDNhZOIVUliFdHJ[MS]`EbYGTjmkAXPLa^gcenC_UTI[hG^VYZOniEmFjPMLA_C]NdkX\\bDRQ`WgKBflJceSHaAbU\\R^PZhcCkJ`E[WBgMNKiaXnSFI]HeV_QLdYfTGOlDjmV]nW`YB\\PCXJOHF_KbkdjRaZGLmI^UEheDQgAS[iMNcflTWHJEdRhSBbjlOgTAX[ZiQCGKe_\\Vf]kaPULI^NDMF`YmcnhK\\OJa^DUBgCkR_NEPYSQm`[TXFlVAM]ZcbGWIeLfHnidjPQ[g`AYU\\cKJNX]k_OSmb^alLRZFViBIDdChGeTWjEfnMHJgcN^XeTQYEDfPmRISLOWZ\\hbkiB[UHFa`GnAMl]d_jKCVb[AHMEekOFJSlmW\\dVPnfCRcQjiGIK]g^Z`B_UaXhYLNTDSP^lM`ejCUQ]YWNOZbDnTad[Ag_EJiFXIhKHBkL\\cVGRfmdQ]hJ_bgeWNFHclkBETGRYPmZfa[DO", "47": "lnD]k[OQcSaXhKLTMNmIgiR`oCF^ZWePJUYjBdAEbfVHG\\_`SkBRUmQWVGaIXNEZjiKeDYJL^gMnCTlbF[_Of]hcoH\\APdBSkFD`]E^TmJcGCljHRdhYQNAU[XoVZPgbeanKfIMLO\\_WioHmhnfaJkON_bZjB`RcPTdC[UlDgW^MQFVIXYKEe]\\LGAiSNC`IlcmWEPFoaTgK]^hZJHVj_AGOLUfdeR\\QbMiYBDn[XkS`gPNUGIHaZmboXd[BjJYCiKnOQ_^AkecDS\\RW]MEhVTfLFlOUncaSMjgXGK[HDCFbPI^Bhl]mQkeNJVE\\ToRAY_dZf`WLiPcCh[ljHZJIbLYSniAWRQK\\GoedEDmgU`X^BFkONaMVfT_]dU[AZFDgLa^PMlRSbj`EcNCeV]iTYmHWBfhXo_I\\GkQnKJOSfM[EXRhkUCIB_DWaHO^lN\\LVZGdF`gjmeTQPonYc]KJibAaC[MZVDf_HmE`jgRIoLcSnOiTA^KWBh\\XPNldbUk]YGJeQFLXANSH^Oh`beE\\ZYUldWI][TKnfGmiBkMJgCFcjQoa_RPDVdOlIiba`hmDWLESF_\\gYR^okMXfVHBGTPjUZnNQCJeK[]cAhZg`WEjYG\\UamJFd[TNMPDAkKc_lXRiLoQVnI^eB]bOHCfSi\\DX_d`FR]ZNAg^hOJGnQmPHKBalC[UEfekIjoMcbVTWLYSlhjBNZAifgkUKWP", "48": "^ndRJCAFKWa`]UgBNLfOGjZQVYPTEMDmHSo_pIkebclh\\[Xi]DjSeTmbAkEW[fQJaYOCNZ`MBo\\XlIULVnhG^HiKgcpR_PdFnE\\AC]Jmc^KHiIfZTb_UOljXdoPVLGYRFpWg`eSkM[BDQaNhClEjpU[XYOQK\\ZcM_WeaiVgo]HNJTmAhdPBnbFIGDS^`fkRL\\CaVipgKWnhHGDbfcRUZY^FNOkPLQSlA`oJ_TjBMXEmI[de]GS\\Q`JlUmLA_YkBbdV[^ZDKPHnOM]NpheXfjoTcWCEFgRiIakPnefdCSEUhM`]_g^VmjJWXHQNRFLpGaAboYTZl[DiKBOc\\ISpdCmElYADLV]XF[KoOhIWnRbkNHiM`BgUQjGJZc\\fT_Pe^aEkplZjiODIHWgnMK[cNVXaeYf_CmJFoRQLd]B\\TS^GbhAUP`mop_SZBTREDXJiO[]nMjhQ\\LNad^GkYKUcIFlfeWV`AHCbPgMmo\\B_kLTARQSlPpD[WZdafHNcYib]KeJVOUIg`nXCh^GEjFo]BOIZdSlNMJeVCPcY\\^m_XgjhDbQ[fWETi`pHnKGARkUFaLehI_NKCfMg`XkoEH\\STJBdbUPjnOLDW]FQ^RGlpmAiZY[Vac]BLhReTdXOJSkgHcAjQiaoKZF^WPCnVf\\lUM[IYENbDp_`GmnSWadLZkCgApMeFml`hYUNojGbVQRJDOfiTX^][B_HIKE\\Pc", "49": "f]AHPJ_MXLgnF^I[jTk`NBCEmlSpiaDeQqbZGORVo\\YcdKWhUHFJeLbqDQOkj[iICUaYhA]cVpTNXEPdWK^_nG`M\\BSoglfRmZac`pVFEqgIhGiWBDASOHbCXPd\\TKfNJU^o]lZjYRmnkLeQM[_hdjaoqZXJgi`Q\\DmHKlCpLbAE]WkfV[nOBIMTGNc_PY^USeRFlqgmX]E[VhNIQLRjCMKAWeFifOGDkTSHn\\YJdZ_Pa`^bcpoUBhIfgRT`DJPMVmi\\lNYQpKSjdqF]UEaGBZ^Wceo_HCXnObkA[LhScFMRWnp^HZTIb\\Ek]jVB`NXmlJYdqi_OogGeAfa[CKQPDLUB]JiAeaWFX^mqkYIjn[OPfHElVLpTU\\g_oMRhGSCQ`DNcdbKZAISYWfhoR_\\FEGO]ipmP^eHnc`BbJk[DjaXgVTULdMZClQNqKmneTPBEAU_JijgqLo[bDhXWlGFCM\\^dH]ZNfYKRkSIOcQpaV`WChEXZRBK_N^Pe[H]DmiGbjnJ`fFLScM\\gqIAVakpldoUQYTOZBqjF]^`IWgoXc\\SCOVTfHN[RnAKJLmelkbUaEphdGi_YMQDPAXUeCq]BWYdnPaLRQHSZjJGK_TkFEoVMhIg[Dbmf\\O^iclNp`YRqeVFPg^cG_Amhbl]kadinLjp[IoOBWJHMUDT\\SKX`fZNCEQPi^lWMT[cBDoaZOLQNKU_\\dgA`FhIkqJfb", "50": "aQ^eWjDn\\`X]UbFhofJNLTgZ[_kAGmrqBCHlYpSOcdEKiIMVPRlqpmcXkUS^b`CLKaDGJrAVje]TIYMoRhfPZQNgF\\dnB[EWO_HigXNAc`rVjFSRDipHYZMloqOEK^JeG[Bhk_dPnIbmCUaWTf]LQ\\KGZAJYdEePc]FpOCShjoqUkBlrNiTDHQg[^_nf`aVXL\\mMRWIbPkNcSGjVOBh`_rJlaEn^bqYHiF]Iem[Z\\MWoXRTpDdAKLfUQCg\\qIo^BRZLOJaGUEYSimHcjf]dMrTQlnFDhbVAg`CPpK[WekXN_fITiGLQg`jF^r]aCUVoRMepXlKhOAJqNbkBE\\[cPD_nHSYWZmd][BRGVEMOI\\gNjAQS_D`C^nYeprfkhqWdXZHlabcUoJTmLKiPFkZSNAXWOElgpQrLnBoUeHJKDidGfFbT^aIRCjP]hc[mY`MV\\_qDgBKHUrPScMh_CQqfiVRWNedEn\\OLYG`jp]alT[F^XAbZomkJIDQHMXUnK]Cbj`EAor^VPkqcegdWYZmlBJR_LI[FNhpTGfa\\SiOLUbQ`XqPpRE_jIoHaOKSViTmZJn\\D]FdABrgc^Yf[MlChGWkeNFRicj_D\\EXlgPY]^hNAqWICMbfrZ`VQdSBOpJGLH[aUToKnmkeDPW`]ZJdMIa\\Y_jrO[AplSQhKgVc^HGnFBfUENkomieqTbCXRLYM[HgkQp^WdKVZLJCS`_"};

;
// Keep one full pass separate from mixed revision. Each profile and language has its own progress.
let freshMode17=true,selecting17=false;
const cache17=new Map();
function get17(key,def){
 if(cache17.has(key))return cache17.get(key);
 let x;try{if(!quality15)x=JSON.parse(localStorage.getItem(key))}catch{}
 return x??def
}
function store17(key,x){
 cache17.set(key,x);
 if(!quality15)try{localStorage.setItem(key,JSON.stringify(x))}catch{toast(T('Storan penuh. Kemajuan sesi ini sahaja.','Storage full. Progress for this session only.'))}
}
function avatar17(i=active){
 const v=get17('club17.'+i,null);
 return Number.isInteger(v)&&v>=0&&v<16?v:([6,14,7][i]??0)
}
function friend17(i,cls=''){
 return '<i aria-hidden="true" class="pal17 '+cls+'" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></i>'
}
function name17(i){return nick17[i]+'|'+nick17[i]}
function friends17(){
 selecting17=!selecting17;render();window.scrollTo?.(0,0);
 if(selecting17)say9(lines17.change)
}
function pickPal17(i){
 store17('club17.'+active,i);selecting17=false;render();window.scrollTo?.(0,0);say9([name17(i),U9.go])
}
const profileBefore17=profilePage;
mascot=q=>friend17(avatar17(state.profiles.indexOf(q)),'profile17');
const chooseBefore17=choose;
choose=function(i){selecting17=false;menu16=true;freshMode17=true;v9.old=false;chooseBefore17(i)};
const goHome17=home;
home=function(){selecting17=false;goHome17()};
const oldReward17=reward15;
reward15=function(v){
 if(quality15||!document.body)return;
 document.querySelector('.star15')?.remove();
 let el=document.createElement('aside');el.className='star15 cheer17';el.setAttribute('role','status');
 el.innerHTML=friend17(avatar17())+'<strong>'+esc(tx9(v))+'</strong>';document.body.append(el);
 setTimeout(()=>el.remove(),1650)
};
PRAISE9.push(lines17.praise);
RETRY9.push(lines17.retry);
const oldActivity17=activityPage;
activityPage=function(){
 let h=oldActivity17();
 if(game?.mode!=='k9'||game.finished||!h.includes('host9'))return h;
 return h.replace(pic9(game.host,'bob9'),friend17(avatar17(),'guidePal17'))
};
function tab17(n){
 selecting17=false;freshMode17=n===1;switch16(n!==0);say9(n?lines17.tap:U9.mod)
}
function barTabs17(){
 let i=!menu16?0:freshMode17?1:2;
 return '<div class="modes17">'+[T('Tanpa ulang','No repeats'),T('Misi 360','360 missions'),T('Main bebas','Free play')].map((x,j)=>{
 let n=[1,2,0][j];
 return '<button aria-pressed="'+(i===n)+'" data-speak17="'+esc(tx9([lines17.single,lines17.quest,lines17.free][j]))+'" onclick="tab17('+n+')">'+x+'</button>'
 }).join('')+'</div>'
}
function warmMenu17(cat){
 if(quality15||cat===true||typeof window==='undefined')return;
 let list=catalog16.filter(m=>m.cat===cat&&m.min<=age()&&['listen15','eja','post14','save14','calc','balance','lazim-','lazim+','tolak','bus14','duitBayar','cashier12'].includes(m.id)).slice(0,3);
 let next=()=>{if(screen!=='hub'||menu16!==cat||!list.length||document.hidden)return;
 let m=list.shift();deck17(m);
 if(list.length)setTimeout(next,300)};
 setTimeout(next,350)
}
function nav17(cat){
 switch16(cat);warmMenu17(cat);say9(cat===true?U9.mod:[nm9(mod9(cat)),U9.pick])
}
function extra17(cat){menu16=false;openMod9(cat)}
const sceneMap17={daily:0,abc:4,suku:15,num:1,fauna:5,warna:6,bentuk:7,badan:8,ride:9,makan:2,kerja:10,angkasa:11,sos:12,duit:13,jawi:15,puzzle:7,lagi:3,warnai:14,cerita:15};
const bankCache17=new Map();
function deck17(m){
 let key=[m.id,age(),state.lang].join('.');
 if(!bankCache17.has(key)){
  let b=bank16(m,age());
  if(bankCache17.size>=3)bankCache17.delete(bankCache17.keys().next().value);
  bankCache17.set(key,b)
 }
 return bankCache17.get(key)
}
const shuffled17=(a,seed)=>{
 let out=a.slice();
 for(let i=out.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  let j=Math.floor(seed/4294967296*(i+1));[out[i],out[j]]=[out[j],out[i]]
 }
 return out
};
function record17(id){return 'one17.'+active+'.'+state.lang+'.'+id}
function signature17(m,q){
 // Never use an option order, colour of a button, or avatar identity to mint a new question.
 if(q.type==='spell'||m.cat==='suku')return q.semanticKey;
 if(m.id==='faunaBunyi')return q.voice.join('');
 if(m.id==='jam')return q.type==='time'?q.right:q.cue;
 if(m.id==='duitKenal')return q.right.startsWith('<')?q.cue:q.right;
 if(m.id==='solid')return q.voice.join('');
 if(m.id==='blocks')return q.right;
 if(m.id==='planetKenal'&&age()<5)return q.voice.join('');
 return (q.semanticKey||q.key)
}
const ids17=new WeakMap();
function identity17(m,q){
 let v=ids17.get(q);
 if(!v){v=code17(signature17(m,q));ids17.set(q,v)}
 return v
}
function code17(s){
 // Compact the (occasionally SVG-length) labels for localStorage. Check collisions in audit.
 return hash16(s).toString(36)+'.'+s.length.toString(36)
}
function singleDeck17(m,bank,seed){
 const used=new Set(get17(record17(m.id),[])),unique=new Set(),todo=[];
 for(let q of shuffled17(bank,seed)){
  let key=identity17(m,q);
  if(unique.has(key))continue;
  unique.add(key);if(!used.has(key))todo.push(q)
 }
 // Stable choices even after leaving and returning to an unfinished round.
 for(let i=1;i<todo.length;i++){
  if(todo[i].right!==todo[i-1].right)continue;
  for(let j=i+1;j<Math.min(todo.length,i+16);j++)if(todo[j].right!==todo[i-1].right){[todo[i],todo[j]]=[todo[j],todo[i]];break}
 }
 return {todo,total:unique.size,done:unique.size-todo.length}
}
function cycle17(n,t){
 if(n>=360)return [t];
 if(n<=50){
  let s=rotation17[n],k=s.length/360;
  return Array.from(s.slice(k*t,k*(t+1)),x=>x.charCodeAt(0)-65)
 }
 // Round robin: every card once per pass and no unordered pair repeated.
 if(n%2===0){
  let r=Math.floor(t/(n/2)),j=t%(n/2);
  return [j===0?n-1:(r+j)%(n-1),(n-1+r-j)%(n-1)]
 }
 // Odd banks use cycles of distinct coprime strides. Two passes per cycle.
 let r=Math.floor(t/n),stride=0;
 for(let k=0;k<=r;k++){
  let x,y;
  do{x=++stride;y=n;while(y)[x,y]=[y,x%y]}while(x!==1)
 }
 let j=(2*t*stride)%n;return [j,(j+stride)%n]
}
function initDeck17(m,single){
 let b=deck17(m),seed=hash16([m.id,state.lang,active].join('-'));
 if(single){
  let {todo,total,done}=singleDeck17(m,b,seed);
  return {bank16:todo,at16:done,total17:total,base17:done,single17:true}
 }
 return {bank16:shuffled17(b,seed),at16:pos16(m.id),total17:360,base17:0,single17:false}
}
function saveCard17(g,q){
 if(!g.single17){pos16(g.id,g.at16+1);return}
 let key=record17(g.id),seen=get17(key,[]),v=identity17(g.meta16,q);
 if(!seen.includes(v))store17(key,[...seen,v])
}
function begin17(id,single=freshMode17){
 let m=catalog16.find(x=>x.id===id);
 if(!m||age()<m.min||limitHit())return hub();
 let d=initDeck17(m,single);
 if(d.at16>=d.total17){
  if(!confirm(tx9(lines17.done)+' '+tx9(lines17.restart)+'?'))return;
  if(single)store17(record17(id),[]);else pos16(id,0);
  d=initDeck17(m,single)
 }
 flushTime();if(!quality15){menu16=m.cat;freshMode17=single}
 v9.mod=m.cat;screen='activity';moduleKey=mod9(m.cat).d||'quiz';
 game={mode:'k9',id,eng:'quest16',title:nm9(m),host:mod9(m.cat).host||5,c:mod9(m.cat).c,n:Math.min(qn9(),d.total17-d.at16),i:0,ok:0,used:[],finished:false,meta16:m,lang16:state.lang,...d};
 render();window.scrollTo?.(0,0)
}
begin16=id=>begin17(id,false);
const startBefore17=start9;
start9=function(id){if(game?.eng==='quest16'&&game.finished&&menu16)return begin17(id,game.single17);return startBefore17(id)};
const oldFinish17=finish9;
finish9=function(){
 let h=oldFinish17();
 if(game.eng==='quest16'&&game.at16>=game.total17)return h.replace(tx9(U9.again),tx9(lines17.restart)).replace('<h1>'+T('Syabas!','Well done!')+'</h1>','<h1>'+tx9(lines17.done)+'</h1>');
 if(game.eng==='quest16')return h.replace(tx9(U9.again),T('Seterusnya','Next'));
 return h
};
const priorSet17=setLanguage;
setLanguage=function(l){
 if(game?.eng==='quest16'&&screen==='activity'&&l!==state.lang){
  let g=game;hush9();busy9=false;state.lang=l;save();
  if(g.finished)return render();
  // Never advance progress for an interrupted question.
  let d=initDeck17(g.meta16,g.single17);
  if(d.at16===d.total17)return hub();
  Object.assign(g,d,{part16:null,lang16:l,n:g.i+Math.min(g.n-g.i,d.total17-d.at16)});
  return render()
 }
 return priorSet17(l)
};
let roundBack17=0;
const route17=(fn,id)=>fn+"('"+id+"')";
hubPage=function(){
 if(limitHit()||v9.old)return originalHub16();
 if(selecting17)return '<div class="k9">'+bar9('friends17()',tx9(lines17.head))+'<div class="friends17">'+nick17.map((n,i)=>'<button aria-pressed="'+(avatar17()===i)+'" data-speak17="'+n+'" onclick="pickPal17('+i+')">'+friend17(i)+'<b>'+n+'</b></button>').join('')+'</div></div>';
 if(!menu16)return originalHub16().replace('<button class="guide9"',(v9.mod?'':barTabs17())+'<button class="guide9"');
 let root=menu16===true,m=root?null:mod9(menu16),list=catalog16.filter(x=>x.min<=age()),html='<div class="k9 club17">'+bar9(root?'home()':'nav17(true)',root?T('Hai, ','Hi, ')+esc(p().name)+'!':tx9(nm9(m)));
 if(root){
  html+=barTabs17()+'<div class="companion17"><button class="palSwitch17" aria-label="'+tx9(lines17.change)+'" onclick="friends17()">'+friend17(avatar17())+'<span>'+nick17[avatar17()]+' ▾</span></button><button class="listen17" onclick="say9(lines17.tap)">🔊 '+tx9(lines17.listen)+'</button><button class="points17" onclick="scores9()">⭐ '+p().stars+'</button></div>';
  return html+'<div class="grid9">'+MODS9.filter(z=>list.some(x=>x.cat===z.id)||['warnai','cerita'].includes(z.id)).map(z=>{
   let handler=['warnai','cerita'].includes(z.id)?'extra17':'nav17';
   return '<button class="mod9 pick16" style="--c:'+z.c+'" data-speak17="'+esc(tx9(nm9(z)))+'" onclick="'+route17(handler,z.id)+'">'+tile16(sceneMap17[z.id])+'<b>'+tx9(nm9(z))+'</b></button>'
  }).join('')+'</div></div>'
 }
 return html+'<div class="grid9">'+list.filter(x=>x.cat===m.id).map(x=>{
  let g=m.games?.find(y=>y[0]===x.id),icon=g?gicon9(g,m):x.id==='jig'?tile16(7):art7(games7[x.id].img);
  let score=freshMode17?get17(record17(x.id),[]).length:pos16(x.id);
  return '<button class="mod9 game9" style="--c:'+m.c+'" data-speak17="'+esc(tx9(nm9(x)))+'" onclick="'+route17('begin17',x.id)+'">'+icon+'<b>'+tx9(nm9(x))+'</b><small class="score16">'+(freshMode17?'★ '+score:score+' / 360')+'</small></button>'
 }).join('')+'</div></div>'
};
// Hold to hear without choosing. Moving the finger cancels the preview and retains drag.
function hold17(){
 let held=null,skip=null;
 const cancel=()=>{clearTimeout(held?.timer);held=null};
 document.addEventListener('pointerdown',e=>{
  cancel();skip=null;
  const el=e.target.closest('[data-speak17],.answer16,.mod9');
  if(!el||!voiceOn9()||e.isPrimary===false)return;
  let text=el.dataset.speak17||el.querySelector('b')?.textContent,words=el.hear17;
  if(!words?.length&&!text)return;
  held={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
   if(!el.isConnected)return;
   skip=el;el.classList.add('speaking17');setTimeout(()=>el.classList.remove('speaking17'),700);
   say9(words?.length?words:state.lang==='ms'?text+'|':'|'+text)
  },440)}
 },{capture:true,passive:true});
 document.addEventListener('pointermove',e=>{if(held&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>7)cancel()},{passive:true,capture:true});
 document.addEventListener('pointerup',cancel,true);document.addEventListener('pointercancel',cancel,true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-speak17],.answer16'))e.preventDefault()});
 document.addEventListener('click',e=>{if(skip&&skip.contains(e.target)){skip=null;e.preventDefault();e.stopImmediatePropagation()}},true)
}
if(!quality15)hold17();
function option17(q,s){
 if(itemIcons17.includes(s))return [itemWords17[itemIcons17.indexOf(s)]];
 if(s===pic9(247))return ["bayi|baby"];
 const pic=contentPics17.get(s);
 if(pic)return [nm9(pic)];
 if(/^\d+$/.test(s)){let n=+s;return n>100?[num9(100),num9(n-100)]:[num9(n)]}
 if(/^RM\d+$/.test(s))return [num9(+s.slice(2)),'ringgit|ringgit'];
 if(/^\d+ sen$/.test(s))return [num9(parseInt(s)),'sen|sen'];
 if(/^\d+:\d\d$/.test(s)){let [h,m]=s.split(':').map(Number);return m?[num9(h),num9(m)]:[clockT9(h)]}
 if(/^[a-zA-Z]$/.test(s))return [nm9(LETTERS9[s.toUpperCase().charCodeAt(0)-65])];
 if(['syl','syllableStart17','syllableEnd17'].includes(q.type))return [s+'|'];
 if(q.type==='coast17')return [s.includes('⬇')?'Tenggelam|Sink':'Terapung|Float'];
 const j=D.jawi.items.find(x=>x[0]===s);if(j)return [j[1]+'|'+j[2]];
 if(q.type==='match'&&s.includes('grid-template-columns'))return [num9((s.match(/class="pic9/g)||[]).length)];
 if(q.type==='word'&&s.includes('ring9')){
  let x=BODY9.find(y=>body9(ring9(y))===s);if(x)return [nm9(x)]
 }
 if(q.type==='rm17'){let n=q.opts.indexOf(s);return CASH9[n]?[CASH9[n][1]]:[]}
 if(q.type==='clock17')return [clockT9(1+q.opts.indexOf(s))];
 if(q.type==='sort')return [nm9(SHAPES9[q.opts.indexOf(s)])];
 if(q.type==='shade'||q.type==='colour17')return [nm9(COLOURS9[q.opts.indexOf(s)])];
 if(q.type==='solid17')return [['Sfera|Sphere','Silinder|Cylinder','Kon|Cone','Kubus|Cube'][q.opts.indexOf(s)]];
 return []
}
const originalOption17=option17;
option17=function(q,s){
 if(q.type==='group17')return [q.opts.indexOf(s)?lines17.veg:lines17.fruit];
 if(q.type==='locate17')return [[lines17.land,lines17.air,lines17.sea][q.opts.indexOf(s)]];
 if(q.type==='who'){let k=HELP9.find(x=>pic9(x[1])===s);if(k)return [k[0]]}
 return originalOption17(q,s)
};
function showCount17(g,q,t){
 return (g.single17?T('Soalan','Question'):T('Misi','Mission'))+' '+(g.at16+1)+' / '+g.total17+
  '<span>'+(g.single17?'★ '+(g.i+1)+' / '+g.n:t.ids.map((_,i)=>i<t.k?'★':i===t.k?'●':'○').join(' '))+'</span>'
}
function prepareAudio17(el,v){
 if(!v?.length||v.some(x=>!x))return;
 el.hear17=v;
 let spoken=v.map(x=>x.endsWith('|')?x.slice(0,-1):tx9(x)).join(' ');
 if(spoken&&!el.textContent.trim())el.setAttribute('aria-label',spoken)
}
function showHelp17(q,opt,button){
 if(q.type==='group17'||q.type==='locate17'||q.type==='who'){
  let label=option17(q,opt)[0];
  if(label)button.insertAdjacentHTML('beforeend','<span class="caption17">'+tx9(label)+'</span>')
 }
}
const speech17=texts9;
texts9=()=>[...speech17(),...itemWords17,...Object.values(lines17),...nick17.map(x=>x+'|'+x),...MODS9.map(nm9),...catalog16.map(nm9)];
// Keep ordinary switching responsive. Reuse the most recent short Malay prompts only.
warm15=async function(m){
 for(let t of [...PRAISE9,...RETRY9].map(x=>x.split('|')[0])){
  if(!voiceOn9()||document.hidden||talk9||screen==='activity')break;
  if(!yatiMem9.has(t)){
   let q=await cache15(t,()=>m.speak(t));
   if(!yatiMem9.has(t))yatiMem9.set(t,[URL.createObjectURL(q.blob),q.ms])
  }
 }
};
function clue17(q){
 if(q.cue!=='♫')return q.cue;
 if(!voiceOn9()){
  let x=contentPics17.get(q.right);
  return x?tx9(nm9(x)):q.voice[0]?tx9(q.voice[0]):q.cue
 }
 return '<span class="sound17" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>'
}
const priorVoiceToggle17=voice9Toggle;
voice9Toggle=function(){
 priorVoiceToggle17();
 if(game?.eng==='quest16'&&!game.finished&&screen==='activity'&&!busy9){
  let cue=document.querySelector('.cue16 strong');if(cue)cue.innerHTML=clue17(game.current17);
  if(voiceOn9())say9(ctx9.voice)
 }
};
// Only include a context image when it supports the actual instruction.
function context17(q){
 if(q.cue.includes('<')||q.cue==='♫')return '';
 let scene=({pack:1,shop:0,cook17:2,travel:9,feed17:0,road17:9,save17:13,price:13,change:13,rm17:13,clock17:4,letter:4,missing17:4,large:11,care17:5})[q.type];
 if(q.type==='sky'&&q.cue.match(/jemur|drying/i))scene=6;
 if(q.type==='task17'&&q.scene===11)scene=11;
 if(q.type==='word'&&[5,8,15].includes(q.scene))scene=q.scene;
 if(q.type==='word'&&q.scene===0)scene=0;
 return scene==null?'':tile16(scene)
}
function choices17(q,g){
 const wrong=mix9([...new Set(q.opts)].filter(z=>z!==q.right));
 const count=age()<5?1:2;
 let v=wrong.slice(0,count);
 if(wrong.length>count&&g.lastChoices17?.includes(q.right)&&v.every(x=>g.lastChoices17.includes(x))){
  let alternative=wrong.find(x=>!g.lastChoices17.includes(x));if(alternative)v[0]=alternative
 }
 return g.lastChoices17=mix9([q.right,...v])
}

;
ENG9.quest16=function(b,c,g){
 let bank=g.bank16,at=g.at16;
 if(g.part16?.i!==g.i)g.part16={i:g.i,k:0,ids:g.single17?[at-g.base17]:cycle17(bank.length,at)};
 let part=g.part16,correct,locked=false;
 function show(){
  document.querySelectorAll(".hand9").forEach(el=>el.remove());
  let q=bank[part.ids[part.k]],opts=choices17(q,g);
  correct=opts.indexOf(q.right);
  b.dataset.kind=q.type;let label=prompts16[q.type],long=opts.some(t=>!t.startsWith('<')&&t.length>9);
  b.innerHTML='<div class="stage16"><div class="meter16">'+showCount17(g,q,part)+'</div><button data-t="cue" class="cue16" aria-label="'+tx9(lines17.learn)+'" onclick="repeat9()">'+context17(q)+'<strong class="'+(!q.cue.includes('<')&&q.cue.length>14?'sentence16':!q.cue.includes('<')&&q.cue.length>7?'mid16':'')+'">'+clue17(q)+'</strong></button><div class="choices16 '+(long?'long16':'')+'">'+opts.map((s,i)=>'<button data-v="'+i+'" class="answer16 '+(!s.includes('<')&&s.length>4?'word16':s.startsWith('RM')||s.includes(':')?'money16':'')+'">'+picture17(s)+'</button>').join('')+'</div></div>';
  g.current17=q;
  b.querySelectorAll('.answer16').forEach((el,i)=>{prepareAudio17(el,option17(q,opts[i]));showHelp17(q,opts[i],el)});
  let spoken=[label,...q.voice];
  if(q.type==='task17'&&q.voice.length)spoken=q.voice;
  c.ask(label,spoken);c.demo=()=>[b.querySelector('[data-v="'+correct+'"]')];
 }
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');b.querySelector('.cue16').classList.add('yay16');
  if(part.k+1===part.ids.length){saveCard17(g,g.current17);g.at16=at+1;c.good();return true}
  let next=()=>{if(c.alive()&&game===g&&g.part16===part){part.k++;locked=false;show()}};
  if(quality15)next();else{let t=praise15();ding9(true);reward15(t);clearTimeout(idle9);Promise.race([Promise.all([say9(t),new Promise(r=>setTimeout(r,480))]),new Promise(r=>setTimeout(r,2800))]).then(next,next)}
  return true
 }
 show();dnd9(b,{tap:check,drop:check})
};
