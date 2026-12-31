// Each itinerary is a combination of different learning cards, independent of button order.
const catalog16=MODS9.flatMap(m=>(m.games||[]).map(([id,ms,en,eng,min])=>({id,ms,en,min,cat:m.id}))).concat(KEEP9.map(id=>({id,cat:'lagi',min:games7[id].min,ms:games7[id].title.split('|')[0],en:games7[id].title.split('|')[1]})),[{id:'jig',cat:'puzzle',ms:'Cantum gambar',en:'Jigsaw',min:2}]);
const prompts16={
 sink:'Apa yang berlaku di dalam air?|What happens in water?',
 odd:'Yang mana berbeza?|Which one is different?',
 sky:'Pilih barang yang sesuai.|Pick the right item.',
 match:'Cari pasangan yang sama.|Find the match.',
 word:'Pilih gambar yang betul.|Choose the right picture.',
 name:'Pilih nama yang betul.|Choose the right name.',
 spell:'Huruf mana yang hilang?|Which letter is missing?',
 syl:'Lengkapkan suku kata.|Complete the word.',
 count:'Ada berapa semuanya?|How many are there?',
 add:'Berapakah jumlahnya?|What is the total?',
 sub:'Berapa yang tinggal?|How many are left?',
 share:'Bahagi sama rata. Setiap orang dapat berapa?|Share equally. How many each?',
 price:'Berapa perlu dibayar?|How much do we pay?',
 change:'Berapakah baki wang?|How much change?',
 time:'Pukul berapa sekarang?|What time is it?',
 before:'Nombor apa yang hilang?|Which number is missing?',
 who:'Siapa yang boleh membantu?|Who can help?',
 order:'Planet ke berapa dari Matahari?|Which position from the Sun?',
 pattern:'Apa yang seterusnya?|What comes next?',
 eyes:'Lihat bulatan. Bahagian mana?|Look at the circle. Which body part?',
 sound:'Haiwan mana yang berbunyi?|Which animal makes this sound?',
 shade:'Cari warna ini.|Find this colour.',
 letter:'Cari huruf ini.|Find this letter.',
 pack:'Masukkan ke dalam beg.|Put it in the bag.',
 shop:'Cari barang di pasar.|Find this at the market.',
 job:'Siapakah saya?|Who am I?',
 sort:'Cari bentuk yang sama.|Find the same shape.',
 travel:'Kita naik apa?|What do we ride?',
 large:'Yang mana lebih besar?|Which is larger?',
 paint:'Pilih warna untuk melukis.|Choose the paint colour.',
 listen:'Dengar dan pilih.|Listen and choose.',
};
const priorTexts16=texts9;texts9=()=>[...priorTexts16(),...Object.values(prompts16)];
function encourage16(){let t=take15('retry',RETRY9);reward15(t);say9(t)}
const tile16=n=>'<i class="scene16" style="background-position:'+n%4*100/3+'% '+Math.floor(n/4)*100/3+'%"></i>';
const seq16=n=>Array.from({length:n},(_,i)=>i);
const scene16=m=>({pack10:1,weather10:6,shop10:0,plant14:5,bus14:3,shift14:10,sock14:6,trip14:3,post14:4,feed:5,science:5,sense:8,times:4,division:2}[m.id]??{daily:2,abc:4,suku:15,num:1,fauna:5,warna:14,bentuk:7,badan:8,ride:9,makan:0,kerja:10,angkasa:11,sos:12,duit:13,jawi:15,puzzle:7}[m.cat]??7);
const hash16=id=>Array.from(id).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,19);
const uniq16=a=>a.filter((x,i)=>a.findIndex(y=>y.ms===x.ms||y.en===x.en||y.p===x.p)===i);
function bank16(m,a){
 let {id,cat}=m,b=[],young=a<5,scene=scene16(m);
 function card(type,cue,right,opts,voice=[],label='',code=''){
  b.push({type,cue,right,opts,voice,label,scene,key:code||JSON.stringify([type,cue,right])})
 }
 function number(type,cue,v,fmt=String){
  let os=[v,...[v+1,v-1,v+2,v-2].filter(n=>n>=0)].map(fmt);
  card(type,cue,os[0],os)
 }
 const image=x=>pic9(x.p),name=x=>tx9(nm9(x)),food=uniq16([...FRUIT9,...VEG9]),stuff=(...ids)=>ids.map(n=>imgs15[n]);
 function photos(list,type='word',reverse=false){
  let all=uniq16(list),pics=all.map(image),names=all.map(name);
  all.forEach((x,i)=>{
   if(type==='listen')card(type,'♫',pics[i],pics,[nm9(x)]);
   else if(type==='match'||a<=3&&type==='word')card('match',pics[i],pics[i],pics,[nm9(x)]);
   else if(reverse&&a>=6)card('name',pics[i],names[i],names);
   else card(type,names[i],pics[i],pics,[nm9(x)]);
  })
 }
 function count(list,n=young?3:6){
  for(let x of list)for(let i=1;i<=n;i++)number('count','<span class="pile16">'+image(x).repeat(i)+'</span>',i)
 }
 function patterns(list){
  for(let x of list)for(let y of list)if(x!==y)card('pattern','<span class="pile16">'+image(x)+image(y)+image(x)+' ?</span>',image(y),list.map(image))
 }
 const kit=stuff(25,26,27,28,2,40,6,7,43,74,85,57,20,8);
 const nature=stuff(1,15,16,17,18,19,20,21,22,23,24,65,67,68,69);
 const play=stuff(5,36,37,38,39,60,61,62,63,64,70,72,59,55,56);
 if(id==='pack10')photos(kit.slice(0,7),'pack'),count(kit.slice(0,6));
 else if(id==='weather10'||id==='science'||id==='plant14'||id==='sense'){
 let scenarios={
 weather10:[
 ['Hujan lebat. Apa perlu dipakai di luar?|Heavy rain. What should I wear outside?','🧥','🩱','👔'],
 ['Hujan. Apa yang boleh dibuka untuk berlindung?|It is raining. What can I open for shelter?','☂️','📖','🎁'],
 ['Panasnya! Apa yang melindungi kepala?|It is hot. What protects my head?',image(imgs15[6]),'👟','🧤'],
 ['Selepas bersukan, saya dahaga.|I am thirsty after sport.',image(imgs15[1]),image(imgs15[44]),image(imgs15[41])],
 ['Lihat langit selepas hujan. Cari jalur berwarna-warni.|Look for colourful stripes in the sky after rain.',image(imgs15[24]),image(imgs15[21]),image(imgs15[23])],
 ['Baju basah. Jemur ketika cuaca bagaimana?|Wet clothes. Which weather is best for drying them?',image(imgs15[20]),'⛈️','🌧️']],
 plant14:[
 ['Tanah kering. Siram dengan apa?|The soil is dry. What should we water it with?',image(imgs15[1]),'🧂','🧼'],
 ['Apa yang memberi cahaya kepada pokok pada waktu siang?|What gives plants light during the day?',image(imgs15[20]),'🪨','🌙'],
 ['Pilih alat untuk menggali tanah.|Find a tool for digging soil.','⛏️','✏️','🧹'],
 ['Di mana kita boleh menanam benih?|Where can we plant a seed?','🪴','📚','🛏️'],
 ['Apa yang boleh tumbuh daripada biji mangga?|What can grow from a mango seed?',image(imgs15[17]),'🍄','🌵'],
 ['Cari bahagian pokok yang biasanya hijau.|Find the part of a tree that is usually green.',image(imgs15[16]),'🪵','🌰']],
 sense:[
 ['Apa yang kita guna untuk melihat?|What do we use to see?',446,447,448],
 ['Apa yang kita guna untuk mendengar?|What do we use to hear?',447,448,449],
 ['Apa yang kita guna untuk menghidu?|What do we use to smell?',448,446,447],
 ['Sentuh kain dengan apa?|What do we touch cloth with?',449,447,446],
 ['Bagaimana kita mendengar bunyi gendang?|How do we hear a drum?',447,446,448],
 ['Bagaimana kita melihat pelangi?|How do we see a rainbow?',446,447,449]],
 science:[
 ['Apa yang mencair menjadi air?|What melts into water?',402,465,419],
 ['Apa yang kita lihat di langit pada waktu siang dan memberi haba?|What gives us heat in the daytime sky?',420,421,423],
 ['Apa yang menarik paku besi?|What attracts an iron nail?','🧲',416,426],
 ['Pilih benda hidup.|Find a living thing.',417,465,471],
 ['Cari sumber cahaya di rumah.|Find a source of light at home.',414,412,409],
 ['Apa yang boleh digunakan untuk melihat objek kecil dengan lebih jelas?|What helps us see small objects more clearly?','🔍',465,440]]
 }[id];
 for(let [q,...os] of scenarios){os=os.map(x=>typeof x==='number'?pic9(x):x);card('sky',tx9(q),os[0],os,[q])}
 photos(id==='sense'?stuff(45,46,47,48,49,75,78,79):id==='weather10'?stuff(20,21,22,23,24,6,1,74):nature,'word',id==='science')
 }
 else if(id==='shop10'||id==='recipe14')photos([...food,...stuff(40,41,42,43,44,3,4,95,98,99)],'shop');
 else if(id==='share10'||id==='box14'||id==='bus14'||id==='feed'){
  count(id==='bus14'?RIDES9.slice(0,10):food.slice(0,12));
  if(id==='share10'&&a>=7)for(let i=1;i<=5;i++)for(let j=2;j<=4;j++)number('share',i*j+' ÷ '+j,i)
 }
 else if(id==='jam')for(let h=1;h<=12;h++)number('time',clock9(h),h,n=>((n+11)%12+1)+':00');
 else if(cat==='duit'){
  let rm=n=>'RM'+n;
  if(id==='duitKenal'||a<5){
   let vals=[5,10,20,50,100,500,1000],fmt=n=>n<100?n+' sen':rm(n/100);
   for(let n of vals){card('match',money9(n),fmt(n),vals.map(fmt));card('match',fmt(n),money9(n),vals.map(money9))}
  }else{
   for(let i=1;i<=(a<7?5:15);i++)for(let j=1;j<=(a<7?5:12);j++){
    if(['change12','save14','cashier12'].includes(id))number('change',rm(i+j)+' − '+rm(i),j,rm);
    else number('price',rm(i)+' + '+rm(j),i+j,rm)
   }
  }
 }
 else if(['tambah','tolak','tambahBaris','lazim+','lazim-','calc','balance','times','division'].includes(id)){
  let mult=id==='times'||id==='division',N=mult?12:a<6?5:a<8?10:20;
  for(let i=1;i<=N;i++)for(let j=1;j<=N;j++){
   let x=id.startsWith('lazim')&&a>=7?i+10:i;
   if(id==='division')number('share',i*j+' ÷ '+j,i);
   else if(id==='times')number('add',x+' × '+j,x*j);
   else if(id==='tolak'||id==='lazim-'||id==='calc'&&j%2)number('sub',x+j+' − '+j,x);
   else if(id==='balance')number('before',x+' + ? = '+(x+j),j);
   else number('add',x+' + '+j,x+j)
  }
 }
 else if(cat==='num'){
  if(a<=4||id==='numKira')count(play);
  else if(['number15','numTren'].includes(id))for(let i=1;i<=(a<7?18:90);i++)number('before',i+'   ?   '+(i+2),i+1);
  else for(let i=1;i<=(a<7?15:40);i++)card('listen','♫',String(i),seq16(a<7?15:40).map(n=>String(n+1)),[num9(i)],'',String(i))
 }
 else if(id==='listen15')photos(listenBank15,'listen');
 else if(id==='eja'||id==='post14'){
  for(let x of spellList15(state.lang,a<7?1:4)){
   let w=x.w.toUpperCase();if(!/^[A-Z]+$/.test(w))continue;
   for(let i=0;i<w.length;i++)card('spell','<span class="spell16">'+image(x)+w.slice(0,i)+'_'+w.slice(i+1)+'</span>',w[i],Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ'),[state.lang==='ms'?x.w+'|':'|'+x.w])
  }
 }
 else if(cat==='abc'){
  let alphabet=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  for(let ch of alphabet)card('letter',ch,a<5?ch:ch.toLowerCase(),a<5?alphabet:alphabet.map(s=>s.toLowerCase()),['huruf '+ch+'|letter '+ch])
 }
 else if(cat==='suku'){
  for(let x of SUKU9)for(let k of ['a','b'])card('syl','<span class="spell16">'+image(x)+(k==='a'?'__ · '+x.b:x.a+' · __')+'</span>',x[k],SUKU9.map(y=>y[k]),[x.w+'|'])
 }
 else if(id==='faunaBunyi'){
  let sounds=ANIMALS9.filter(x=>BUNYI9[x.ms]);
  for(let x of sounds){card('sound','♫',image(x),sounds.map(image),['♪'+x.ms]);card('match',image(x),image(x),sounds.map(image),['♪'+x.ms])}
 }
 else if(cat==='fauna')photos(ANIMALS9,id==='faunaCantum'?'match':'word',id==='faunaPadan'||id==='animal14');
 else if(cat==='ride')photos(RIDES9,'travel',id==='rideTeka'||id==='ridePadan');
 else if(cat==='makan')photos(id==='buahKenal'?FRUIT9:id==='sayurKenal'?VEG9:food,'word',id==='makanAsing');
 else if(cat==='kerja'){
  if(a>=5&&['kerjaTeka','kerjaSiapa','shift14'].includes(id))JOBS9.forEach((x,i)=>card('job',tx9(CLUES9[i]),image(x),JOBS9.map(image),[CLUES9[i]]));
  else photos(JOBS9,'word',id==='kerjaPadan')
 }
 else if(cat==='sos')for(let x of SOS9)card('who',tx9(x.t),pic9(HELP9[x.k][1]),HELP9.map(y=>pic9(y[1])),[x.t]);
 else if(cat==='badan'||id==='sense'){
  for(let x of BODY9)if(a<6)card('word',name(x),body9(ring9(x)),BODY9.map(y=>body9(ring9(y))),[nm9(x)]);
  else card('eyes',body9(ring9(x)),name(x),BODY9.map(name))
 }
 else if(cat==='angkasa'){
  photos(PLANETS9,'listen');
  if(id==='planetSaiz'){for(let x of PLANETS9)for(let y of PLANETS9)if(x.d>y.d){
   let os=[image(x),image(y)];card('large',[name(x),name(y)].sort().join(' • '),os[0],os)
  }}
  else PLANETS9.forEach((x,i)=>a<5?card('match',image(x),image(x),PLANETS9.map(image)):number('order',image(x),i+1))
 }
 else if(cat==='warna'||cat==='bentuk'||id==='blocks'||id==='solid'){
  let paint=cat==='warna';
  let forms=SHAPES9.slice(0,a<5?5:12),paints=COLOURS9.slice(0,a<5?6:11);
  for(let x of forms)for(let y of paints){
   let fix=(x,y)=>shape9(x.s,y.c||y,'#22365466');
   if(paint)card('shade',fix(x,y),blob9(y.c),paints.map(z=>blob9(z.c)),[nm9(y)]);
   else card('sort',fix(x,y),fix(x,SHCOL9[0]),forms.map(z=>fix(z,SHCOL9[0])),[nm9(x)])
  }
 }
 else if(id==='old:jawi')for(let [g,ms,en] of D.jawi.items)card('letter',a<5?g:T(ms,en),g,D.jawi.items.map(x=>x[0]));
 else if(id==='world:doa'){
  for(let [g,ms,en] of D.doa.items){card('word',T(ms,en),g,D.doa.items.map(y=>y[0]),[ms+'|'+en]);card('name',g,T(ms,en),D.doa.items.map(y=>T(y[1],y[2])))}
  for(let [g,ms,en] of D.jawi.items.slice(0,6))card('letter',T(ms,en),g,D.jawi.items.map(x=>x[0]))
 }
 else if(id==='odd'){
 for(let x of play)for(let y of play)if(x!==y)card('odd','<span class="pile16">'+[image(x),image(y),image(x)].sort().join('')+'</span>',image(y),[image(x),image(y)])
 }
 else if(id==='pattern'||id==='maze')patterns(id==='maze'?RIDES9.slice(0,9):play);
 else if(id==='float'){
 let os=[T('Tenggelam','Sink'),T('Terapung','Float')];
 for(let [i,v] of [[65,0],[71,0],[35,0],[2,1],[16,1],[93,0],[55,1],[5,1]])card('sink',pic9(400+i),os[v],os);
 photos(stuff(65,71,35,2,16,93,55,5),'word',true)
 }
 else photos([...play,...kit,...nature],'match');
 return b
}
function choose16(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r)}
function plan16(n,index,seed){
 let k=1;while(k<=n&&choose16(n,k)<360)k++;
 if(k>n)throw Error('Bank too small '+n);
 let cap=choose16(n,k),step=Math.floor(cap*.61803399);
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 while(gcd(step,cap)!==1)step++;
 let r=(index*step+seed)%cap,ids=[];
 for(let i=0;k;i++){let ways=choose16(n-i-1,k-1);if(r<ways){ids.push(i);k--}else r-=ways}
 return ids
}
let menu16=false;
const originalHub16=hubPage,originalStart16=start9,progress16=new Map();
function pos16(id,val){
 let k='lga16.'+active+'.'+state.lang+'.'+id;
 if(!progress16.has(k)){
  let n=0;try{if(!quality15)n=Number(localStorage.getItem(k))}catch{}
  progress16.set(k,Number.isInteger(n)&&n>=0&&n<=360?n:0)
 }
 if(val!=null){progress16.set(k,val);try{if(!quality15)localStorage.setItem(k,String(val))}catch{}}
 return progress16.get(k)
}
function switch16(cat){menu16=cat;v9={mod:null,old:false,cat:null};hub();window.scrollTo?.(0,0)}
function tabs16(){return '<div class="tabs16"><button aria-pressed="'+!menu16+'" onclick="switch16(false)">'+T('Main biasa','Free play')+'</button><button aria-pressed="'+!!menu16+'" onclick="switch16(true)">★ '+T('Misi 360','360 missions')+'</button></div>'}
hubPage=function(){
 if(limitHit()||v9.old)return originalHub16();
 if(!menu16)return originalHub16().replace('<button class="guide9"',tabs16()+'<button class="guide9"');
 let root=menu16===true,m=root?null:mod9(menu16),list=catalog16.filter(x=>x.min<=age()),html='<div class="k9">'+bar9(root?'switch16(false)':'switch16(true)',root?T('Misi 360','360 missions'):T(m.ms,m.en))+tabs16();
 if(root)return html+'<div class="grid9">'+MODS9.filter(z=>list.some(x=>x.cat===z.id)).map(z=>'<button class="mod9 pick16" style="--c:'+z.c+'" onclick="switch16(\''+z.id+'\')">'+tile16(scene16(list.find(x=>x.cat===z.id)))+'<b>'+T(z.ms,z.en)+'</b></button>').join('')+'</div></div>';
 return html+'<div class="grid9">'+list.filter(x=>x.cat===m.id).map(x=>{
 let g=m.games?.find(y=>y[0]===x.id),icon=g?gicon9(g,m):x.id==='jig'?tile16(7):art7(games7[x.id].img);
 return '<button class="mod9 game9" style="--c:'+m.c+'" onclick="begin16(\''+x.id+'\')">'+icon+'<b>'+T(x.ms,x.en)+'</b><small class="score16">'+pos16(x.id)+' / 360</small></button>'
 }).join('')+'</div></div>'
};
start9=function(id){return menu16&&game?.eng==='quest16'?begin16(id):originalStart16(id)};
const oldHome16=home;home=function(){menu16=false;oldHome16()};
function begin16(id){
 let m=catalog16.find(x=>x.id===id);if(!m||age()<m.min||limitHit())return hub();
 let at=pos16(id);if(at===360){
  if(!confirm(T('Syabas! Semua 360 misi selesai. Main semula dari awal?','Well done! All 360 missions complete. Play again from the start?')))return;
  at=pos16(id,0)
 }
 flushTime();if(!quality15)menu16=m.cat;
 v9.mod=m.cat;screen='activity';moduleKey=mod9(m.cat).d||'quiz';
 game={mode:'k9',id,eng:'quest16',title:nm9(m),host:mod9(m.cat).host||5,c:mod9(m.cat).c,n:Math.min(qn9(),360-at),i:0,ok:0,used:[],finished:false,meta16:m,lang16:state.lang,at16:at,bank16:bank16(m,age())};
 render();window.scrollTo?.(0,0)
}
ENG9.quest16=function(b,c,g){
 if(g.lang16!==state.lang){
  if(pos16(g.id)>=360){g.finished=true;return render()}
  g.lang16=state.lang;g.at16=pos16(g.id);g.bank16=bank16(g.meta16,age());g.n=Math.min(g.n,g.i+360-g.at16);g.part16=null
 }
 let bank=g.bank16,at=g.at16;
 if(g.part16?.i!==g.i)g.part16={i:g.i,k:0,ids:mix9(plan16(bank.length,at,hash16(g.id)))};
 let part=g.part16,correct,locked=false;
 function show(){
  let q=bank[part.ids[part.k]],opts=mix9([q.right,...mix9([...new Set(q.opts)].filter(z=>z!==q.right)).slice(0,age()<5?1:2)]);
  correct=opts.indexOf(q.right);
  let label=prompts16[q.type],long=opts.some(t=>!t.startsWith('<')&&t.length>9);
  b.innerHTML='<div class="stage16"><div class="meter16">'+T('Misi','Mission')+' '+(at+1)+' / 360 <span>'+part.ids.map((_,i)=>i<part.k?'★':i===part.k?'●':'○').join(' ')+'</span></div><button data-t="cue" class="cue16" onclick="repeat9()">'+tile16(q.scene)+'<strong class="'+(!q.cue.includes('<')&&q.cue.length>14?'sentence16':!q.cue.includes('<')&&q.cue.length>7?'mid16':'')+'">'+q.cue+'</strong></button><div class="choices16 '+(long?'long16':'')+'">'+opts.map((s,i)=>'<button data-v="'+i+'" class="answer16 '+(!s.includes('<')&&s.length>4?'word16':s.startsWith('RM')||s.includes(':')?'money16':'')+'">'+s+'</button>').join('')+'</div></div>';
  c.ask(label,[label,...q.voice]);c.demo=()=>[b.querySelector('[data-v="'+correct+'"]')];
 }
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');b.querySelector('.scene16').classList.add('yay16');
  if(part.k+1===part.ids.length){g.at16=pos16(g.id,at+1);c.good();return true}
  let next=()=>{if(c.alive()&&game===g&&g.part16===part){part.k++;locked=false;show()}};
  if(quality15)next();else{let t=praise15();ding9(true);reward15(t);clearTimeout(idle9);Promise.all([say9(t),new Promise(r=>setTimeout(r,480))]).then(next,next)}
  return true
 }
 show();dnd9(b,{tap:check,drop:check})
};
