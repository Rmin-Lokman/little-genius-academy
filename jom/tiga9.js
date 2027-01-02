// Gambar 3D sendiri (dimodelkan dalam Blender). Warna dicampur pada peranti supaya setiap warna tajam.
const P3=/*PETA*/{"b_circle":{"d":0,"s":1},"b_crescent":{"d":2,"s":3},"b_diamond":{"d":4,"s":5},"b_heart":{"d":6,"s":7},"b_hexagon":{"d":8,"s":9},"b_heptagon":{"d":10,"s":11},"b_octagon":{"d":12,"s":13},"b_nonagon":{"d":14,"s":15},"b_oval":{"d":16,"s":17},"b_pentagon":{"d":18,"s":19},"b_rect":{"d":20,"s":21},"b_selari":{"d":22,"s":23},"b_square":{"d":24,"s":25},"b_star":{"d":26,"s":27},"b_tambah":{"d":28,"s":29},"b_trapezium":{"d":30,"s":31},"b_triangle":{"d":32,"s":33},"titik":{"d":34,"s":35},"belon":{"d":36,"s":37,"f":38},"tiub":{"d":39,"s":40,"f":41},"baldi":{"d":42,"s":43,"f":44},"balang":{"d":45,"s":46,"f":47},"minum":{"d":48,"s":49,"f":50},"krayon":{"d":51,"s":52,"f":53},"gerabak":{"d":54,"s":55,"f":56},"stoking":{"d":57},"stoking0":{"m":58},"stoking1":{"m":59},"stoking2":{"m":60},"stoking3":{"m":61},"stoking4":{"m":62},"stoking5":{"m":63},"stoking6":{"m":64},"stoking7":{"m":65},"stoking8":{"m":66},"_":10}/*PETA*/;
let helai3=null,sedia3=false;const nama3=new Map(),ingat3=new Map(),K3=320;
const muat3=new Promise(ok=>{if(typeof Image==='undefined')return ok(false);let m=new Image;m.onload=()=>{helai3=m;sedia3=true;ok(true)};m.onerror=()=>ok(false);m.src='./g3.webp'});
function cat3(n,c){let k=n+c,v=ingat3.get(k);if(v)return v;let p=P3[n],kv=()=>{let e=document.createElement('canvas');e.width=e.height=K3;return e},a=kv(),x=a.getContext('2d'),L=(q,i)=>q.drawImage(helai3,i%P3._*K3,Math.floor(i/P3._)*K3,K3,K3,0,0,K3,K3),
  warnai=(q,i,c)=>{q.globalCompositeOperation='source-over';L(q,i);q.globalCompositeOperation='multiply';q.fillStyle=c;q.fillRect(0,0,K3,K3);q.globalCompositeOperation='destination-in';L(q,i);q.globalCompositeOperation='source-over'};
 if(p.m!==undefined){warnai(x,P3.stoking.d,'#f6ead7');let b=kv(),y=b.getContext('2d');warnai(y,P3.stoking.d,c);y.globalCompositeOperation='destination-in';L(y,p.m);x.drawImage(b,0,0)}
 else{warnai(x,p.d,c);if(p.s!==undefined)L(x,p.s);if(p.f!==undefined)L(x,p.f)}
 let q=atob(a.toDataURL('image/webp',.92).split(',')[1]),u=new Uint8Array(q.length);for(let i=0;i<q.length;i++)u[i]=q.charCodeAt(i);v=URL.createObjectURL(new Blob([u],{type:'image/webp'}));nama3.set(v,k);ingat3.set(k,v);return v}
const im3=(n,c)=>`<image href="${cat3(n,c)}" x="-5" y="-5" width="110" height="110"/>`;
const gb3=(n,c,vb='-3 -3 106 106',cls='')=>svg9(im3(n,c),vb,cls);
const ft3=(f,cls='')=>`<img class="t3 ${cls}" src="./tiga/${f}.webp" alt="" draggable="false">`;
{const b0=blob9,l0=lantern9,w0=wau9,s0=slip9,j0=jar9,d0=drink9,k0=kry9,h0=shape9,m0=money9;
 blob9=c=>sedia3?gb3(game?.id==='warnaPadan'?'baldi':'titik',c):b0(c);
 lantern9=c=>sedia3?gb3('belon',c,'8 -2 84 102'):l0(c);
 wau9=c=>sedia3?gb3('tiub',c,'8 0 84 100'):w0(c);
 slip9=(c,k)=>sedia3?gb3('stoking'+k%9,c,'20 0 80 100'):s0(c,k%3);
 jar9=c=>sedia3?svg9(`<image href="./tiga/balangkosong.webp" x="-5" y="-5" width="110" height="110"/><g class="juice9">${im3('balang',c)}</g><rect x="32" y="33" width="36" height="13" rx="6.500" fill="${c}" stroke="#fff" stroke-width="3"/><rect x="36" y="35.500" width="26" height="3" rx="1.500" fill="#fff8"/>`):j0(c);
 drink9=c=>sedia3?gb3('minum',c):d0(c);
 kry9=c=>sedia3?gb3('krayon',c,'31 -1 38 102'):k0(c);
 shape9=(s,f,st)=>sedia3&&P3['b_'+s]?gb3('b_'+s,f):h0(s,f,st);
 money9=v=>{let d=duit9()[v];return d?m0(v):ft3(v>=100?'wang'+v/100:'duit'+v,v>=100?'note9':'coin9')}}
const gerabak3=c=>sedia3?gb3('gerabak',c,'-4 -4 108 108','gb9'):`<i class="gbk9" style="background:${c}"></i>`;
jam9=(h,m)=>svg9(`<image href="./tiga/jam.webp" x="-5" y="-5" width="110" height="110"/><g style="filter:drop-shadow(0 1.500px 1px #0006)"><path transform="rotate(${m*6} 50 50)" d="M48.400 56L49 18Q50 15.500 51 18L51.600 56z" fill="#2a8cf0" stroke="#1558a8" stroke-width=".6"/><path transform="rotate(${h%12*30+m/2} 50 50)" d="M47.600 55L48.300 31Q50 27.500 51.700 31L52.400 55z" fill="#ff4d5f" stroke="#a31d2f" stroke-width=".6"/></g><circle cx="50" cy="50" r="4.200" fill="#ffc928" stroke="#9a6a00" stroke-width=".8"/><circle cx="48.800" cy="48.800" r="1.300" fill="#fff"/>`);
pai9=(a,n)=>{let s='',t=k=>(k/n*360-90)*Math.PI/180,p=(k,y=0)=>(50+41*Math.cos(t(k))).toFixed(2)+' '+(46+41*Math.sin(t(k))*.96+y).toFixed(2);
 for(let i=0;i<n;i++)s+=`<path d="M50 46L${p(i)}A41 39.400 0 ${n<2?1:0} 1 ${p(i+1)}z" fill="url(#${i<a?'pa':'pb'}9)" stroke="#8a4a1a" stroke-width="1.600" stroke-linejoin="round"/>`;
 return svg9(`<defs><radialGradient id="pa9" gradientUnits="userSpaceOnUse" cx="38" cy="30" r="62"><stop offset="0" stop-color="#ff9a8f"/><stop offset=".5" stop-color="#f8485c"/><stop offset="1" stop-color="#c81f3c"/></radialGradient><radialGradient id="pb9" gradientUnits="userSpaceOnUse" cx="38" cy="30" r="62"><stop offset="0" stop-color="#fffdf2"/><stop offset=".6" stop-color="#ffeeb8"/><stop offset="1" stop-color="#f0cf86"/></radialGradient><linearGradient id="pc9" x2="0" y2="1"><stop offset="0" stop-color="#f4b45c"/><stop offset="1" stop-color="#a8621f"/></linearGradient></defs><ellipse cx="50" cy="91" rx="40" ry="6" fill="#0003"/><ellipse cx="50" cy="53" rx="46" ry="43" fill="#8a4a1a"/><ellipse cx="50" cy="48" rx="46" ry="43.500" fill="url(#pc9)"/>${s}<path d="M20 34Q28 16 48 12" stroke="#fff9" stroke-width="3" fill="none" stroke-linecap="round"/>`)};

// ---------- 14 label badan, 7 di kiri dan 7 di kanan ----------
ENG9.bodylabel=function(b,c){let L=lv9(),nm=['kepala','telinga','mata','hidung','pipi','mulut','dagu','bahu','lengan','siku','tangan','peha','betis','kaki'],pakai=L===0?['mata','mulut','tangan','kaki']:L===1?['kepala','mata','hidung','mulut','tangan','kaki']:L===2?['kepala','telinga','mata','hidung','mulut','bahu','siku','tangan','peha','kaki']:nm;
 let xs=nm.filter(x=>pakai.includes(x)).map(m=>BODY9.find(y=>y.ms===m)).sort((a,z)=>a.y-z.y).map((x,i)=>({...x,x:i%2&&Math.abs(x.x-50)>3?100-Math.min(x.x,100-x.x):Math.min(x.x,100-x.x)})),K=xs.filter((_,i)=>i%2===0),R=xs.filter((_,i)=>i%2);
 const colm=(a,s)=>`<div class="lab9 ${s}">${a.map(x=>`<div class="slot9" data-t="${x.ms}">?</div>`).join('')}</div>`;
 b.innerHTML=`<div class="labels9 k${xs.length}"><svg id="wires9"></svg>${colm(K,'le9')}<div class="fig9">${body9(xs.map(x=>`<circle class="pin9" data-p="${x.ms}" cx="${x.x}" cy="${x.y}" r="1.800"/>`).join(''))}</div>${colm(R,'ri9')}</div>${tray9(xs.map(x=>x.ms),v=>tx9(nm9(xs.find(x=>x.ms===v))),'names9'+(xs.length>10?' rapat9':''))}`;
 let wires=()=>{let box=b.querySelector('.labels9');if(!box||!box.isConnected)return;let q=box.getBoundingClientRect();box.querySelector('#wires9').innerHTML=xs.map((x,i)=>{let s=box.querySelector(`[data-t="${x.ms}"]`).getBoundingClientRect(),p=box.querySelector(`[data-p="${x.ms}"]`).getBoundingClientRect(),l=i%2===0;return `<path stroke="${SHCOL9[i%8]}" d="M${(l?s.right:s.left)-q.left} ${s.top+s.height/2-q.top}L${p.left+p.width/2-q.left} ${p.top+p.height/2-q.top}"/>`}).join('')};requestAnimationFrame(wires);setTimeout(wires,400);
 let by=v=>xs.find(x=>x.ms===v);fill9(b,c,{slots:xs,tileHtml:v=>tx9(nm9(by(v))),name:el=>nm9(by(el.dataset.v)),onFill:()=>requestAnimationFrame(wires)});c.ask(U9.label)};

// ---------- kenderaan: darat, udara, air ----------
const KEND9=[['darat|land','25','Kenderaan darat|Land transport'],['udara|air','airplane','Kenderaan udara|Air transport'],['air|water','sailboat','Kenderaan air|Water transport']];
{const s0=set9;set9=function(id){return id==='rideKenal'&&v9.cat?.startsWith?.('kend')?['x',RIDES9.filter(x=>x.bin===+v9.cat.slice(4))]:s0(id)};
 const k0=ENG9.card;ENG9.card=function(b,c,g){if(g.id!=='rideKenal'||v9.cat)return k0(b,c,g);
  b.innerHTML=`<div class="grid9 cats9 kend9">${KEND9.map((k,i)=>`<button class="mod9" style="--c:${SHCOL9[i+1]};--i:${i}" data-k="${i}">${pic9(px(/^\d/.test(k[1])?+k[1]:k[1]))}<b>${tx9(k[2])}</b></button>`).join('')}</div>`;
  b.onclick=e=>{let k=e.target.closest('[data-k]')?.dataset.k;if(k!==undefined){v9.cat='kend'+k;say9(KEND9[k][2]);b.onclick=null;setTimeout(()=>game===g&&render(),900)}};c.demo=()=>[b.querySelector('[data-k]')];c.ask('Pilih jenis kenderaan.|Choose a type of transport.')}}

// ---------- surih: nombor turutan, anak panah dan garisan kuning ----------
{const t0=ENG9.trace;ENG9.trace=function(b,c,g){t0(b,c,g);let ch=surih9(g.id)[g.i%surih9(g.id).length];if(g.id==='abcTulis'&&g.low)ch=ch.toLowerCase();let P=TR9[ch].split('|'),sv=b.querySelector('#tr9');if(!sv)return;
 let gh=document.createElementNS('http://www.w3.org/2000/svg','g');gh.setAttribute('class','panah9');sv.insertBefore(gh,sv.querySelector('#ink9'));
 const lukis=()=>{let k=sv.querySelectorAll('#ink9 path').length-1,p=sv.querySelector('#ink9 path:last-child');gh.dataset.k=k;if(!P[k]||!p)return;let n=p.getTotalLength(),s='';for(let q=Math.min(26,n*.35);q<n-9;q+=Math.max(26,n/5)){let a=p.getPointAtLength(q),z=p.getPointAtLength(q+2),r=Math.atan2(z.y-a.y,z.x-a.x)*180/Math.PI;s+=`<path transform="translate(${a.x} ${a.y}) rotate(${r})" d="M-4-5L6 0L-4 5z"/>`}
  gh.innerHTML=`<path class="aktif9" d="${P[k]}"/>${s}`;if(P.length>1)gh.insertAdjacentHTML('beforeend',P.map((d,i)=>{if(i<=k)return '';let m=/M([-\d.]+) ([-\d.]+)/.exec(d);return `<g class="nom9k" transform="translate(${+m[1]+(i%2?5:-5)} ${m[2]})"><circle r="7"/><text y="3.600">${i+1}</text></g>`}).join(''))};
 lukis();new MutationObserver(()=>{if(sv.isConnected&&+gh.dataset.k!==sv.querySelectorAll('#ink9 path').length-1)lukis()}).observe(sv.querySelector('#ink9'),{childList:true})}}

// ---------- Matahari 3D dalam perbandingan saiz ----------
{const s0=ENG9.scale;ENG9.scale=function(b,c,g){s0(b,c,g);const tukar=()=>{let v=b.querySelector('.sun9'),k=v?.querySelectorAll('circle');if(!v||v.dataset.t3)return;v.dataset.t3=1;let j=[...b.querySelectorAll('.strip9 [data-j]')].findIndex(e=>e.matches('.on9,.sel9,[aria-pressed=true]'));k[0].outerHTML='<image href="./tiga/suria.webp" x="-12" y="-12" width="224" height="224"/>'};tukar();new MutationObserver(tukar).observe(b,{childList:true,subtree:true})}}
// ---------- soalan unik: setiap anak tidak mendapat soalan yang sama sehingga semuanya sudah keluar ----------
const BEBAS9=new Set(['card','sylcard','bodycard','planet','suria','scale','orderp','trace','old','world']);
const cap3=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
let anak9='0';
const TETAP9=new Set(Object.values(U9).flatMap(x=>typeof x==='string'?x.split('|'):[]));
// dua cap bagi setiap soalan: apa yang ditanya, dan papan penuh (soalan bersama semua pilihan)
function tanda9(b,c,g,baru){let ask=document.querySelector('#ask9')?.textContent||'',khas=ask&&!TETAP9.has(ask)&&!['kaunter','spell'].includes(g.eng);
 const isi=q=>[...q.querySelectorAll('*')].filter(e=>!e.children.length||e.matches('image')).map(e=>{let h=e.getAttribute('href')||e.getAttribute('src')||'';h=nama3.get(h)||h;return e.textContent.trim()+(e.style?.backgroundPosition||'')+(e.style?.backgroundImage||'')+(e.style?.backgroundColor||'')+(h?cap3(h):'')+(e.getAttribute('transform')||'')+(e.getAttribute('d')||'')+(e.getAttribute('aria-label')||'')}).filter(Boolean).join('~');
 let penuh=ask+'#'+isi(b)+baru,t;
 if(g.eng==='spell'||g.eng==='jig')t=baru;else if(khas||baru&&['pick','pop'].includes(g.eng))t=ask+baru;
 else{let q=b.cloneNode(true);q.querySelectorAll('.opts9,.brt9,.alat9,.nombor9,button[id]').forEach(e=>e.remove());if(!['krayon','pairs','half','sort','jars','swap','train'].includes(g.eng))q.querySelectorAll('.tray9').forEach(e=>e.remove());t=ask+'#'+isi(q)}
 return [cap3(t),cap3(penuh)]}
function bina9(b){const g=game,lari=e=>{ENG9[g.eng](e,ctx9,g);return e};if(BEBAS9.has(g.eng)||g.eng==='bodylabel')return lari(b);
 if(!window.mula126a)anak9=String(active);const asal=[...g.used||[]],kunci=`unik9.${anak9}.${g.id}.${state.lang}.${Math.min(6,th9())}`;let S;try{S=JSON.parse(localStorage.getItem(kunci))}catch{}
 if(!S?.t)S={t:[],p:[]};let elak=new Set(S.t),papan=new Set(S.p),tunggu,sig,mula=performance.now();
 const cuba=()=>{let nb=b.cloneNode(false);nb.innerHTML='';b.replaceWith(nb);b=nb;ctx9.b=nb;ctx9.voice=[];ctx9.demo=null;ctx9.miss=0;g.used=[...asal];senyap9=[];try{lari(nb)}finally{tunggu=senyap9;senyap9=null}
  let baru=g.used.length>asal.length?g.used.slice(asal.length).join():g.used.join();sig=tanda9(nb,ctx9,g,baru)};
 for(let i=0;i<70;i++){cuba();if(!elak.has(sig[0])&&!papan.has(sig[1]))break;
  let lama=performance.now()-mula;
  if(i===28||i===44||i===56){let n=(g.sesi9||[]).length;S.t=S.t.slice(-(i===28?Math.max(n,Math.floor(S.t.length/2)):Math.floor(S.t.length/(i===44?2:3)))||S.t.length);elak=new Set(S.t)} // semua soalan sudah keluar: yang paling lama boleh kembali dengan pilihan baharu
  if(lama>420&&!papan.has(sig[1])||lama>800)break}
 S.t=S.t.filter(x=>x!==sig[0]);S.t.push(sig[0]);S.p.push(sig[1]);S={t:S.t.slice(-400),p:S.p.slice(-400)};(g.sesi9||=[]).push(sig);try{localStorage.setItem(kunci,JSON.stringify(S))}catch{}
 tunggu.forEach(([l,o,ok],i)=>{if(i===tunggu.length-1)say9(l,o).then(ok);else ok(false)});return b}

// ---------- pilih bilangan soalan dahulu: 5, 10, 15 atau 20 ----------
const TETAPN9={bodylabel:()=>1,pairs:()=>3,bridge:()=>5};
let pilihN9=false;
{const m0=start9;start9=function(id,n){let e=findGame9(id)[1][3];v9.cat=null;
  if(BEBAS9.has(e))return m0(id);
  if(TETAPN9[e])n=TETAPN9[e]();else if(!n&&game?.finished&&game.id===id)n=game.n;
  if(n){let q=p(),l=q.q9;q.q9=n;m0(id);if(l)q.q9=l;else delete q.q9;if(game?.id===id&&game.mode==='k9')game.n=n;render();return}
  if(limitHit())return hub();let [m,g]=findGame9(id);v9.mod=m.id;screen='activity';moduleKey=m.d;game={mode:'k9n',id,title:g[1]+'|'+g[2],host:m.host,c:m.c};render();window.scrollTo?.(0,0);say9([g[1]+'|'+g[2],'Berapa soalan kamu mahu?|How many questions do you want?'])};
 const a0=activityPage;activityPage=function(){if(game?.mode==='k9n'&&!limitHit())return `<div class="k9 play9 pilih9" style="--c:${game.c}">${bar9('leave9()',tx9(game.title))}<div class="ask9"><button class="host9" onclick="say9('Berapa soalan kamu mahu?|How many questions do you want?')">${pic9(game.host,'bob9')}</button><button class="say9" onclick="say9('Berapa soalan kamu mahu?|How many questions do you want?')"><span>${T('Berapa soalan kamu mahu?','How many questions do you want?')}</span><i>🔊</i></button></div><div class="bil9">${[5,10,15,20].map((n,i)=>`<button style="--n:${SHCOL9[i]}" onclick="say9(num9(${n}));start9('${game.id}',${n})"><b>${n}</b><small>${T('soalan','questions')}</small></button>`).join('')}</div></div>`;
  let h=a0();if(game?.mode==='k9'&&!game.finished&&!BEBAS9.has(game.eng))h=h.replace('<div class="ask9">',`<div class="kira9s"><span>${T('Soalan','Question')} ${game.i+1} / ${game.n}</span><span>⭐ ${game.ok}</span></div><div class="ask9">`);
  else if(game?.mode==='k9'&&game.finished&&!BEBAS9.has(game.eng))h=h.replace('<div class="btns9">',`<p class="skor9">⭐ ${game.ok} / ${game.n}</p><div class="btns9">`);return h}}

if(window.mula126a)muat3.then(()=>{window.mula126=window.mula126a});
