// Keluaran 126: satu aplikasi. Permainan yang bertindih dimainkan dengan cara seret, tukar dan padan
// oleh enjin dalam ./jom/ (bingkai asal yang sama). Nama, umur, bintang, skor, had masa dan suara kekal di sini.
const PETA126=Object.fromEntries('abcKenal abcCari abcKebun abcPadan abcTren abcJambatan abcTulis eja sukuKenal sukuSambung sukuPadan numKenal numCari numKira numTren numTulis tambah tolak tambahBaris lazim+ lazim- jam faunaKenal faunaCari faunaPadan faunaCantum warnaKenal warnaCari tanglung selipar balang wau warnaPadan crayon12:krayon bentukKenal bentukCari bentukPadan bayang bentukLukis badanKenal badanSentuh badanLabel bodyPair12:badanPadan rideKenal rideCari rideAsing rideTeka ridePadan buahKenal sayurKenal makanCari makanAsing kerjaKenal kerjaCari kerjaSiapa kerjaTeka planetKenal planetSaiz planetSusun planetKuiz sos duitKenal duitBayar times:darab division:bahagi jig'.split(' ').map(x=>{let [a,b=a]=x.split(':');return [a,b]}));
const NAMA126={selipar:'Pasangkan stoking|Pair the socks',tanglung:'Letupkan belon|Pop the balloon',wau:'Tukar tiub cat|Match the paint',tambah:'Jom tambah|Let’s add',tolak:'Jom tolak|Let’s subtract',tambahBaris:'Papan kira|Sums board',times:'Papan darab|Times board',division:'Papan bahagi|Division board',ridePadan:'Siapa yang memandu?|Who drives it?',rideTeka:'Teka kenderaan|Guess the vehicle',kerjaTeka:'Teka-teki pekerjaan|Job riddles',planetKenal:'Sistem suria|Solar system',numKira:'Padan nombor|Match the number'};
// "Planet berputar" kini sebahagian Sistem suria; "Cabaran kira" kini dalam Papan kira.
// "Padan bilangan" sama dengan Padan nombor.
const BUANG126=new Set(['old:orbit','calc','numPair12','sock14']);
// Permainan asas versi 125 yang terlalu mudah untuk anak lebih besar: umur tertinggi yang dipaparkan.
const MAKS126={saiz:7,feed:6,same:6,listen15:7,pop14:7,post14:8,bus14:8,balance:8,share10:8,odd:8};
const BAHARU126=[{id:'pecahan',cat:'num',min:8,ms:'Pecahan',en:'Fractions',pic:()=>'<span class="ic9">'+svg9('<circle cx="50" cy="50" r="42" fill="#fff6d8" stroke="#8a3b12" stroke-width="4"/><path d="M50 50V8A42 42 0 1 1 8 50z" fill="#ff5a6e" stroke="#8a3b12" stroke-width="4" stroke-linejoin="round"/><path d="M50 8V92M8 50H92" stroke="#8a3b12" stroke-width="4"/>')+'</span>'},
 {id:'saiz',cat:'num',min:2,ms:'Susun ikut saiz',en:'Order by size',pic:()=>'<span class="ic9"></span>'},{id:'arahan',cat:'warna',min:3,ms:'Ikut arahan',en:'Follow the instructions',pic:()=>'<span class="ic9"></span>'},{id:'rasa',cat:'badan',min:3,ms:'Teka perasaan',en:'How do they feel?',pic:()=>'<span class="ic9"></span>'},
 {id:'badanCari',cat:'badan',min:3,ms:'Pilih anggota badan',en:'Choose the body part',pic:()=>'<span class="ic9">'+pic9(85)+'<i class="mag9">🔍</i></span>'}];
const MIN126={'lazim-':6,rideTeka:4,ridePadan:3,kerjaTeka:4,bentukPadan:4,planetSaiz:4,warnaPadan:3,crayon12:2,duitBayar:4,duitKenal:3,times:8,division:8};
catalog16.forEach(m=>{if(!PETA126[m.id])return;if(NAMA126[m.id])[m.ms,m.en]=NAMA126[m.id].split('|');if(MIN126[m.id])m.min=MIN126[m.id];if(m.cat==='lagi')m.cat='num'});
MODS9.forEach(m=>{m.games=m.games?.filter(g=>!BUANG126.has(g[0]));m.games?.forEach(g=>{if(!PETA126[g[0]])return;if(NAMA126[g[0]])[g[1],g[2]]=NAMA126[g[0]].split('|');if(MIN126[g[0]])g[4]=MIN126[g[0]]})});
for(let i=catalog16.length;i--;)if(BUANG126.has(catalog16[i].id))catalog16.splice(i,1);

// Umur 11 dan 12: permainan versi 125 kekal pada tahap tertinggi (10); enjin baharu menerima umur sebenar.
const umur126=q=>q.umur126||q.age;
const normal126=normalize;normalize=s=>{let n=normal126(s);n.profiles.forEach((q,i)=>{let a=s.profiles[i],u=Number(a?.umur126)||Number(a?.age);if(u===11||u===12){q.age=10;q.umur126=u}});return n};
const simpan126=saveProfiles;saveProfiles=function(){let u=state.profiles.map((_,i)=>Number($('age'+i).value));state.profiles.forEach((q,i)=>{if(u[i]>10){q.umur126=u[i];$('age'+i).value='10'}else delete q.umur126});simpan126()};
const ibubapa126=parentsPage;parentsPage=function(){let i=0;return ibubapa126().replace(/(<select id="age\d">)([\s\S]*?)(<\/select>)/g,(x,a,b,c)=>{let u=state.profiles[i++].umur126;return a+(u?b.replace(/ selected/,' '):b)+[11,12].map(n=>'<option value="'+n+'"'+(u===n?' selected':'')+'>'+n+'</option>').join('')+c})};
const profil126=profilePage;profilePage=function(){let i=0;return profil126().replace(/(\D)(\d+)( (?:tahun|years))/g,(x,a,b,c)=>{let q=state.profiles[i++];return q?a+umur126(q)+c:x})};

let bingkai126=null,buka126ms=0,sedia126=null;
function pasang126(){
 if(bingkai126)return;
 let d=document.createElement('div');d.id='satu126';d.hidden=true;
 d.innerHTML='<div class="tunggu126" role="status">'+pic9(5,'bob9')+'<b></b></div><iframe title="Permainan" src="./jom/index.html" allow="autoplay"></iframe>';
 document.body.append(d);bingkai126=d.querySelector('iframe')
}
const terbuka126=()=>!!buka126ms;
function main126(id){
 if(limitHit())return hub();
 hush9();pasang126();flushTime();let saat=buka126ms=Date.now(),d=$('satu126');
 d.querySelector('b').textContent=T('Sekejap ya…','Just a moment…');d.classList.remove('siap126');d.hidden=false;document.body.classList.add('kunci126');
 music9?.pause();
 (function cuba(){
  if(buka126ms!==saat)return;
  let w=bingkai126.contentWindow,f;try{f=w.mula126}catch{}
  if(f){let q=p();try{f({id,lang:state.lang,anak:active+q.name,name:q.name,avatar:q.avatar,stars:q.stars,age:umur126(q),q9:q.age<=3?(five19?3:5):(five19?5:10)});d.classList.add('siap126');bingkai126.focus();return}catch(e){console.warn('jom',e)}}
  if(Date.now()-saat>25000){tutup126();bingkai126.src='./jom/index.html?'+Date.now();toast(T('Permainan belum dimuat turun. Semak internet.','The game has not downloaded yet. Check the internet.'));return}
  setTimeout(cuba,120)
 })()
}
function tutup126(){
 if(!buka126ms)return;buka126ms=0;let d=$('satu126');d.hidden=true;d.classList.remove('siap126');document.body.classList.remove('kunci126');
 try{bingkai126.contentWindow.diam126?.()}catch{}
 flushTime();lastTick=Date.now();render();tune9()
}
window.jambatan126={
 bintang(n){let c=cheer7;cheer7=()=>{};try{award(n)}finally{cheer7=c}return p().stars},
 skor(t,ok,n,id){hist9(t,ok,n);let k='main126.'+active+'.'+id;store17(k,(get17(k,0)||0)+1)},
 bahasa(l){state.lang=l;save()},
 tutup:tutup126,
 suara:()=>loadYati9()
};
const mula125=begin17;begin17=function(id,...a){return PETA126[id]?main126(PETA126[id]):mula125(id,...a)};
const start125=start9;start9=function(id){return PETA126[id]?main126(PETA126[id]):start125(id)};
// Mewarna: tema, gambar dan alat dalam enjin baharu
const modul125=openMod9;openMod9=function(id){return id==='warnai'?main126('warnai'):modul125(id)};
const extra125=extra17;extra17=function(id,...a){return id==='warnai'?main126('warnai'):extra125(id,...a)};
const hub125=hub;hub=function(){if(terbuka126())tutup126();return hub125()};
const lagu125=tune9;tune9=function(){if(terbuka126())return music9?.pause();lagu125()};
const pilih125=choose;choose=function(i){pilih125(i);setTimeout(pasang126,2500)};

// Menu: tiada jubin berganda; kiraan "selesai" untuk permainan enjin baharu.
const jubin126=(x,c)=>'<button class="mod9 game9" style="--c:'+c+'" data-speak17="'+esc(tx9(nm9(x)))+'" onclick="main126(\''+x.id+'\')">'+x.pic()+'<b>'+tx9(nm9(x))+'</b><small class="score16">'+kira126(x.id)+'</small></button>';
const kira126=id=>{let n=get17('main126.'+active+'.'+id,0)||0;return n?'★ '+n:T('Jom main','Play')};
/*IKON*/const IKON126=["warnaKenal", "warnaCari", "tanglung", "selipar", "balang", "wau", "warnaPadan", "crayon12", "bentukKenal", "bentukCari", "bentukPadan", "bayang", "badanKenal", "badanLabel", "bodyPair12", "badanCari", "jam", "pecahan", "duitKenal", "duitBayar", "abcTren", "numTren", "saiz", "arahan", "rasa"];const gaya126=i=>`background-position:${i%6*100/5}% ${Math.floor(i/6)*100/4}%;background-size:600% 500%`;/*IKON*/
const halaman125=hubPage;hubPage=function(){
 let h=halaman125(),kat=menu16&&menu16!==true?menu16:v9.mod;
 if(!kat||selecting17||limitHit())return h;
 let box=document.createElement('div');box.innerHTML=h;
 if(kat==='cerita'){box.querySelector('.booktabs13')?.insertAdjacentHTML('beforeend','<button onclick="main126(\'cerita\')">📚 '+T('40 cerita lagi','40 more stories')+'</button>');return box.innerHTML}
 box.querySelectorAll('button.game9').forEach(b=>{
  let id=/\('([^']+)'/.exec(b.getAttribute('onclick')||'')?.[1];if(age()>(MAKS126[id]||99))return b.remove();if(!PETA126[id])return;
  b.querySelector('.detail21')?.remove();let s=b.querySelector('.score16');if(s)s.textContent=kira126(PETA126[id])});
 let g=box.querySelector('.grid9:not(.later9)');
 if(g)for(let x of BAHARU126)if(x.cat===kat&&age()>=x.min&&age()<=(MAKS126[x.id]||99))g.insertAdjacentHTML('beforeend',jubin126(x,mod9(kat).c));
 // ikon 3D yang sama dengan gambar di dalam permainan
 box.querySelectorAll('button.game9').forEach(b=>{let id=/\('([^']+)'/.exec(b.getAttribute('onclick')||'')?.[1],i=IKON126.indexOf(id);if(i<0)return;let a=b.firstElementChild,m=a.querySelector('.mag9');a.outerHTML='<span class="ic9"><i class="ik126" style="'+gaya126(i)+'"></i>'+(m?m.outerHTML:'')+'</span>'});
 return box.innerHTML
};
// Status luar talian merangkumi kedua-dua bahagian.
async function periksa126(){try{let r=await navigator.serviceWorker.getRegistration('./jom/');let s=!!(r&&r.scope.endsWith('/jom/')&&r.active);if(s!==sedia126){sedia126=s;if(screen==='profiles')render()}}catch{}}
const notis125=notice;notice=function(){return notis125()+(sedia126===null?'':'<div class="score8" role="status">'+(sedia126?T('Permainan seret dan padan: sedia tanpa internet.','Drag and match games: ready offline.'):T('Permainan seret dan padan: sedang disimpan. Kekalkan internet.','Drag and match games: saving. Stay online.'))+'</div>')};
if('serviceWorker' in navigator&&typeof window.addEventListener==='function')window.addEventListener('load',()=>{setTimeout(()=>{pasang126();periksa126()},9000);setInterval(()=>{if(!sedia126&&!document.hidden)periksa126()},6000)});
