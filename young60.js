// Each authored scene and each option is cropped separately from the reviewed atlas.
const young60scene=n=>'<i class="spatial57art young60scene" aria-hidden="true" style="background-position:'+(n%5*25)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const young60item=(n,s)=>'<i class="spatial57mini young60item" aria-hidden="true" style="background-position:'+((n%5*2+s)*100/9)+'% '+(Math.floor(n/5)*25)+'%"></i>';
const young60choice=(n,s,l)=>'<span class="spatial57choice">'+young60item(n,s)+'<b>'+esc(tx9(l))+'</b></span>';
const young60games=new Set(['tanglung','sock14','pop14']);
const young60coreColours=new Set(['warnaKenal','warnaCari']);
// Explicitly approved familiar subjects. Keep the natural-colour and illustrated
// matching tasks disjoint instead of duplicating them between the two games.
const young60colour2={
 warnaKenal:new Set([1,2,3,46,84,85,87,89,133,134,137,143,144,191,192,193,204,223,269,315,354,355,371,392,416,443]),
 warnaCari:new Set([701,714,715,721,729,736,737,738,739,741,748,751,752,760,766,769,772,776,777,778,780,784,786,794,805,811,814,821,828,834,840,841,854,862,864,865,870,873,875,879,880,882])
};
const young60colour3={
 warnaKenal:new Set([4,8,10,12,13,14,15,18,19,21,33,34,47,54,86,88,90,91,97,99,102,103,135,136,138,140,141,142,145,146,147,148,149,152,194,198,206,211,212,224,238,239,243,251,255,260,261,263,266,292,293,302,306,321,322,323,356,357,358,360,361,363,370,372,373,374,375,376,393,404,407,419,444,445,447,455,456]),
 warnaCari:new Set([706,710,711,716,718,723,726,734,740,745,747,750,756,757,762,763,765,767,768,770,773,779,781,782,785,788,789,790,793,796,797,799,801,803,804,809,822,824,825,826,829,830,836,838,839,842,843,848,849,851,852,855,856,857,858,860,866,868,871,872,876,877,878,881,883,884])
};
const young60listen2=new Set('susu;bola;topi;beg;kasut;pintu;meja;katil;lampu;daun;rumput;matahari;bulan;bintang;awan;buku;pensel;pen;sudu;garpu;cawan;pinggan;mangkuk;loceng;telur;roti;kek;nasi;gigi;mata;telinga;hidung;tangan;rumah;bas;roda;anak patung;batu;bunga;hadiah;sabun;tuala;bibir;rambut;jari;baju;stoking;seluar;berus gigi;sikat;kerusi;sofa;bantal;sup;keju;lembu;kambing;kuda;itik;harimau;gajah;monyet;singa;ikan;ketam;lebah;rama-rama;semut;ular;cicak;lobak merah;timun;jagung;basikal;lori;kapal terbang;pisang;mangga;epal;nanas;tembikai;kelapa;anggur;strawberi'.split(';'));
const young60listen3=new Set('api;madu;bumbung;mawar;kayu;pelangi;pembaris;kuali;kunci;layang-layang;gendang;jaring;garam;khemah;jalan;jambatan;robot;cangkerang;pasir;ombak;reben;syiling;skirt;gaun;tali;donat;jem;biri-biri;kancil;beruang madu;badak;zirafah;kuda belang;panda;koala;lumba-lumba;paus;jerung;burung hantu;burung merpati;kumbang;cengkerik;nyamuk;buaya;kura-kura;penyu;hamster;brokoli;terung;ubi kentang;bawang;sawi;labu;kacang pis;teksi;kereta api;motosikal;helikopter;bot laju;sampan;ambulans;durian;rambutan;manggis;betik;pir;polis;doktor;ahli bomba;guru;petani;posmen;pemandu bas'.split(';'));
const young60letters3={
 ms:new Set('api air ais jam ibu ayah adik bayi baju bas batu beg biru bola bot buah buku bulu daun duit dua epal gigi gula ikan itik jari kaki kain kek kuda kuih kuku labu lori mata meja muka nasi oren pasu paus pen pipi roda roti rusa satu siku sofa sudu susu tali tiga tisu topi ular van wau'.split(' ')),
 en:new Set('ant ape arm bag ball bat bed bee bird boat book boy bus car cat cow cup dad dog doll duck ear egg eye face fan fish foot fox frog girl goat hair hand hat hen ice jam key kite lamp leaf leg lion mat milk moon mum nest nose owl pan pear pen pig pin pot rain red rice ring road rock rose shoe sock star sun tank taxi tent toes tree van wall water wind wolf'.split(' '))
};
// Motor concepts chosen from the existing bilingual source, preserving fact IDs.
const young60motor2=new Set([0,5,6,7,12,15,18,25,26,27,30,32,42,49,51,55,60,61,63,69,72,73,75,80,82]);
const young60motor3=new Set([1,2,3,8,9,10,11,13,14,16,17,19,22,23,24,28,29,31,33,34,35,36,37,39,43,44,45,46,47,50,52,53,54,56,57,59,62,64,65,66,67,68,70,71,74,76,78,83,84,85]);
const young60sense2=new Set([0,2,5,6,100,101,103,105,106,107,204,205,301,302,400,402,404,405,406,407]);
const young60sense3=new Set([1,3,4,7,102,104,200,201,206,207,300,303,401,403,502,505,512,518,525,526,529,534,539,545,551,555,558,562,563,565,569,579,580,582,585,588,589,590,591,595,597]);
function young60limited(id,a){return young60games.has(id)||young60coreColours.has(id)||a<=3&&['listen15','abcKenal','badanKenal'].includes(id)}
function young60allowed(m,q,a){
 const id=m.id;
 if(q.real27){
  const source=q.real27[1];
  if(young60games.has(id))return false;
  if(young60coreColours.has(id)){
   if(a<=3)return young60colour2[id].has(source)||a===3&&young60colour3[id].has(source);
   return id==='warnaKenal'?source<700:source>=700
  }
 }
 // Young children's enrichment switch must not unlock adult reading challenges.
 if(a<=3){
  if(id==='listen15'){
   if(q.type!=='listen')return false;
   const w=(q.voice[0]||'').split('|')[0].toLowerCase().trim();
   return young60listen2.has(w)||a===3&&young60listen3.has(w)
  }
  if(id==='abcKenal'&&q.type==='first17'){
   const w=(q.whole21||q.word20||tx9(q.voice[0])||'').toLowerCase();
   return a===3&&young60letters3[state.lang]?.has(w)
  }
  if(id==='badanKenal'){
   if(q.type==='organ30')return young60sense2.has(q.observation30)||a===3&&young60sense3.has(q.observation30);
   if(q.type==='touch27'){
    const i=moves27.findIndex(x=>x[1]===q.voice[0]);
    return young60motor2.has(i)||a===3&&young60motor3.has(i)
   }
  }
 }
 return true
}
const young60prior=pool20,young60memo=new WeakMap();
prompts16.young60='Sentuh atau seret pilihan yang betul ke gambar.|Tap or drag the right choice to the picture.';
pool20=function(m){
 const base=young60prior(m),a=age();if(!young60limited(m.id,a))return base;
 let memo=young60memo.get(base);if(!memo){memo=new Map();young60memo.set(base,memo)}
 const key=m.id+'-'+a+'-'+state.lang;if(memo.has(key))return memo.get(key);
 const next=young60rows.flatMap(([id,min,source,tag,line,right,wrong,side,why],i)=>{
  if(id!==m.id||min>a)return [];
  const q=card24('young60','young60:'+id+':'+tag,young60scene(i),[line],[[young60choice(i,side,right),[right]],[young60choice(i,1-side,wrong),[wrong]]],Math.max(0,min-2));
  q.young60={id,min,source,tag,i,side,why};return [q]
 });
 const merged=base.filter(q=>young60allowed(m,q,a)).concat(next);memo.set(key,merged);return merged
};
const young60book=book19;
book19=function(m){const d=young60book(m);if(young60games.has(m.id))d.bank16.sort((a,b)=>Number(!!b.young60)-Number(!!a.young60));return d};
const young60prompt=prompt30;
prompt30=function(m,q){return q.young60?tx9(q.voice[0]):young60prompt(m,q)};
const young60textsBefore=texts9;
const young60texts=()=>[...new Set([...young60rows.flatMap(r=>[r[4],r[5],r[6],r[8]]),prompts16.young60,'Syabas! Pilihan tepat.|Well done! Correct choice.'])];
texts9=()=>[...young60textsBefore(),...young60texts()];
const young60English=new Set(young60texts().map(t=>t.split('|')[1]).filter(Boolean));
const young60engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.young60)return young60engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;
 const opts=choices17(q,g),correct=opts.indexOf(q.right);g.lastChoices17=opts;let locked=false;
 b.innerHTML='<div class="stage16 spatial57stage young60stage" data-game="'+q.young60.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="spatial57board"><button type="button" class="cue16 spatial57target" data-t="young" aria-label="'+esc(tx9(q.voice[0]))+'">'+q.cue+'<span class="spatial57result" hidden></span></button><div class="choices16 spatial57choices">'+opts.map((s,i)=>'<div class="spatial57tile"><button type="button" class="answer16" data-v="'+i+'">'+s+'</button><button type="button" class="spatial57hear">'+vIcon9()+'</button></div>').join('')+'</div></div></div>';
 const root=b.querySelector('.spatial57stage'),target=root.querySelector('.spatial57target'),buttons=[...root.querySelectorAll('.answer16')],hear=[...root.querySelectorAll('.spatial57hear')];
 target.onclick=()=>{if(!locked&&c.alive()&&game===g&&voiceOn9()){wait9();say9(q.voice)}};
 buttons.forEach((el,i)=>{
  const words=option17(q,opts[i]);prepareAudio17(el,words);el.setAttribute('aria-label',tx9(words[0]));
  hear[i].setAttribute('aria-label',T('Dengar: ','Listen: ')+tx9(words[0]));
  hear[i].onclick=async()=>{if(locked||busy9||!c.alive()||game!==g)return;if(!voiceOn9()){toast(T('Hidupkan suara dahulu.','Turn on sound first.'));return}hear[i].classList.add('speaking42');wait9();await say9(words);hear[i].classList.remove('speaking42')}
 });
 function check(el){
  if(locked||busy9||!c.alive()||game!==g)return true;
  if(+el.dataset.v!==correct){c.bad([],el);return true}
  locked=true;el.classList.add('hit16');target.classList.add('spatial57done');
  const result=target.querySelector('.spatial57result');result.hidden=false;result.innerHTML=young60item(q.young60.i,q.young60.side)+'<b aria-hidden="true">✓</b>';
  target.setAttribute('aria-label',tx9(q.young60.why));saveCard17(g,q);g.at16++;c.good([...option17(q,q.right),q.young60.why,'Syabas! Pilihan tepat.|Well done! Correct choice.']);return true
 }
 dnd9(root,{tap:check,drop:check});c.ask(q.voice[0],[...q.voice,prompts16.young60]);c.demo=()=>[buttons[correct],target]
};
