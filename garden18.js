// Picture reasoning and everyday tasks. The card identity never includes answer order.
(()=>{
const previous18=bank16,labels=
[
 "Haiwan mana yang lebih banyak kaki?|Which animal has more legs?",
 "Yang mana satu benda hidup?|Which one is a living thing?",
 "Pilih haiwan yang hidup di laut.|Which animal lives in the sea?",
 "Pilih haiwan yang ada sayap.|Which animal has wings?",
 "Yang mana lebih banyak?|Which has more?",
 "Kira yang ini sahaja.|Count only these.",
 "Buah mana lebih murah?|Which fruit costs less?",
 "Beli kedua-duanya. Berapa baki wang?|Buy both. How much change?",
 "Bayar dengan|Pay with",
 "Jumlahnya berapa sen?|How many sen in all?",
 "Kira ikut pola. Apa nombor seterusnya?|Follow the pattern. Which number comes next?",
 "Berapakah jumlah roda?|How many wheels in all?",
 "Berapakah jumlah kaki?|How many legs in all?",
 "Berapakah jumlah harga?|How much altogether?",
 "Naik bas|Get on the bus",
 "Turun bas|Get off the bus",
 "Berapa orang dalam bas sekarang?|How many people are on the bus now?",
 "Mula-mula|At first",
 "Pilih makanan untuk bekal.|Choose food for your lunch box.",
 "Barang mana kita guna untuk menulis?|Which one do we use for writing?",
 "Yang mana kita pakai?|Which one do we wear?",
 "Mana satu boleh dimakan?|Which one can we eat?",
 "Cari benda yang lebih sedikit.|Which has fewer?",
 "Kira semua buah.|Count all the fruit.",
 "Berapa stoking untuk semua pasangan ini?|How many socks in these pairs?",
 "Berapa biji buah yang tinggal?|How many fruits are left?",
 "Di dalam bakul|In the basket",
 "Diberi kepada kawan|Given to a friend",
 "Berapakah beza harga?|What is the price difference?",
 "Berapa orang boleh dapat satu setiap seorang?|How many people can have one each?",
 "Pilih haiwan yang biasanya bertelur.|Which animal normally lays eggs?",
 "Cari huruf akhir.|Find the last letter.",
 "Buah mana yang perlu kita beli?|Which fruit should we buy?",
 "Simpan setiap hari.|Save each day.",
 "Bilangan hari|Number of days",
 "Berapa jumlah simpanan?|How much have we saved?",
 "berapa|how many",
 "sen|sen",
 "darab|times",
 "ringgit|ringgit",
 "dan|and",
 "tambah|plus",
 "tolak|minus"
]
;
labels.forEach((s,i)=>{prompts16['q18n'+i]=s});
const it=new Map([...imgs15,...ANIMALS9,...FRUIT9,...VEG9,...RIDES9].map(x=>[x.p,x]));
const word=i=>nm9(it.get(i)),pic=n=>pic9(n);
const food=[18,17,16,19,21,47,173,20,171,172,170,22,158],snack=[441,17,18,497,442,443,499,20,16,47,158];
const matrix=(v,w)=>v.flatMap(i=>w.map(j=>[i,j]));
const pairs=xs=>xs.flatMap((x,i)=>xs.slice(i+1).map(y=>[x,y]));
const strip=(...cols)=>'<span class="q18strip" style="display:flex;align-items:center;justify-content:center;gap:clamp(4px,2vw,14px);width:100%;line-height:1.14;font-size:clamp(19px,5.5vw,34px)">'+cols.join('')+'</span>';
const tray=(id,t='',d=0)=>'<span class="q18tray" style="display:grid;justify-items:center;gap:3px;max-width:45%;padding:4px;border-radius:15px;background:'+(d?'#eaf4ff':'#fff6db')+'">'+pic(id).replace('style="','style="width:min(24vw,13vh,140px);height:min(24vw,13vh,140px);display:block;')+(t?'<b style="font-size:inherit;white-space:nowrap">'+t+'</b>':'')+'</span>';
const pile=(id,n,color=0)=>'<span style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px;border-radius:15px;padding:4px;background:'+(color?'#eaf5ff':'#fff6db')+';width:45%">'+pic(id).replace('style="','style="width:min(13vw,8vh,72px);height:min(13vw,8vh,72px);display:block;').repeat(n)+'</span>';
const alternate=(x,y)=>((Math.imul(x,31)^Math.imul(y,43))>>>1)%2;
const money=n=>[num9(n),labels[39]];
bank16=function(m,a){
 let b=previous18(m,a),{id}=m,scene=scene16(m);
 const add=(n,tag,cue,right,opts,voice)=>{
  const key='life18/'+n+'/'+tag;
  b.push({type:'q18n'+n,key,semanticKey:key,cue,voice,right,opts,scene,label:''})
 };
 const num=(n,tag,cue,answer,voice,fmt=String,max=100)=>{
  const values=[0,-1,1,-2,2,-3,3].map(d=>answer+d*(n===9?5:1)).filter(x=>x>=0&&x<=max);
  add(n,tag,cue,fmt(answer),values.map(fmt),voice)
 };
 function choose(n,x,y){
  const [l,r]=alternate(x,y)?[x,y]:[y,x];
  add(n,x+'_'+y,strip(tray(l),tray(r,'',1)),pic(x),[pic(l),pic(r)],[word(l),labels[40],word(r)])
 }
 if(id==='science'){
  const legs=[[131,0,3,1,2],[43,49,64,77,70,139,141,138,142],[8,9,12,13,66,67,4,5,48,6,7,68,51,128,10],[34,15,133,134,136,137]];
  // Sea turtles have flippers, so omit them from the leg counts.
  const classes=legs.slice(0,a<7?3:4).map(xs=>xs.filter(n=>n!==51));
  for(let i=1;i<classes.length;i++)for(let j=0;j<i;j++)for(let [x,y] of matrix(classes[i],classes[j]))choose(0,x,y);
  for(const [x,y] of matrix([15,8,4,48,13,5,12,34,9,417,415,418],[405,429,426,428,432,435,456,465,487,431,455,489]))choose(1,x,y);
 }
 if(id==='animal14'||id==='faunaCari'||id==='faunaPadan'){
  const land=[5,4,48,69,71,76,78,11,7,6,79,145,146,13,66,67,128,8,9,12];
  if(id==='animal14')for(let [x,y] of matrix([1,2,3,72,74,75,51],land))choose(2,x,y);
  if(id==='faunaCari')for(let [x,y] of matrix([43,49,64,77,70,140,139,141,34,15,137,142],land.slice(0,a<=3?8:20)))choose(3,x,y);
  if(id==='faunaPadan')for(let [x,y] of matrix([43,49,64,77,70,140,139,141,138,142,68,51,15,34],land))choose(30,x,y);
 }
 if(id==='pack10'||id==='recipe14'){
  if(id==='pack10'){
   for(let [x,y] of matrix(snack,[425,426,427,428,407,408,406,481,485]))choose(18,x,y);
   for(let [x,y] of matrix([426,427],[441,17,18,431,432,438,445,408,406,480]))choose(19,x,y);
   for(let [x,y] of matrix([408,406,480,481,482,483,484],[441,17,18,431,432,438,426,425,428]))choose(20,x,y)
  }else for(let [x,y] of matrix([...snack,95,161,21,19,171,172,173,22,170],[429,430,431,432,434,433,428,414,435,426,425,488]))choose(21,x,y)
 }
 if(['shop10','box14','numKira','tambah'].includes(id)){
  // Two visibly different groups, with one unambiguous comparison, target or sum.
  const items=id==='box14'?snack:food;
  for(const [x,y] of pairs(items)){
   const cap=a<4?2:a===4?3:4;
   for(let i=1;i<=cap;i++)for(let j=1;j<=cap;j++){
    if(i===j||i+j>Math.min(7,a+1))continue;
    const code=(x*11+y*7+i*5+j*3)%4;
    if((id==='box14'||id==='numKira')&&code>1)continue;
    const tag=x+'.'+i+'-'+y+'.'+j;
    const cue=strip(pile(x,i),id==='tambah'?'+':'',pile(y,j,1));
    if(id==='shop10'){
     const more=(x+y+i+j)%2===0||a<5;
     add(more?4:22,tag,cue,pic((i>j)===more?x:y),[pic(x),pic(y)],[word(x),labels[40],word(y)])
    }else if(id==='tambah'){
     if(i>j||code>1)continue;
     num(23,tag,cue,i+j,[num9(i),word(x),labels[41],num9(j),word(y)])
    }else{
     const target=(x+3*y+i+j)%2===0?x:y;
     const targetCue='<span style="display:grid;justify-items:center;width:100%;gap:5px"><span style="display:flex;align-items:center;gap:5px;background:#fff;border:2px solid #10786e;border-radius:15px;padding:1px 9px;font-size:clamp(20px,5vw,34px)">'+pic(target).replace('style="','style="width:min(11vw,6.5vh,56px);height:min(11vw,6.5vh,56px);display:block;')+'<b>'+esc(tx9(word(target)))+' = ?</b></span>'+cue+'</span>';
     num(5,tag,targetCue,target===x?i:j,[word(target)],String,cap)
    }
   }
  }
 }
 if(id==='cashier12'||id==='duitBayar'||id==='balance'){
  // Prices in ringgit per displayed item, never a live price quote.
  for(const [x,y] of pairs(food)){
   const cap=a<=6?5:a===7?9:12;
   for(let i=1;i<=cap;i++){
    let j=1+(x*13+y*7+i*3)%cap;
    if(i===j||a<=6&&i+j>10)continue;
    const cue=strip(tray(x,'RM'+i),id==='duitBayar'?'+':'',tray(y,'RM'+j,1));
    const v=[word(x),...money(i),word(y),...money(j)];
    const tag=x+'.'+i+'-'+y+'.'+j;
    if(id==='cashier12')add(6,tag,cue,pic(i<j?x:y),[pic(x),pic(y)],v);
    else num(id==='balance'?28:13,tag,cue,id==='balance'?Math.abs(i-j):i+j,v,n=>'RM'+n)
   }
  }
 }
 if(id==='change12'){
  for(let total of a===7?[10,20]:[10,20,50])for(let i=1;i<=Math.min(12,total-1);i++)for(let j=i;i+j<total&&j<=18;j++){
   const x=food[i%food.length],y=food[(i+1+(j%(food.length-1)))%food.length];
   let cue='<span style="width:100%;font-size:clamp(19px,5vw,30px)">'+tx9(labels[8])+' RM'+total+strip(tray(x,'RM'+i),'+',tray(y,'RM'+j,1))+'</span>';
   num(7,total+'-'+i+'-'+j,cue,total-i-j,[labels[8],...money(total),...money(i),labels[40],...money(j)],n=>'RM'+n,total)
  }
 }
 if(id==='save14'){
  for(let i of [5,10,20,50])for(let j=i;j<=50;j+=5)if([5,10,20,50].includes(j)&&i+j<=100){
   num(9,'coins'+i+'-'+j,i+' sen + '+j+' sen',i+j,[num9(i),labels[37],labels[41],num9(j),labels[37]],n=>n+' sen',100)
  }
  if(a>=7)for(let days=2;days<=(a===7?5:14);days++)for(let rate=1;rate<=5;rate++){
   let cue='<span style="font-size:clamp(19px,5vw,30px)">'+tx9(labels[33])+' RM'+rate+'<br>'+tx9(labels[34])+' '+days+'</span>';
   num(35,days+'x'+rate,cue,days*rate,[labels[33],...money(rate),labels[34],num9(days)],n=>'RM'+n)
  }
 }
 if((id==='numTren'||id==='number15')&&a>=5){
  let max=a===5?10:a===6?20:a===7?50:100;
  for(let step of a<7?[2,5]:a===7?[2,5,10]:[2,3,4,5,6,7,8,9,10]){
   for(let n=0;n+step*3<=max;n++){
    if(id==='numTren'&&a<8&&n%step)continue;
    let row=Array.from({length:4},(_,i)=>n+step*i);
    if(id==='number15'&&a>=7)row.reverse();
    let [x,y,z,w]=row;
    num(10,row.join('.'),'<span style="font-size:clamp(19px,5.2vw,34px);word-spacing:.24em">'+x+' '+y+' '+z+' ?</span>',w,[num9(x),num9(y),num9(z)],String,max)
   }
  }
 }
 if(id==='bus14'){
  if(a<=7)for(let n=1;n<=(a<=5?6:a===6?10:20);n++)for(let k=1;n+k<=(a<=5?7:a===6?10:20);k++){
   let cue=strip(tray(63,String(n)), '+',String(k));
   num(16,n+'+'+k,cue,n+k,[labels[17],num9(n),labels[14],num9(k)])
  }
  if(a>=7)for(let n=3;n<=(a===7?12:26);n++)for(let off=1;off<=Math.min(8,n);off++)for(let on=1;on<=6;on++){
   if(on===off||n-off+on>30)continue;
   let cue='<span class="spell16">'+pic(63)+n+' − '+off+' + '+on+'</span>';
   num(16,n+'-'+off+'+'+on,cue,n-off+on,[labels[17],num9(n),labels[15],num9(off),labels[14],num9(on)])
  }
 }
 if(id==='times'){
  const sizes=[[24,2],[148,2],[25,4],[26,4],[43,2],[49,2],[64,2],[142,2],[13,4],[4,4],[5,4],[6,4],[8,4],[9,4],[12,4],[66,4],[15,6],[34,6],[133,6],[134,6]];
  for(let [animal,size] of sizes)for(let n=2;n<=12;n++){
   num(animal===24||animal===148||animal===25||animal===26?11:12,animal+'-'+n,strip(tray(animal),'× '+n),size*n,[word(animal),labels[38],num9(n)])
  }
 }
 return b
};
})();

;
// Put the same familiar Malaysian Malay on the board and on the speaker.
// Only change the Malay half: existing recorded English remains addressable.
function normalizeMalay18(input){
 let s=String(input??'').trim();
 if(!s||s.startsWith('♪'))return s;
 const say=n=>{
  if(n<100)return numMs9(n);
  if(n<1000)return (n<200?'seratus':say(Math.trunc(n/100))+' ratus')+(n%100?' '+say(n%100):'');
  if(n<1000000)return (n<2000?'seribu':say(Math.trunc(n/1000))+' ribu')+(n%1000?' '+say(n%1000):'');
  return String(n).split('').map(d=>numMs9(+d)).join(' ')
 };
 s=s.replace(/\bRM\s*(\d{1,6})(?:[.,](\d\d?))?\b/gi,(_,r,c)=>{
  let sen=Number((c||'').padEnd(2,'0'));
  return [(+r||!sen)?say(+r)+' ringgit':'',sen?say(sen)+' sen':''].filter(Boolean).join(' ')
 });
 return s.replace(/\b(Wira|talian|hubungi|telefon|dail|nombor kecemasan)\s+999\b/gi,'$1 sembilan sembilan sembilan')
  .replace(/\bNombor 123\b/gi,'Nombor satu, dua, tiga')
  .replace(/\b([0-9]|1[0-2]):([0-5]\d)\b/g,(_,h,m)=>say(+h)+(+m?' '+say(+m)+' minit':''))
  .replace(/\b3D\b/g,'tiga dimensi').replace(/\b(ABC|LRT|MRT|BM)\b/g,a=>a.split('').join(' '))
  .replace(/\bRM\b/g,'ringgit').replace(/\b(\d+)\s*sen\b/gi,(_,v)=>say(+v)+' sen')
  .replace(/(\d)\s*([+−×÷=\-])\s*(?=\d)/g,(_,a,op)=>a+' '+({'+':'tambah','−':'tolak','-':'tolak','×':'darab','÷':'bahagi','=':'sama dengan'})[op]+' ')
  .replace(/\b\d+\b/g,n=>say(Number(n))).replace(/\s+/g,' ').trim()
}
(()=>{
 const rewrite=(s,bm)=>s.includes('|')?bm+s.slice(s.indexOf('|')):bm;
 const update=(group,newText)=>{for(const [key,bm] of Object.entries(newText))if(typeof group[key]==='string')group[key]=rewrite(group[key],bm)};
 update(U9,{
  bunyi:'Dengar. Bunyi haiwan apa?',mod:'Pilih gambar yang kamu suka.',card:'Sentuh gambar untuk dengar.',
  gather:'Sentuh semua buah yang sama.',line:'Sambungkan pasangan yang betul.',
  train:'Seret kotak ke gerabak kosong.',bridge:'Siapkan titi. Bantu Belang pulang.',
  trace:'Ikut anak panah dengan jari.',traceNext:'Bagus! Ikut garisan seterusnya.',spell:'Dengar. Susun huruf.',
  syl:'Seret suku kata yang betul.',count:'Kira gambar. Pilih nombor.',
  fplus:'Sentuh buah. Isi kedua-dua pinggan.',fminus:'Sentuh buah untuk isi bakul.',
  howmany:'Ada berapa semuanya?',rows:'Kira buah. Seret jawapan ke kotak.',
  ones:'Mula di sebelah kanan, tempat sa.',tens:'Sekarang, tempat puluh.',carry:'Bawa satu ke tempat puluh.',borrow:'Pinjam satu daripada tempat puluh.',
  half:'Cantumkan dua bahagian haiwan.',pairs:'Cari dua selipar yang sama.',
  jars:'Padankan warna minuman dengan balang.',swap:'Tukar tempat wau. Ikut warna di bawah.',
  label:'Padankan nama dengan anggota badan.',sortRide:'Seret ke darat, udara atau air.',sortFood:'Buah atau sayur? Seret ke bakul.',
  word:'Lihat gambar. Pilih perkataan.',riddle:'Dengar. Siapakah saya?',
  colour:'Pilih warna. Sentuh gambar.',jig:'Seret kepingan ke tempatnya.',
  planet:'Sentuh planet untuk dengar cerita.',scale:'Pilih planet. Bandingkan saiznya dengan Matahari.',
  order:'Pilih planet yang paling dekat dengan Matahari dahulu.',
  call:'Jika berlaku kecemasan, telefon sembilan sembilan sembilan.',
  pay:'Seret duit ke kaunter.',tooMuch:'Duit terlebih. Cuba nilai yang lebih kecil.',
  read:'Dengar cerita. Sentuh perkataan untuk dengar lagi.',
  musicOn:'Muzik dihidupkan.',voiceOn:'Suara dihidupkan.'
 });
 update(prompts16,{
  odd:'Yang mana satu berbeza?',match:'Cari yang sama.',word:'Pilih gambar yang betul.',
  spell:'Huruf apa yang hilang?',syl:'Pilih suku kata yang hilang.',
  add:'Berapa jumlahnya?',share:'Kongsi sama rata. Seorang dapat berapa?',
  price:'Berapa harganya?',change:'Berapa baki duit?',time:'Pukul berapa?',
  before:'Cari nombor yang hilang.',who:'Siapa yang boleh bantu?',pattern:'Apa pula selepas ini?',
  eyes:'Bahagian badan mana yang dibulatkan?',sound:'Bunyi haiwan apa?',shade:'Cari warna yang sama.',
  pack:'Cari barang untuk beg kamu.',shop:'Cari barang ini di pasar.',job:'Siapakah saya?',
  travel:'Cari kenderaan ini.',large:'Yang mana lebih besar?',task17:'Pilih jawapan yang betul.',
  locate17:'Di darat, di udara atau di air?',group17:'Buah atau sayur?',half17:'Cari gambar penuh.',
  feed17:'Pilih makanan ini.',cook17:'Cari barang ini di dapur.',
  route17:'Ikut anak panah.',road17:'Pilih kenderaan yang betul.',tools17:'Siapa guna alat ini?',
  room17:'Pilih barang untuk ke sekolah.',missing17:'Selepas ini, huruf apa?',
  save17:'Berapa lagi perlu ditabung?',bus17:'Berapa orang masih di dalam bas?',
  tower17:'Ada berapa bongkah?',product17:'Berapa hasil darabnya?',clock17:'Dengar. Pilih jam yang betul.',
  solid17:'Cari bentuk yang sama.',colour17:'Padankan warna.',count17:'Kira gambar yang sama.',
  rm17:'Cari nilai yang sama.',syllableStart17:'Pilih suku kata pertama.',syllableEnd17:'Pilih suku kata terakhir.',
  after17:'Nombor apa selepas ini?',before17:'Nombor apa sebelum ini?'
 });
 update(OLDSAY9,{maze:'Kutip semua bintang. Bawa Belang pulang.',jawi:'Sentuh Dengar. Kemudian, sentuh Seterusnya.'});
 update(lines17,{tap:'Pilih permainan. Tekan lama untuk dengar namanya.',change:'Pilih kawan kamu.',learn:'Dengar. Sentuh atau seret jawapan.'});
 update(RETRY9,{1:'Hampir betul. Jom cuba lagi!',3:'Bagus, kamu dah cuba! Jom cuba lagi.'});
 update(FIN9,{0:'Tahniah! Kamu berjaya!',1:'Hebat! Kamu memang juara!'});
 const greeting={abc:'Jom belajar huruf!',suku:'Jom baca suku kata!',num:'Jom kira sama-sama!',fauna:'Jom kenal haiwan!',ride:'Jom kenal kenderaan!',sos:'Jika ada kecemasan, minta bantuan orang dewasa. Telefon sembilan sembilan sembilan.'};
 for(let m of MODS9)if(greeting[m.id])m.hi=rewrite(m.hi,greeting[m.id]);
 const simple={
  'Pecahkan belon mengikut warna.':'Pecahkan belon warna ini.',
  'Tukar tempat tin cat supaya sepadan dengan baju.':'Padankan tin cat dengan warna baju.',
  'Isi setiap bekas. Kemudian kira semuanya.':'Isi bekas. Kira semuanya.',
  'Turunkan penumpang di hentian ini. Berapa yang tinggal?':'Turunkan penumpang. Berapa yang tinggal?',
  'Pilih kenderaan yang sesuai di sini.':'Pilih kenderaan yang sesuai.',
  'Masukkan bahan mengikut urutan gambar.':'Masukkan bahan mengikut gambar.',
  'Pilih makanan yang sesuai untuk haiwan ini.':'Haiwan ini makan apa?',
  'Hantar huruf kecil ke peti huruf besar yang sepadan.':'Padankan huruf kecil dengan huruf besar.',
  'Masukkan bentuk ke ruang yang sepadan.':'Masukkan bentuk ke ruangnya.',
  'Dengar petunjuk dan pilih planet untuk mendarat.':'Dengar petunjuk. Pilih planet.',
  'Simpan wang sehingga cukup untuk membeli barang ini.':'Masukkan duit sehingga cukup.',
  'Hujan! Apa yang boleh mengelakkan kamu daripada basah?':'Hujan! Apa yang boleh melindungi kamu?',
  'Panas! Apa yang boleh melindungi kamu daripada matahari?':'Panas! Apa yang melindungi kamu daripada matahari?',
  'Isi bakul ikut senarai beli-belah.':'Isi bakul mengikut gambar.',
  'Pelanggan sudah bayar. Pulangkan baki.':'Pulangkan baki duit.',
  'Ambil buah mengikut jumlah yang ditunjukkan.':'Beri monyet buah mengikut nombor.',
  'Kita menyentuh kain dengan apa?':'Sentuh kain dengan apa?',
  'Apa yang kita gunakan untuk melihat?':'Kita lihat dengan apa?',
  'Apa yang kita gunakan untuk mendengar?':'Kita dengar dengan apa?',
  'Apa yang kita gunakan untuk menghidu?':'Kita hidu dengan apa?'
 };
 const plain=s=>{
  if(Array.isArray(s))return s.map(plain);
  if(typeof s!=='string')return s;
  let v=simple[s.split('|')[0]];return v?rewrite(s,v):s
 };
 // These games keep their own instruction strings inside closures.
 for(let id of ['adventure14','daily','counter']){
  let original=ENG9[id];if(!original)continue;
  ENG9[id]=function(b,c,g){
   const ask=c.ask;
   c.ask=function(txt,voice){return ask.call(this,plain(txt),plain(voice))};
   return original.call(this,b,c,g)
  }
 }
 const priorQuestion=question7;
 question7=function(a){let q=priorQuestion(a);if(q?.prompt)q.prompt=plain(q.prompt);return q};
 const speakYati=sayYati9,speakPhone=tts9;
 sayYati9=function(t,opt,tok){return speakYati(normalizeMalay18(t),opt,tok)};
 tts9=function(l,t,v,opt){return speakPhone(l,l==='ms'?normalizeMalay18(t):t,v,opt)};
})();

;
// The selected voice may use a local Malaysian system voice. Other locales never stand in for BM.
msVoice9=function(){
 if(!('speechSynthesis' in window))return null;
 const local=speechSynthesis.getVoices().filter(v=>v.localService&&/^(ms|msa|zsm)[-_]MY$/i.test(v.lang));
 return local.find(v=>/enhanced|premium|neural/i.test(v.name))||local[0]||null
};
const guru18={"Nak dengar? Tekan lama.": [0, 15164, 2160], "Cari yang sama.": [15164, 17516, 2496], "Kira satu-satu.": [32680, 15164, 2160], "Yang mana betul?": [47844, 15164, 2160], "Cuba sekali lagi, ya.": [63008, 15164, 2160], "Tak apa. Cuba lagi.": [78172, 15164, 2160], "Bagus!": [93336, 7772, 1104], "Syabas! Pandainya kamu!": [101108, 21380, 3048], "Wah, tepat sekali!": [122488, 15164, 2160], "Tahniah! Teruskan!": [137652, 15164, 2160], "Betul! Hebat!": [152816, 15164, 2160], "Bagus sekali!": [167980, 15164, 2160], "Jom cuba yang lain.": [183144, 15164, 2160]};
(()=>{
 let pack;
 const getAudio=()=>pack||=(fetch('./guru18.bin').then(r=>{if(!r.ok)throw Error('speech');return r.arrayBuffer()}).catch(()=>{pack=null;return null}));
 const fallback=sayYati9;
 sayYati9=async function(t,opt,tok){
  const clip=guru18[t];if(!Array.isArray(clip))return fallback(t,opt,tok);
  const data=await getAudio();if(tok!==voiceTok9)return true;
  const [a,n,ms]=clip;
  if(data&&await playBuffer11(data.slice(a,a+n),'audio/mpeg',ms,opt,tok))return true;
  return tok!==voiceTok9||fallback(t,opt,tok)
 };
 function bm(a,k,s){a[k]=s+'|'+a[k].split('|')[1]}
 bm(PRAISE9,5,'Bagus!');bm(RETRY9,0,'Cuba sekali lagi, ya.');bm(RETRY9,2,'Tak apa. Cuba lagi.');
 bm(lines17,'tap','Nak dengar? Tekan lama.');
 bm(prompts16,'task17','Yang mana betul?');
 bm(prompts16,'count','Kira satu-satu.');
 warm15=async function(m){
  if(quality15||!voiceOn9())return;
  await getAudio();
  for(const x of [...PRAISE9,...RETRY9]){
   if(document.hidden||talk9||screen==='activity'||!voiceOn9())break;
   let t=x.split('|')[0];
   if(guru18[t]||yatiMem9.has(t))continue;
   let q=await cache15(t,()=>m.speak(t));
   if(!yatiMem9.has(t))yatiMem9.set(t,[URL.createObjectURL(q.blob),q.ms])
  }
 };
})();
const worlds18=['daily','abc','suku','num','fauna','warna','bentuk','badan','ride','makan','kerja','warnai','angkasa','puzzle','sos','duit','cerita','jawi','lagi'];
function toy18(id){
 let n=worlds18.indexOf(id);if(n<0)n=19;
 return '<i aria-hidden="true" class="toy18" style="background-position:'+n%5*25+'% '+Math.floor(n/5)*100/3+'%"></i>'
}
const lobby18=hubPage;
hubPage=function(){
 let h=lobby18();
 if(!selecting17&&menu16===true&&!v9.old){
  for(const id of worlds18){
   let start=h.indexOf("('"+id+"')"+'">');
   if(start<0)continue;
   let pos=h.indexOf('<i class="scene16"',start),end=h.indexOf('</i>',pos);
   if(pos>=0&&end>pos&&pos<h.indexOf('</button>',start))h=h.slice(0,pos)+toy18(id)+h.slice(end+4)
  }
 }
 return h
};
profilePage=function(){
 let html=profileBefore17();
 return html.replace(/<div class="welcome-copy">.*?<div class="hero-mascot">/,'<div class="welcome-copy"><span class="welcome-kicker">LITTLE GENIUS ACADEMY</span><h1>'+T('Jom main!','Let’s play!')+'</h1><p>'+T('Pilih gambar kamu.','Pick your picture.')+'</p></div><div class="hero-mascot">')
 .replace(T('Siapa nak belajar?','Who’s learning today?'),T('Siapa nak main?','Who’s playing?'))
};
const active18=activityPage;
activityPage=function(){
 let h=active18();
 if(!game||game.mode!=='k9'||game.finished)return h;
 h=h.replace('<i>🔊</i>','<i class="play18" aria-hidden="true">'+vIcon9()+'</i>');
 if(game.eng==='quest16')h=h.replace('k9 play9','k9 play9 quest18').replace(/<div class="dots9">.*?<\/div>/,'');
 return h
};
const progress18=showCount17;
showCount17=function(g,q,part){
 if(!g.single17)return progress18(g,q,part);
 let steps=Array.from({length:g.n},(_,i)=>'<i class="'+(i<g.i?'done18':i===g.i?'now18':'')+'"></i>').join('');
 return '<b>'+T('Soalan ','Question ')+(g.i+1)+' / '+g.n+'</b><span class="track18" aria-hidden="true">'+steps+'</span>'
};
const play18=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const ask=c.ask;
 c.ask=function(label,voice){
  const q=g.current17,box=b.querySelector('.cue16'),answers=b.querySelector('.choices16');
  let opts=[...answers.children];
  if(opts.every(el=>!el.firstElementChild)&&opts.some(el=>el.textContent.length>5)&&opts.length===3)answers.classList.add('long16');
  let groups=q.type==='count'?box.querySelectorAll('.pile16'):['q18n4','q18n5','q18n22','q18n23'].includes(q.type)?box.querySelectorAll('.q18strip > span'):[];
   for(const group of groups){
   let n=0;
   for(const item of group.querySelectorAll('.pic9')){
    item.classList.add('count18');
    item.onclick=e=>{
     e.stopPropagation();
     if(busy9||!c.alive())return;
     if(!item.dataset.number)item.dataset.number=++n;
     item.classList.add('marked18');
     say9(num9(+item.dataset.number));wait9()
    }
   }
  }
  ask.call(this,label,voice)
 };
 play18(b,c,g)
};

const choose18=choose;
choose=function(i){choose18(i);if(screen==='hub')window.scrollTo?.(0,0)};
