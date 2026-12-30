"use strict";
// Original Little Genius adventure world; all game logic and content runs locally.
const artKeys=['abc','numbers','animals','colors','syllables','math','science','geography','stories','writing','coloring','memory','doa','jawi','quiz','hero'];
const worldColors=['#fc655b','#ffad32','#19bd84','#8c63ed','#10aad8','#fb7a29','#36bdbd','#5486ee','#e861a1','#ab75e9','#f98c31','#6574ed','#15a98f','#7682e6','#efa332'];
const names={abc:["Bukit Huruf","Alphabet Hills"],numbers:["Pulau Nombor","Number Island"],animals:["Rimba Haiwan","Animal Jungle"],colors:["Taman Pelangi","Rainbow Garden"],syllables:["Kampung Kata","Word Village"],math:["Misi Matematik","Math Mission"],science:["Makmal Ajaib","Wonder Lab"],geography:["Jelajah Dunia","World Explorer"],stories:["Pondok Cerita","Story Cottage"],writing:["Studio Tulis","Tracing Studio"],coloring:["Studio Warna","Art Studio"],memory:["Gua Memori","Memory Cave"],doa:["Taman Adab","Kindness Garden"],jawi:["Dunia Jawi","Jawi World"],quiz:["Istana Ilmu","Knowledge Castle"]};
const art=(key,extra="")=>{let i=artKeys.indexOf(key);return '<span aria-hidden="true" class="game-art '+extra+'" style="--sx:'+((i%4)*100/3)+'%;--sy:'+(Math.floor(i/4)*100/3)+'%"><span>'+ (key==="hero"?"🐯":(D[key]?.icon||"⭐"))+'</span></span>'};
const chooseLabel=(a)=>a<=3?T("Si Kecil","Little Sprout"):a<=6?T("Penjelajah Muda","Young Explorer"):a<=8?T("Wira Cilik","Junior Hero"):T("Juara Ilmu","Knowledge Champion");
const oldChoose=choose,oldParents=parentsPage,oldSaveSettings=saveSettings,oldFlush=flushTime,oldRender=render,oldStart=start,oldBuild=buildQuestions,oldActivity=activityPage,oldHub=hub,oldHome=home,oldSet=setLanguage,oldNorm=normalize,oldComplete=complete,oldFinish=finishPage;
let rounds=10,missionKey="",quest=null,selectedAvatar=null;
function mascot(q){let img=q.avatar;return '<span class="mascot-bubble">'+esc(img)+'</span>'}
normalize=function(s){let n=oldNorm(s);n.entryPin=/^\d{4}$/.test(s.entryPin)?s.entryPin:"";n.profiles.forEach((q,i)=>{q.history=Array.isArray(s.profiles[i].history)?s.profiles[i].history.filter(x=>typeof x==="string").slice(-600):[]});return n}
choose=function(i){if(!state.entryPin){oldChoose(i);return}let d=document.createElement("dialog");d.innerHTML='<form><h2>'+T("Masuk profil","Player login")+'</h2><label class="field">'+T("PIN keluarga","Family PIN")+'<input type="password" inputmode="numeric" maxlength="4" required></label><div class="actions"><button type="button" class="secondary">'+T("Batal","Cancel")+'</button><button class="primary">'+T("Masuk","Enter")+'</button></div></form>';document.body.appendChild(d);d.querySelector('button[type=button]').onclick=()=>d.close();d.querySelector('form').onsubmit=e=>{e.preventDefault();if(d.querySelector('input').value===state.entryPin){d.close();oldChoose(i)}else toast(T("PIN tidak tepat","Incorrect PIN"))};d.onclose=()=>d.remove();d.showModal()}
parentsPage=function(){return oldParents().replace('<button class="primary" onclick="saveSettings()">','<label class="field">'+T("PIN masuk keluarga (pilihan, 4 angka)","Family login PIN (optional, 4 digits)")+'<input id="entrypin" type="password" inputmode="numeric" maxlength="4" value="'+esc(state.entryPin||"")+'"></label><button class="primary" onclick="saveSettings()">')}
saveSettings=function(){let pin=$("entrypin")?.value||"";if(pin&&!/^\d{4}$/.test(pin)){toast(T("PIN mesti 4 angka","PIN must be 4 digits"));return}state.entryPin=pin;oldSaveSettings()}
function badgeTier(q){return q.stars>=100?T("Juara Emas","Gold Champion"):q.stars>=50?T("Wira Perak","Silver Hero"):q.stars>=20?T("Peneroka Gangsa","Bronze Explorer"):T("Pelatih Bintang","Star Trainee")}
function adventureHead(title,subtitle,back="hub()"){return '<div class="adventure-head"><button class="small" onclick="'+back+'">‹ '+T("Kembali","Back")+'</button><div><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p></div><span class="starbank">⭐ '+p().stars+'</span></div>'}
header=function(){return '<header><button class="brand" onclick="home()"><span class="logo">✦</span><span>Little Genius<span class="brand-small">ADVENTURE CLUB</span></span></button><div class="toolbar"><div class="lang"><button class="'+(state.lang==="ms"?"on":"")+'" onclick="setLanguage(\'ms\')">BM</button><button class="'+(state.lang==="en"?"on":"")+'" onclick="setLanguage(\'en\')">EN</button></div><button class="small" onclick="installHelp()" aria-label="'+T("Pemasangan","Install")+'">📲</button><button class="small" onclick="parentGate()">🔒 '+T("Ibu bapa","Parents")+'</button></div></header>'}
profilePage=function(){return '<section class="welcome"><div class="welcome-copy"><span class="welcome-kicker">★ LITTLE GENIUS CLUB ★</span><h1>'+T("Dunia ajaib menanti kamu!","A world of wonder awaits!")+'</h1><p>'+T("Mari bermain, meneroka dan kumpul bintang bersama kawan rimba!","Play, explore and collect stars with your jungle friends!")+'</p></div><div class="hero-mascot">'+art("hero","hero-sprite")+'<span class="float-star">✦</span></div></section><div class="section-head"><h2>'+T("Siapa nak belajar?","Who’s learning today?")+'</h2><button class="small" onclick="parentGate()">⚙ '+T("Urus profil","Manage profiles")+'</button></div><div class="profiles">'+state.profiles.map((q,i)=>'<button class="profile player-card player-'+i+'" onclick="choose('+i+')"><span class="avatar">'+mascot(q)+'</span><strong>'+esc(q.name)+'</strong><span class="meta">'+q.age+' '+T("tahun","years")+' · ⭐ '+q.stars+'</span><span class="play">'+T("Jom main!","Let's play!")+' ▶</span></button>').join("")+'</div>'+notice()}
hubPage=function(){if(limitHit())return '<div class="panel center"><div class="bigvisual">🌙</div><h2>'+T("Masa berehat!","Time for a break!")+'</h2><button class="primary" onclick="home()">'+T("Tukar profil","Switch profile")+'</button></div>';let q=p(),order=q.age<=3?["abc","numbers","animals","colors","memory","coloring","writing","stories","syllables","math","doa","jawi","science","geography","quiz"]:q.age<=6?["abc","numbers","syllables","animals","colors","math","writing","memory","stories","coloring","science","doa","jawi","geography","quiz"]:["math","science","geography","quiz","syllables","memory","stories","jawi","doa","writing","abc","numbers","animals","colors","coloring"];return '<div class="adventure-banner"><div><span class="welcome-kicker">'+chooseLabel(q.age)+' · '+q.age+' '+T("tahun","years")+'</span><h1>'+T("Hai","Hi")+', '+esc(q.name)+'! 👋</h1><p>'+T("Pilih sebuah dunia untuk mulakan misi kamu.","Pick a world to start your mission.")+'</p><div class="stats"><span class="starbank">⭐ '+q.stars+'</span><button class="treasure" onclick="showRewards()">🏆 '+T("Koleksi","Collection")+'</button></div></div><div class="hero-mascot">'+art("hero","hero-sprite")+'</div></div><div class="section-head"><h2>'+T("Peta pengembaraan","Adventure map")+'</h2><button class="small" onclick="home()">'+T("Tukar profil","Switch player")+'</button></div><div class="world-grid">'+order.map(k=>'<button class="world-tile" style="--world:'+worldColors[artKeys.indexOf(k)]+'" onclick="world(\''+k+'\')">'+art(k)+'<div class="world-name">'+names[k][state.lang==="ms"?0:1]+'</div><div class="world-sub">'+D[k][state.lang]+' '+(q.done[k]?'· ⭐ '+q.done[k]:'')+'</div><span class="world-arrow">▶</span></button>').join("")+'</div>'+notice()}
function showRewards(){screen="rewards";render()}
function rewardPage(){let q=p();return adventureHead(T("Koleksi bintang","Star collection"),badgeTier(q))+'<div class="panel center reward-box"><div class="bigvisual">🏆</div><h1>'+q.stars+' ⭐</h1><p>'+T("Setiap misi membawa bintang baharu!","Every mission earns new stars!")+'</p><div class="reward-grid">'+[["🌱",5,T("Si Comel","Sprout")],["🧭",20,T("Peneroka","Explorer")],["🛡️",50,T("Wira","Hero")],["👑",100,T("Juara","Champion")],["💎",200,T("Permata","Gem")],["🚀",500,T("Legenda","Legend")]].map(([icon,n,label])=>'<div class="reward '+(q.stars<n?"dim":"")+'"><span>'+icon+'</span><b>'+label+'</b><small>⭐ '+n+'</small></div>').join("")+'</div></div>'}
function world(k){flushTime();stopAudio();if(limitHit()){hub();return}missionKey=k;screen="world";game=null;lastTick=Date.now();render()}
const modes={
 learn:["📚","Kad Ajaib","Magic Cards"],quiz:["🎯","Teka & Pilih","Pick & Guess"],pair:["🧩","Padankan Pasangan","Match Pairs"],sequence:["🚂","Susun & Bina","Build a Sequence"],listen:["🔊","Dengar & Cari","Listen & Find"],count:["🍓","Kira Objek","Count Objects"],pattern:["🌈","Sambung Corak","Complete the Pattern"],memory:["🃏","Kad Memori","Memory Cards"],writing:["✏️","Surih Huruf","Trace Letters"],coloring:["🖍️","Bengkel Warna","Colour Workshop"],stories:["📖","Baca Cerita","Story Time"]};
function modeList(k){if(k==="writing")return ["writing","sequence","pattern"];if(k==="coloring")return ["coloring","pattern"];if(k==="memory")return ["memory","pair","pattern"];if(k==="stories")return ["stories","pattern"];if(k==="math")return ["quiz","count","sequence","pattern"];if(k==="numbers")return ["learn","count","listen","sequence","quiz"];if(["science","geography","quiz"].includes(k))return ["quiz","pattern","sequence"];if(k==="syllables")return ["learn","quiz","sequence","pair"];if(k==="animals"||k==="colors")return ["learn","quiz","pair","listen","pattern"];if(k==="jawi"||k==="doa")return ["learn","quiz","pair"];return ["learn","quiz","pair","listen","sequence","pattern"]}
function worldPage(){let k=missionKey;return adventureHead(names[k][state.lang==="ms"?0:1],D[k][state.lang])+'<section class="world-intro" style="--world:'+worldColors[artKeys.indexOf(k)]+'">'+art(k)+'<div><h1>'+D[k][state.lang]+'</h1><p>'+T("Pilih permainan kegemaran kamu!","Choose how you want to play!")+'</p></div></section><div class="round-picker"><b>'+T("Bilangan pusingan","Mission length")+'</b>'+[5,10,20,0].map(n=>'<button class="'+(rounds===n?"selected":"")+'" onclick="rounds='+n+';render()">'+(n===0?'∞':n)+'</button>').join("")+'</div><div class="mode-grid">'+modeList(k).map(m=>'<button class="mode-card mode-'+m+'" onclick="launch(\''+m+'\')"><span class="mode-icon">'+modes[m][0]+'</span><span><b>'+modes[m][state.lang==="ms"?1:2]+'</b><small>'+T("Mula misi","Start mission")+'</small></span><strong>▶</strong></button>').join("")+'</div>'}
render=function(){if(!["world","rewards"].includes(screen)){oldRender();return}document.documentElement.lang=state.lang;$("app").innerHTML=header()+'<main>'+(screen==="world"?worldPage():rewardPage())+'</main>'}
const shuffle2=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function uniqueChoices(answer,other,n=4){return shuffle2([answer,...shuffle2([...new Set(other.filter(x=>x!==answer))]).slice(0,n-1)])}
function gamePool(k){let arr=getItems(k);if(arr.length)return arr;if(k==="memory")return D.animals.items;return D.colors.items}
function questionId(q){return JSON.stringify([q.visual,q.prompt,q.answer,q.kind||""])}
function remember(q){let h=p().history||(p().history=[]);h.push(questionId(q));if(h.length>600)h.splice(0,h.length-600);save()}
function nonrecent(generate){let q,history=p().history||[];for(let i=0;i<80;i++){q=generate();if(!history.includes(questionId(q)))return q}return q}
function numericTask(k,mode){let limit=age()<=3?5:age()<=6?12:age()<=8?30:100,a=1+rand(limit),b=1+rand(limit);if(mode==="quiz"&&age()>=8&&rand(4)===0){let cost=1+rand(15),qty=2+rand(8),ans=cost*qty;return {visual:"🛒 RM"+cost+" × "+qty,prompt:T("Berapakah jumlah harga dalam RM?","What is the total price in RM?"),answer:String(ans),options:uniqueChoices(String(ans),[ans+cost,ans-cost,ans+qty,ans+1].map(String)),kind:"money"}}if(mode==="count"){let icons=["🍓","🥭","🐟","⭐","🥥","🦋","🍌","🌺","🪙"],n=1+rand(Math.min(limit,20)),icon=icons[rand(icons.length)];return {visual:icon.repeat(n),prompt:T("Berapa banyak objek?","How many objects?"),answer:String(n),options:uniqueChoices(String(n),Array.from({length:Math.min(limit,20)+1},(_,i)=>String(i))),kind:"count"}}let op=age()<=3?"+":age()<=7?["+","−"][rand(2)]:age()<=8?["+","−","×"][rand(3)]:["+","−","×","÷"][rand(4)];if(op==="−"&&b>a)[a,b]=[b,a];if(op==="×"){a=1+rand(12);b=1+rand(age()<=8?6:12)}if(op==="÷"){b=1+rand(12);a=b*(1+rand(12))}if(age()<4){a=1+rand(4);b=1+rand(5-a)}else if(age()<7&&op==="+"){a=1+rand(9);b=1+rand(10-a)}let ans=op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:a/b;let others=Array.from({length:13},(_,i)=>String(Math.max(0,ans+i-6)));return {visual:age()<=3?"🍎".repeat(a)+" + "+"🍎".repeat(b):a+" "+op+" "+b+" = ?",prompt:T("Pilih jawapan yang betul!","Choose the correct answer!"),answer:String(ans),options:uniqueChoices(String(ans),others,age()<=3?3:4),kind:"math"}}
function patternTask(){let icons=shuffle2(["🌺","🐯","🥭","🦋","🚀","⭐","💎","🐟","🥥","🐸"]),period=age()<=3?2:age()<=6?2+rand(2):3+rand(2),arr=icons.slice(0,period),length=period*2+rand(period),ans=arr[length%period];return {visual:Array.from({length},(_,i)=>arr[i%period]).join(" ")+" ❓",prompt:T("Apakah yang datang selepas ini?","What comes next?"),answer:ans,options:uniqueChoices(ans,icons,age()<=3?3:4),kind:"pattern"}}
function sequenceTask(k){if(["numbers","math","science","geography","quiz","memory","coloring","stories"].includes(k)){let step=age()<=3?1:1+rand(age()<=6?3:10),first=1+rand(age()<=3?4:age()<=6?20:60),answer=String(first+step*3);return {visual:[first,first+step,first+step*2,"?"].join("  ·  "),prompt:T("Sambung turutan nombor","Continue the number sequence"),answer,options:uniqueChoices(answer,[first+step,first+step*2,first+step*4,first+step*5,first+step*3+1].map(String)),kind:"sequence"}}if(k==="syllables"){let x=D.syllables.items[rand(D.syllables.items.length)],word=x[state.lang==="ms"?1:2],parts=word.split("-");if(parts.length>1)return {visual:x[0]+"  "+parts.slice(0,-1).join(" - ")+" - ?",prompt:T("Lengkapkan suku kata","Complete the word"),answer:parts.at(-1),options:uniqueChoices(parts.at(-1),D.syllables.items.flatMap(v=>v[state.lang==="ms"?1:2].split("-"))),kind:"word"}}let i=rand(23),ans=String.fromCharCode(65+i+3);return {visual:[i,i+1,i+2].map(v=>String.fromCharCode(65+v)).join("  ·  ")+"  ·  ?",prompt:T("Huruf mana seterusnya?","Which letter comes next?"),answer:ans,options:uniqueChoices(ans,Array.from({length:26},(_,j)=>String.fromCharCode(65+j))),kind:"sequence"}}
function vocabularyTask(k,listen=false){let list=gamePool(k),idx=state.lang==="ms"?1:2;let available=list.map((x,i)=>({x,i})).filter(({i})=>!listen||OFFLINE_ASSETS.includes("./audio/"+(state.lang==="ms"?"ms-":"")+k+"-"+i+".mp3"));if(!available.length)available=list.map((x,i)=>({x,i}));let {x,i}=available[rand(available.length)],reverse=listen||rand(2)===0&&k!=="numbers",answer=reverse?x[0]:x[idx],others=list.map(v=>reverse?v[0]:v[idx]);return {visual:listen?"🔊":reverse?x[idx]:x[0],prompt:listen?T("Dengar sebutan, kemudian pilih gambar","Listen, then choose the picture"):reverse?T("Pilih gambar yang sepadan","Pick the matching picture"):T("Pilih nama yang betul","Choose the correct name"),answer,options:uniqueChoices(answer,others,age()<=3?3:4),kind:listen?"listen":"vocab",audio:k+"-"+i,speech:x[idx]}}
function generate(k,mode){return nonrecent(()=>{if(mode==="count"||k==="math"&&mode==="quiz")return numericTask(k,mode);if(mode==="pattern")return patternTask();if(mode==="sequence")return sequenceTask(k);if(mode==="listen")return vocabularyTask(k,true);if(["science","geography","quiz"].includes(k)){let x=oldBuild(k,20);return x[rand(x.length)]}return vocabularyTask(k)})}
function launch(mode){flushTime();if(limitHit()){hub();return}let k=missionKey;lastTick=Date.now();if(["learn","memory","writing","coloring","stories"].includes(mode)){oldStart(k,mode);return}screen="activity";moduleKey=k;game={mode:"adventure",kind:mode,index:0,score:0,answered:false,finished:false,total:rounds||Infinity};if(mode==="pair"){newPair()}else{game.q=generate(k,mode)}render()}
function newPair(){let list=gamePool(moduleKey),idx=state.lang==="ms"?1:2,n=age()<=3?3:age()<=6?4:5;let used=new Set(),arr=shuffle2(list).filter(x=>{if(used.has(x[0])||used.has(x[idx]))return false;used.add(x[0]);used.add(x[idx]);return true}).slice(0,n);if(moduleKey==="abc")arr=shuffle2(Array.from({length:26},(_,i)=>[String.fromCharCode(97+i),String.fromCharCode(65+i),String.fromCharCode(65+i)])).slice(0,n);game.left=arr.map(x=>x[0]);game.right=shuffle2(game.left.map((_,i)=>i));game.labels=arr.map(x=>x[idx]);game.matched=[];game.selected=-1;game.pairWrong=false}
function pairPick(side,i){if(side==="left"){if(game.matched.includes(i))return;game.selected=i;game.pairWrong=false}else if(game.selected>=0&&!game.matched.includes(i)){if(game.selected===i){game.matched.push(i);game.selected=-1;game.score++;award(1);game.pairWrong=false;if(game.matched.length===game.left.length)game.answered=true}else{game.pairWrong=true;game.selected=-1}}render()}
function answerAdventure(i){if(game.answered)return;let q=game.q;game.answered=true;game.choice=i;game.correct=q.options[i]===q.answer;if(game.correct){game.score++;award(1)}remember(q);render()}
function advanceAdventure(){if(!game.answered)return;game.index++;if(game.index>=game.total){complete(moduleKey,3);game.finished=true}else{game.answered=false;game.choice=-1;if(game.kind==="pair")newPair();else game.q=generate(moduleKey,game.kind)}render()}
function stopMission(){if(game?.mode==="adventure"){if(game.finished)return;complete(moduleKey,1);game.finished=true;render()}else world(moduleKey)}
function playAdventureAudio(){let q=game.q;if(q?.audio)playClip(q.audio,q.speech)}
function adventurePage(){let g=game,k=moduleKey;if(g.finished)return adventureHead(D[k][state.lang],T("Misi selesai!","Mission complete!"),"world(moduleKey)")+ '<div class="panel center reward-box"><div class="celebrate">🏆</div><h1>'+T("Hebat, wira!","Amazing, hero!")+'</h1><p>'+T("Bintang misi","Mission stars")+' ⭐ '+g.score+'</p><div class="actions"><button class="primary" onclick="world(moduleKey)">'+T("Pilih permainan","Choose game")+'</button><button class="secondary" onclick="missionKey=moduleKey;launch(game.kind)">'+T("Main lagi","Play again")+'</button></div></div>';let top=adventureHead(D[k][state.lang],modes[g.kind][state.lang==="ms"?1:2],"world(moduleKey)")+'<div class="mission-status"><span>🚩 '+T("Misi","Mission")+' '+(g.index+1)+' / '+(g.total===Infinity?'∞':g.total)+'</span><span>⭐ '+g.score+'</span><button class="small" onclick="stopMission()">'+T("Tamat","Finish")+'</button></div><div class="progress"><div style="width:'+(g.total===Infinity?Math.min(100,(g.index%10+1)*10):(g.index+1)/g.total*100)+'%"></div></div>';
if(g.kind==="pair")return top+'<div class="question"><h2>'+T("Sentuh kiri, kemudian pasangan di kanan","Tap left, then match on the right")+'</h2><div class="pair-board"><div>'+g.left.map((v,i)=>'<button class="pair-item '+(g.matched.includes(i)?"matched":g.selected===i?"selected":"")+'" onclick="pairPick(\'left\','+i+')">'+esc(v)+'</button>').join("")+'</div><div>'+g.right.map(i=>'<button class="pair-item '+(g.matched.includes(i)?"matched":"")+'" onclick="pairPick(\'right\','+i+')">'+esc(g.labels[i])+'</button>').join("")+'</div></div><p>'+ (g.answered?T("Semua dipadankan! 🌟","All matched! 🌟"):g.pairWrong?T("Cuba pasangan lain!","Try another pair!"):"")+'</p></div>'+(g.answered?'<div class="actions"><button class="primary" onclick="advanceAdventure()">'+T("Pusingan seterusnya","Next mission")+' ▶</button></div>':'');
let q=g.q;return top+'<div class="question game-question"><div class="bigvisual '+(q.kind==="count"?"count-visual":"")+'">'+esc(q.visual)+'</div><h2>'+esc(q.prompt)+'</h2>'+(q.kind==="listen"?'<button class="primary listen-btn" onclick="playAdventureAudio()">🔊 '+T("Tekan untuk dengar","Tap to listen")+'</button>':'')+'</div><div class="choices game-choices">'+q.options.map((v,i)=>'<button class="choice '+(g.answered?(v===q.answer?"correct":g.choice===i?"wrong":""):"")+'" onclick="answerAdventure('+i+')" '+(g.answered?"disabled":"")+'>'+esc(v)+'</button>').join("")+'</div>'+(g.answered?'<div class="feedback '+(g.correct?"yay":"")+'">'+(g.correct?T("🌟 Syabas! Bintang untuk kamu!","🌟 Great job! A star for you!"):T("💛 Bagus mencuba! Jawapan: ","💛 Good try! Answer: ")+esc(q.answer))+'</div><div class="actions"><button class="primary" onclick="advanceAdventure()">'+T("Seterusnya","Next")+' ▶</button></div>':'')}
activityPage=function(){if(limitHit()){screen="hub";return hubPage()}if(game?.mode==="adventure")return '<div class="playarea">'+adventurePage()+'</div>';return oldActivity().replace('onclick="hub()"','onclick="world(moduleKey)"')}
setLanguage=function(l){if(screen==="activity"&&game?.mode==="adventure"){stopAudio();state.lang=l;save();game.answered=false;if(game.kind==="pair")newPair();else game.q=generate(moduleKey,game.kind);render();return}oldSet(l)}
// Original Malaysia-oriented knowledge questions, not imported from other games.
GEO.push(
["🌺","Apakah bunga kebangsaan Malaysia?","What is Malaysia's national flower?",["Bunga raya","Mawar","Teratai","Orkid"],["Hibiscus","Rose","Lotus","Orchid"]],
["🗻","Gunung Kinabalu terletak di negeri mana?","Which state is Mount Kinabalu in?",["Sabah","Johor","Perlis","Melaka"],["Sabah","Johor","Perlis","Melaka"]],
["🌉","Pulau Pinang terkenal dengan jambatan yang merentasi apa?","Penang's famous bridges cross what?",["Laut","Gurun","Gunung","Tasik"],["Sea","Desert","Mountain","Lake"]],
["🧭","Sarawak terletak di pulau besar mana?","Sarawak lies on which large island?",["Borneo","Sumatera","Jawa","Luzon"],["Borneo","Sumatra","Java","Luzon"]]);
SCI.push(
["🌧️","Apabila hujan turun, air datang dari mana?","Where does rain fall from?",["Awan","Batu","Buku","Kereta"],["Clouds","Rocks","Books","Cars"]],
["🐣","Haiwan manakah menetas daripada telur?","Which animal hatches from an egg?",["Ayam","Kucing","Kambing","Lembu"],["Chicken","Cat","Goat","Cow"]],
["🌳","Bahagian pokok yang menyerap air dari tanah?","Which part of a plant absorbs water from soil?",["Akar","Bunga","Buah","Daun"],["Roots","Flowers","Fruit","Leaves"]],
["🦷","Bahagian badan yang membantu kita mengunyah makanan?","Which body part helps us chew?",["Gigi","Hidung","Telinga","Rambut"],["Teeth","Nose","Ears","Hair"]],
["🔥","Apakah bentuk tenaga yang menyebabkan tangan terasa panas?","What form of energy makes your hands feel warm?",["Haba","Bunyi","Cahaya sahaja","Magnet"],["Heat","Sound","Light only","Magnet"]]);
GENERAL.push(
["🪙","Apakah nama mata wang Malaysia?","What is Malaysia's currency?",["Ringgit","Dolar","Yen","Euro"],["Ringgit","Dollar","Yen","Euro"]],
["🚸","Apakah yang patut dilakukan sebelum melintas jalan?","What should you do before crossing a road?",["Berhenti dan lihat kiri kanan","Berlari terus","Tutup mata","Bermain telefon"],["Stop and look both ways","Run across","Close your eyes","Play on a phone"]],
["🥭","Buah manakah mempunyai isi kuning dan biji besar?","Which fruit has yellow flesh and a large seed?",["Mangga","Anggur","Strawberi","Beri biru"],["Mango","Grapes","Strawberry","Blueberry"]],
["🐯","Haiwan hutan manakah berbelang hitam dan jingga?","Which forest animal has black and orange stripes?",["Harimau","Tapir","Gajah","Kancil"],["Tiger","Tapir","Elephant","Mouse deer"]]);
// Hands-on workshops. Each board is generated locally.
const workshops={
 abc:['🔤','Bina perkataan','Build a word'],syllables:['🌴','Jambatan suku kata','Word bridge'],animals:['🐾','Rumah haiwan','Animal homes'],colors:['🫧','Buih pelangi','Rainbow bubbles'],math:['🛍️','Pasar pagi','Morning market'],numbers:['🧺','Dusun buah','Fruit orchard'],science:['🌿','Detektif alam','Nature detectives'],geography:['🌏','Pasport dunia','World passport'],writing:['✏️','Bina abjad','Build the alphabet'],memory:['🧩','Gambar tersembunyi','Hidden picture'],coloring:['🎨','Batik warna','Batik studio'],stories:['📚','Susun cerita','Story sequence'],doa:['🌟','Adab harian','Everyday manners'],jawi:['🌙','Bintang Jawi','Jawi stars'],quiz:['🚢','Pelabuhan sibuk','Busy harbour']};
const baseModes=modeList,baseLaunch=launch,basePage=activityPage,baseLang=setLanguage;
modes.work=['🪁','Bengkel','Workshop'];modes.pair=['🧩','Tarik dan padankan','Drag and match'];
modeList=function(k){modes.work=workshops[k];return ['work',...baseModes(k).filter(m=>!['sequence','pattern'].includes(m)||m==='pattern'&&['memory','colors','math','numbers'].includes(k)||m==='sequence'&&['abc','numbers','math','syllables','writing'].includes(k))]}
const pick=a=>a[rand(a.length)],tr=a=>a[state.lang==='ms'?0:1],itemName=x=>x[state.lang==='ms'?1:2];
function board(k,variant){
 const size=age()<4?2:age()<7?3:4;
 let b={pieces:[],slots:[],used:[],filled:[],selected:-1,hint:'',kind:k,scene:'',task:T('Seret ke tempat yang betul.','Drag each piece into place.')};
 function match(pairs){b.pieces=shuffle2(pairs.map(([v],i)=>[v,i]));b.slots=pairs.map(x=>x[1])}
 function sort(groups){let set=shuffle2(groups).slice(0,Math.min(size,groups.length));b.slots=set.map(x=>tr(x));b.pieces=shuffle2(set.flatMap((x,i)=>shuffle2(Array.from(x[2])).slice(0,age()<4?1:2).map(v=>[v,i])));b.sort=true}
 if(variant==='pair'||['jawi','doa','geography'].includes(k)){
 let list=k==='geography'?[['🇲🇾','Malaysia','Malaysia'],['🇯🇵','Jepun','Japan'],['🇸🇬','Singapura','Singapore'],['🇹🇭','Thailand','Thailand'],['🇮🇩','Indonesia','Indonesia'],['🇨🇳','China','China'],['🇮🇳','India','India'],['🇦🇺','Australia','Australia']]:gamePool(k);
 let a=shuffle2(list).slice(0,k==='doa'?2:size);
 match(a.map(x=>k==='abc'?[x[1][0].toLowerCase(),x[1][0]]:[x[0],itemName(x)]));b.task=T('Seret setiap kepingan ke pasangannya.','Drag each piece to its partner.');b.pair=true
 }else if(k==='animals'){sort([['🌊 Air','🌊 Water','🐠🐬🐋🦈'],['🌳 Darat','🌳 Land','🐘🐅🦓🦒']]);b.task=T('Bawa haiwan pulang ke habitatnya.','Bring the animals home.')}
 else if(k==='science'){sort([['🌱 Benda hidup','🌱 Living things','🐌🌳🐝🌻🐢'],['🪨 Benda bukan hidup','🪨 Non-living things','🪑🧲🚲🎸⏰']]);b.task=T('Asingkan benda hidup dan benda bukan hidup.','Sort living and non-living things.')}
 else if(k==='quiz'){sort([['🛣️ Darat','🛣️ Land','🚲🚗🚕🚂'],['🌊 Air','🌊 Water','🚤🚢🛶'],['☁️ Udara','☁️ Air','🚁🛩🚀']]);b.task=T('Hantar kenderaan ke laluan yang betul.','Send each vehicle along the right route.')}
 else if(k==='math'||k==='numbers'){
 let shop=k==='math'&&age()>5,n=1+rand(shop?(age()>8?35:10):age()<4?3:age()<7?6:10),fruit=pick(['🍊','🍎','🍌','🥭','🍐']);b.goal=n;b.sum=0;b.shop=shop;b.scene=shop?'🏪 '+fruit+' RM'+n:'🧺 '+n+' × '+fruit;b.task=shop?T('Bayar jumlah yang tepat.','Pay the exact price.'):T('Seret buah ke dalam bakul.','Drag the fruit into the basket.');b.slots=[shop?'🛍️':'🧺'];b.pieces=shop?[1,5,10,20].filter(x=>x<=Math.max(5,n)).map(x=>['RM'+x,0,x]):Array.from({length:n+1},()=>[fruit,0,1]);b.sort=true
 }else if(k==='colors'){let pool=shuffle2(D.colors.items.slice(0,6)).slice(0,size);let target=pick(pool);b.target=target[0];b.pieces=shuffle2([...pool,...pool]).map(x=>[x[0],0]);b.task=T('Pecahkan semua buih berwarna ','Pop all the bubbles coloured ')+itemName(target).toLowerCase()+'!';b.scene=b.target;b.clip='colors-'+D.colors.items.indexOf(target)}
 else if(k==='memory'){let n=age()<7?2:3;b.art=rand(16);b.grid=n;match(Array.from({length:n*n},(_,i)=>[i,i+1]));b.task=T('Cantumkan kepingan gambar.','Put the picture together.')}
 else if(k==='coloring'){b.paint=0;b.cells=Array(16).fill(-1);b.task=T('Pilih warna dan warnakan setiap corak.','Choose a colour and fill each motif.');b.motif=pick(['✿','❖','✸','✤'])}
 else if(k==='stories'){let i=rand(STORIES.length),s=STORIES[i];b.scene=s[state.lang];b.book=i;match(s.pages.map((x,j)=>[x[0]+' '+itemName(x),j+1]));b.task=T('Susun peristiwa dari awal hingga akhir.','Put the events in story order.')}
 else {let a;if(k==='writing'||k==='abc'&&age()<4){let i=rand(27-size);a=Array.from({length:size},(_,j)=>String.fromCharCode(65+i+j));b.scene=a.join('  ');b.task=T('Susun huruf mengikut urutan.','Put the letters in order.')}
 else{let list=k==='abc'?getItems('abc'):D.syllables.items,x=pick(list.filter(v=>itemName(v).replace(/^. · /,'').length<=(age()<7?5:10)));let w=itemName(x).replace(/^. · /,'').toLowerCase();a=k==='syllables'&&w.includes('-')?w.split('-'):Array.from(w.replaceAll('-',''));b.scene=x[0]+(age()<7?' '+a.join(''):'');b.clip=k+'-'+list.indexOf(x);b.say=w.replaceAll('-','');b.task=T('Bina perkataan dari kiri ke kanan.','Build the word from left to right.')}
 match(a.map((v,i)=>[v,i+1]));b.word=true}
 return b
}
function freshBoard(){let g=game,b;for(let i=0;i<10;i++){b=board(moduleKey,g.kind);let key=JSON.stringify([b.scene,b.slots,b.art,b.pieces]);if(key!==g.previous){g.previous=key;break}}g.b=b;g.answered=false}
launch=function(m){if(!['work','pair','twins'].includes(m))return baseLaunch(m);flushTime();if(limitHit())return hub();moduleKey=missionKey;screen='activity';game={mode:'hands',kind:m,index:0,score:0,total:rounds||Infinity};freshBoard();render()}
setLanguage=function(l){if(screen==='activity'&&game?.mode==='hands'){stopAudio();state.lang=l;save();if(!game.finished){if(game.answered){nextBoard();return}freshBoard()}render()}else baseLang(l)}
function placed(b,i,j){
 if(!b.pieces[i]||b.used.includes(i)||j<0||j>=b.slots.length)return false;
 let [v,id,n]=b.pieces[i];if(!b.sort&&b.filled[j]!=null)return false;
 if(id!==j&&!(b.word&&b.pieces.some(x=>x[1]===j&&x[0]===v)))return false;
 if(b.goal&&b.sum+n>b.goal)return false;
 if(!b.shop)b.used.push(i);if(b.goal)b.sum+=n;
 if(b.sort)b.filled[j]=(b.filled[j]||'')+(b.shop?'':v);else b.filled[j]=i;
 return true
}
function won(b){return b.twins?b.pieces.every(([v],i)=>v===b.pieces[i^1][0]):b.cells?!b.cells.includes(-1):b.goal?b.sum===b.goal:b.target?b.used.length===2:b.used.length===b.pieces.length}
function checkBoard(ok){let g=game,b=g.b;b.selected=-1;b.hint=ok?'':T('Cuba lagi. Kamu boleh!','Try again. You can do it!');if(ok&&won(b)&&!g.answered){g.answered=true;g.score++;award(1)}render()}
function dropPiece(j){let g=game;if(g?.mode!=='hands'||g.answered||g.b.selected<0)return;if(g.b.twins){let b=g.b,i=b.selected;[b.pieces[i],b.pieces[j]]=[b.pieces[j],b.pieces[i]];checkBoard(true);return}checkBoard(placed(g.b,g.b.selected,j))}
function selectPiece(i){let g=game,b=g.b;if(g.answered||b.used.includes(i))return;if(b.twins&&b.selected>=0)return dropPiece(i);if(b.target){let ok=b.pieces[i][0]===b.target;if(ok)b.used.push(i);return checkBoard(ok)}b.selected=i;b.hint='';render()}
function dye(i){if(game.answered)return;game.b.cells[i]=game.b.paint;checkBoard(true)}
function nextBoard(){if(!game.answered||game.finished)return;stopAudio();if(++game.index>=game.total){game.finished=true;complete(moduleKey,2)}else freshBoard();render()}
function endBoard(){if(game.finished)return;if(game.score)complete(moduleKey,0);game.finished=true;render()}
function tile(b,i){let n=b.grid,x=(b.art%4*n+i%n)/(4*n-1),y=(Math.floor(b.art/4)*n+Math.floor(i/n))/(4*n-1);return '<span class="fragment" style="background-position:'+x*100+'% '+y*100+'%;background-size:'+400*n+'%"></span>'}
function handsPage(){
 let g=game,b=g.b,k=moduleKey,title=g.kind==='twins'?modes.twins:g.kind==='pair'?modes.pair:workshops[k],top=adventureHead(itemName(title),D[k][state.lang],'world(moduleKey)');
 if(g.finished)return top+'<div class="panel center"><div class="celebrate">🏆</div><h2>'+T('Misi selesai','Mission complete')+' · ⭐ '+g.score+'</h2><div class="actions"><button class="primary" onclick="launch(game.kind)">'+T('Main lagi','Play again')+'</button><button class="secondary" onclick="world(moduleKey)">'+T('Kembali','Back')+'</button></div></div>';
 let paint=['#fa596d','#ffae16','#1baa87','#148aed','#8f4ada','#ea55ab'],body='';
 if(b.pair){
 let paths='',left='',right='',n=b.pieces.length;
 b.pieces.forEach(([v,j],i)=>{
 let used=b.used.includes(i),ink=['#e44973','#0286c7','#6e3bca','#038560'][i],y=(i+.5)*100/n,z=(j+.5)*100/n;
 if(used)paths+='<path d="M0 '+y+' C42 '+y+' 58 '+z+' 100 '+z+'" stroke="white" stroke-width="11" vector-effect="non-scaling-stroke"/><path d="M0 '+y+' C42 '+y+' 58 '+z+' 100 '+z+'" stroke="'+ink+'" stroke-width="6" vector-effect="non-scaling-stroke"/>';
 left+='<button '+(used?'disabled style="border-color:'+ink+'"':'data-chip="'+i+'"')+' class="chip" aria-pressed="'+(b.selected===i)+'" onclick="selectPiece('+i+')">'+esc(v)+'</button>';
 });
 b.slots.forEach((v,j)=>{let i=b.filled[j];right+='<button data-port="'+j+'" class="port '+(i!=null?'placed':'')+'" '+(i!=null?'disabled style="border-color:'+['#e44973','#0286c7','#6e3bca','#038560'][i]+'"':'')+' onclick="dropPiece('+j+')">'+esc(v)+'</button>'});
 body='<div class="lines6" style="--rows:'+n+'"><div>'+left+'</div><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+paths+'</svg><div>'+right+'</div></div>';
 }
 else if(b.twins)body='<div class="duo6" style="--pairs:'+b.pieces.length/2+'">'+b.pieces.map(([v],i)=>'<button data-chip="'+i+'" data-port="'+i+'" aria-pressed="'+(b.selected===i)+'" class="chip '+(v===b.pieces[i^1][0]?'paired6':'')+'" onclick="selectPiece('+i+')">'+v+'</button>').join('')+'</div>';
 else if(b.cells)body='<div class="batik">'+b.cells.map((v,i)=>'<button style="color:'+(paint[v]||'#c9d8e4')+'" onclick="dye('+i+')">'+b.motif+'</button>').join('')+'</div><div class="palette">'+paint.map((c,i)=>'<button class="swatch '+(i===b.paint?'on':'')+'" style="background:'+c+'" aria-label="'+T('Warna ','Colour ')+(i+1)+'" onclick="game.b.paint='+i+';render()"></button>').join('')+'</div>';
 else{
 let slots=b.slots.map((v,j)=>{let id=b.filled[j],done=id!=null&&!b.sort;return '<button class="port '+(done?'placed':'')+'" data-port="'+j+'" onclick="dropPiece('+j+')">'+(done?(b.grid?tile(b,b.pieces[id][0]):'<strong>'+esc(b.pieces[id][0])+'</strong>'+(b.pair?' '+esc(v):'')):esc(v))+(b.sort?'<strong>'+(b.shop?'RM'+b.sum:esc(id||''))+'</strong>':'')+'</button>'}).join('');
 let pieces=b.pieces.map(([v],i)=>b.used.includes(i)?(b.target||b.grid?'<span class="chip gone6" aria-hidden="true"></span>':''): '<button data-chip="'+i+'" aria-pressed="'+(i===b.selected)+'" class="chip" onclick="selectPiece('+i+')" style="--delay:-'+i*.37+'s">'+(b.grid?tile(b,v):esc(v))+'</button>').join('');
 body='<div class="ports">'+slots+'</div><div class="chips">'+pieces+'</div>'+(b.goal&&!g.answered?'<button class="secondary" onclick="Object.assign(game.b,{sum:0,filled:[],used:[],selected:-1});render()">↺ '+T('Kosongkan','Empty')+'</button>':'')}
 return top+'<div class="mission-status"><b>🚩 '+(g.index+1)+' / '+(isFinite(g.total)?g.total:'∞')+'</b><button class="small" onclick="endBoard()">'+T('Tamat','Finish')+'</button></div><section class="playland '+k+' '+(b.grid?'jigsaw':b.target?'bubbles':b.word?'words':'')+'" style="--n:'+(b.grid||2)+'"><div class="brief">'+art(k)+'<h2>'+esc(b.task)+'</h2></div><div class="scene">'+esc(b.scene)+(b.clip?'<button class="small" onclick="playClip(game.b.clip,game.b.say||game.b.task)">🔊 '+T('Dengar','Listen')+'</button>':'')+'</div>'+(g.answered?'<div class="prize">✨ '+T('Syabas!','Well done!')+' ⭐ +1 <button class="primary" onclick="nextBoard()">'+T('Teruskan','Continue')+' ▶</button></div>':'<div role="status">'+esc(b.hint||(b.twins?T('Seret atau sentuh dua gambar untuk bertukar tempat.','Drag or tap two pictures to swap them.') :!b.cells&&!b.target?T('Seret atau sentuh kepingan, kemudian sasarannya.','Drag or tap a piece, then its destination.') :''))+'</div>')+body+'</section>'
}
activityPage=function(){if(limitHit()){screen='hub';return hubPage()}if(game?.mode!=='hands')return basePage();return '<div class="playarea">'+handsPage()+'</div>'}
if(typeof document.addEventListener==='function'){
 let drag;
 document.addEventListener('pointerdown',e=>{let el=e.target.closest('[data-chip]');if(!el||game?.mode!=='hands'||game.answered||game.b.target||drag)return;drag={el,x:e.clientX,y:e.clientY,id:e.pointerId,g:game};el.setPointerCapture(e.pointerId)});
 document.addEventListener('pointermove',e=>{let d=drag;if(!d||d.id!==e.pointerId)return;let x=e.clientX-d.x,y=e.clientY-d.y;if(Math.hypot(x,y)<5&&!d.move)return;d.move=true;d.el.style.transform='translate('+x+'px,'+y+'px) scale(1.1)';d.el.style.pointerEvents='none';d.el.style.zIndex=50;let port=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-port]');if(!port){let best=29;for(let el of document.querySelectorAll('[data-port]:not(.placed)')){let r=el.getBoundingClientRect(),gap=Math.hypot(Math.max(r.left-e.clientX,0,e.clientX-r.right),Math.max(r.top-e.clientY,0,e.clientY-r.bottom));if(gap<best){best=gap;port=el}}}if(d.port!==port){d.port?.classList.remove('aim');port?.classList.add('aim');d.port=port}});
 function release(e){let d=drag;if(!d||e.pointerId!==d.id)return;drag=null;if(!d.move)return;d.port?.classList.remove('aim');d.el.style.transform=d.el.style.pointerEvents=d.el.style.zIndex='';if(game!==d.g||screen!=='activity')return;let port=e.type==='pointerup'&&d.port;if(port){game.b.selected=+d.el.dataset.chip;dropPiece(+port.dataset.port)}else render()}
 document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release)
}
const oldMenu5=modeList,oldLaunch5=launch,oldActivity5=activityPage,oldRender5=render,oldLang5=setLanguage,oldBoard5=board,oldHands5=handsPage,oldCheck5=checkBoard;
modes.trail=['🐾','Jejak si Belang','Tiger trail'];
modeList=k=>['memory','animals','geography','quiz'].includes(k)?[...oldMenu5(k),'trail']:oldMenu5(k);
function maze5(){
 const n=age()<4?3:age()<7?4:age()<9?5:6;
 let path=[0],right=n-1,down=n-1;
 while(right+down){let step=right&&(!down||rand(2))?1:n;step===1?right--:down--;path.push(path.at(-1)+step)}
 let rocks=Array.from({length:n*n},(_,i)=>!path.includes(i)&&(age()<4||rand(4)>0));
 let g=game;g.n=n;g.path=path;g.rocks=rocks;g.route=[0];g.stars=path.filter((v,i)=>i>0&&i<path.length-1&&i%(age()<4?3:2)===0);g.answered=false;g.tip=''
}
launch=function(m){if(m!=='trail')return oldLaunch5(m);flushTime();if(limitHit())return hub();screen='activity';moduleKey=missionKey;game={mode:'trail',index:0,total:rounds||Infinity,score:0};maze5();render()}
function step5(i){let g=game;if(g?.mode!=='trail'||g.answered||g.finished)return;let j=g.route.at(-1),n=g.n;if(j===i)return;
 if(g.rocks[i]||Math.abs(i%n-j%n)+Math.abs(Math.floor(i/n)-Math.floor(j/n))!==1){g.tip=T('Ikut petak bersebelahan.','Move one square at a time.');return render()}
 g.tip='';g.route.push(i);if(g.route.length>150)g.route.shift();
 if(g.stars.includes(i)){g.stars=g.stars.filter(v=>v!==i);ding5()}
 if(i===n*n-1){if(g.stars.length)g.tip=T('Kutip semua bintang dahulu.','Collect the remaining stars first.');else{g.answered=true;g.score++;award(1);ding5(true)}}render()}
function continue5(){let g=game;if(!g.answered||g.finished)return;if(++g.index>=g.total){complete(moduleKey,2);g.finished=true}else maze5();render()}
function trail5(){let g=game;return '<section class="trail5"><div class="top5"><button class="small" onclick="world(moduleKey)">‹ '+T('Kembali','Back')+'</button><b>🐾 '+itemName(modes.trail)+'</b><span class="starbank">⭐ '+g.score+'</span></div>'+(g.finished?'<div class="panel center"><h1>🏆 '+T('Syabas!','Well done!')+'</h1><button class="primary" onclick="launch(\'trail\')">↻ '+T('Main lagi','Play again')+'</button></div>':'<div class="guide5">'+(g.answered?'<button class="primary" onclick="continue5()">⭐ '+T('Teruskan','Continue')+' ▶</button>':g.tip||T('Bawa Belang kutip ⭐ dan pulang ke 🏡.','Guide Tiger to collect ⭐ and go home 🏡.'))+'</div><div class="maze5" style="--side:'+g.n+'">'+g.rocks.map((r,i)=>'<button data-step="'+i+'" class="'+(r?'rock5':g.route.includes(i)?'path5':'')+'" onclick="step5('+i+')">'+(g.route.at(-1)===i?'🐯':r?['🌴','🌳','🌺'][i%3]:g.stars.includes(i)?'⭐':i===g.n*g.n-1?'🏡':g.route.includes(i)?'🐾':'')+'</button>').join('')+'</div><div class="actions"><button class="secondary" onclick="game.route=[0];game.tip=\'\';render()">↺ '+T('Ke permulaan','To start')+'</button></div>')+'</section>'}
activityPage=function(){if(game?.mode==='trail'&&!limitHit())return trail5();return oldActivity5()}
setLanguage=function(l){if(game?.mode==='trail'&&screen==='activity'){state.lang=l;game.tip='';save();render()}else oldLang5(l)}
let fx5;
function ding5(big=false){try{if(localStorage.getItem('silent5')==='1')return;let a=fx5||=new (window.AudioContext||window.webkitAudioContext)();if(a.state==='suspended')a.resume();let o=a.createOscillator(),v=a.createGain(),t=a.currentTime;o.frequency.setValueAtTime(big?460:330,t);o.frequency.exponentialRampToValueAtTime(big?1250:700,t+.1);v.gain.setValueAtTime(.06,t);v.gain.exponentialRampToValueAtTime(.0001,t+.23);o.connect(v);v.connect(a.destination);o.start(t);o.stop(t+.24)}catch{}}
checkBoard=function(ok){oldCheck5(ok);if(ok)ding5(game.answered)}
board=function(k,m){let b=oldBoard5(k,m);if(b.shop&&age()>=8){let n=rand(10)+1;b.goal=n*100+pick([10,20,50,60,70,80,90]);b.sen=true;b.scene='🏪 '+pick(['🍞','🥛','🥭','🍉'])+' RM'+(b.goal/100).toFixed(2);b.pieces=[10,20,50,100,500].map(x=>[x<100?x+' sen':'RM'+x/100,0,x])}
 if(b.grid)b.task=T('Cantumkan gambar mengikut contoh.','Rebuild the picture shown.');return b}
handsPage=function(){let h=oldHands5(),g=game,b=g.b;if(g.finished)return h;
 if(b.sen)h=h.replace('<strong>RM'+b.sum+'</strong>','<strong>RM'+(b.sum/100).toFixed(2)+'</strong>');
 if(b.grid)h=h.replace(art(moduleKey),art(artKeys[b.art]));
 if(b.goal&&!b.shop)h=h.replace('🧺<strong>','<span class="basket5">🧺</span><strong>').replace('🧺 '+b.goal+' ×','<b>'+b.sum+' / '+b.goal+'</b> ×');
 return h}
render=function(){oldRender5();if(!document.body)return;let play=screen==='activity';document.body.classList.toggle('playing5',play);if(!play)return;
 let g=game;if(g?.answered&&g.correct!==false||g?.finished){let el=document.createElement('div');el.className='burst5';el.setAttribute('aria-hidden','true');el.innerHTML=Array.from({length:16},(_,i)=>'<i style="left:'+i*6+'%;animation-delay:'+i%5*.09+'s">'+['⭐','✨','🌸','🎉'][i%4]+'</i>').join('');$('app').appendChild(el);setTimeout(()=>el.remove(),1500)}
 let toolbar=document.querySelector('.toolbar');if(toolbar){let s=document.createElement('button');s.className='small fx5';s.textContent=localStorage.getItem('silent5')==='1'?'🔇':'🔔';s.setAttribute('aria-label',T('Kesan bunyi','Sound effects'));s.onclick=()=>{let off=s.textContent==='🔔';localStorage.setItem('silent5',off?'1':'0');s.textContent=off?'🔇':'🔔';ding5()};toolbar.appendChild(s)}
}
if(document.addEventListener){
 let finger=null;
 document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-step]'))finger=e.pointerId});
 document.addEventListener('pointermove',e=>{if(e.pointerId!==finger||game?.mode!=='trail')return;let cell=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-step]');if(cell&&!game.rocks[+cell.dataset.step])step5(+cell.dataset.step)});
 for(let evt of ['pointerup','pointercancel'])document.addEventListener(evt,()=>finger=null);
}
const sheets6=['🐠🐬🐋🦈🐘🐅🦓🦒🐱🐶🦁🐵🐰🐄🐸🦋','🍊🍎🍌🥭🍐🍍🥥🌽🚲🚗🚕🚂🚤🚢🛶🚁','🐌🌳🐝🌻🐢🪑🧲🎸⏰🛩🚀🦆🐦🍞🥛🍉'];
const imgs6=new Map();
sheets6.forEach((row,s)=>Array.from(row).forEach((v,i)=>imgs6.set(v,'url("./art'+s+'.webp") '+i%4*100/3+'% '+Math.floor(i/4)*100/3+'% / 400% 400% no-repeat')));
for(let [v,w] of Object.entries({"🐟":"🐠","🐯":"🐅","🐈":"🐱","🐕":"🐶","🐇":"🐰","🐒":"🐵","✈":"🛩","🐳":"🐋"}))imgs6.set(v,imgs6.get(w));
modes.twins=['🍒','Kembar sebaris','Side by side'];
const menu6=modeList,board6=board;
modeList=k=>['animals','memory','colors','numbers'].includes(k)?['work','twins',...menu6(k).slice(1)]:menu6(k);
board=function(k,m){
 if(m!=='twins')return board6(k,m);
 let a=shuffle2(Array.from(k==='animals'?sheets6[0]:k==='numbers'?'123456789':k==='colors'?'🔴🟢🟡🟣🔵🟠':sheets6[2])).slice(0,age()<4?2:age()<7?3:age()<9?4:6);
 let b={twins:true,slots:[],scene:'',used:[],selected:-1,task:T('Susun gambar yang sama bersebelahan.','Put matching pictures side by side.')};
 b.pieces=shuffle2([...a,...a]).map(v=>[v,0]);if(won(b))[b.pieces[0],b.pieces[2]]=[b.pieces[2],b.pieces[0]];return b
}
const draw6=render;
render=function(){
 draw6();if(!document.body||screen!=='activity')return;
 let land=document.querySelector('.playland'),b=game?.b;
 let visual=document.querySelector(".bigvisual");if(visual){let q=game?.q;if(visual.textContent.length>6)visual.classList.add("long6");if(q?.kind==="count"&&!game.answered){visual.innerHTML="";let n=0;for(let v of Array.from(q.visual)){let obj=document.createElement("button");obj.className="count6";obj.textContent=v;obj.onclick=()=>{if(obj.disabled)return;obj.disabled=true;obj.dataset.n=++n;ding5()};visual.append(obj)}}}
 if(land&&b){
 land.classList.add(b.goal?b.shop?'pay6':'fruit6':b.sort?'sort6':b.pair?'pair6':'other6');
 land.style.setProperty('--groups',b.slots.length);
 let remaining=b.pieces.length-b.used.length;
 land.style.setProperty('--cols',remaining>6?4:remaining>4||remaining===3?3:2);
 land.classList.toggle('few6',remaining<=2);
 land.classList.toggle('tiny6',age()<4);
 if(b.sort)land.querySelectorAll('.port').forEach((el,i)=>el.classList.add(b.slots[i].startsWith('🌊')?'sea6':b.slots[i].startsWith('🌳')?'land6':'zone6'));
 if(b.target)land.querySelectorAll('[data-chip]').forEach(el=>{let idx=D.colors.items.findIndex(x=>x[0]===b.pieces[+el.dataset.chip][0]);el.style.setProperty('--paint',['#ff3039','#1876fa','#1ec447','#ffdb15','#a043ff','#ff8714'][idx]);el.setAttribute('aria-label',itemName(D.colors.items[idx]))});
 }
 for(let el of document.querySelectorAll('.chip,.port strong,.scene,.bigvisual,.choice,.mem,.count6,.maze5 button')){
  for(let node of [...el.childNodes]){
   if(node.nodeType!==3||!Array.from(node.data).some(v=>imgs6.has(v)))continue;
   let f=document.createDocumentFragment();
   for(let v of Array.from(node.data.replace(/🛩️/gu,'🛩'))){
    if(!imgs6.has(v)){f.append(v);continue}
    let s=document.createElement('span');s.className='pic6';s.setAttribute('role','img');s.setAttribute('aria-label',v);s.style.background=imgs6.get(v);f.append(s)
   }
   node.replaceWith(f)
  }
  if(el.querySelector('.pic6'))el.classList.add('drawn6')
 }
}
;
init();
