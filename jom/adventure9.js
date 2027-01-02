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
function ding5(big=false){try{if(localStorage.getItem('jom-silent5')==='1')return;let a=fx5||=new (window.AudioContext||window.webkitAudioContext)();if(a.state==='suspended')a.resume();let o=a.createOscillator(),v=a.createGain(),t=a.currentTime;o.frequency.setValueAtTime(big?460:330,t);o.frequency.exponentialRampToValueAtTime(big?1250:700,t+.1);v.gain.setValueAtTime(.06,t);v.gain.exponentialRampToValueAtTime(.0001,t+.23);o.connect(v);v.connect(a.destination);o.start(t);o.stop(t+.24)}catch{}}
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
 let toolbar=document.querySelector('.toolbar');if(toolbar){let s=document.createElement('button');s.className='small fx5';s.textContent=localStorage.getItem('jom-silent5')==='1'?'🔇':'🔔';s.setAttribute('aria-label',T('Kesan bunyi','Sound effects'));s.onclick=()=>{let off=s.textContent==='🔔';localStorage.setItem('jom-silent5',off?'1':'0');s.textContent=off?'🔇':'🔔';ding5()};toolbar.appendChild(s)}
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
const bank7={"ms": ["ibu", "ayah", "emak", "abah", "adik", "abang", "kakak", "nenek", "datuk", "bapa", "anak", "bayi", "saya", "kita", "kami", "kamu", "dia", "anda", "awak", "mereka", "itu", "ini", "apa", "siapa", "mana", "sini", "sana", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh", "mata", "kaki", "gigi", "pipi", "bibir", "dagu", "jari", "siku", "kuku", "muka", "dahi", "bahu", "rambut", "hidung", "telinga", "tangan", "badan", "perut", "leher", "dada", "kepala", "lutut", "lidah", "mulut", "kulit", "hati", "otak", "tulang", "tumit", "tapak", "pinggang", "betis", "kening", "misai", "janggut", "lengan", "paha", "pusat", "rusuk", "sendi", "nadi", "darah", "pinggul", "pinggan", "bola", "buku", "baju", "topi", "susu", "nasi", "roti", "ikan", "ayam", "itik", "kuda", "rusa", "katak", "rumah", "meja", "kerusi", "pintu", "tingkap", "air", "api", "batu", "kayu", "daun", "bunga", "pokok", "akar", "buah", "pasir", "bumi", "awan", "bulan", "laut", "langit", "tanah", "hujan", "kilat", "angin", "pagi", "petang", "malam", "siang", "hari", "tahun", "masa", "jam", "minit", "saat", "esok", "semalam", "lusa", "panas", "sejuk", "suam", "dingin", "basah", "kering", "terang", "gelap", "lampu", "kipas", "lilin", "tilam", "bantal", "selimut", "katil", "sofa", "tikar", "almari", "peti", "beg", "bakul", "kertas", "pen", "pensel", "pemadam", "pembaris", "warna", "cat", "berus", "gam", "tali", "kain", "butang", "zip", "kasut", "stoking", "selipar", "skirt", "seluar", "tudung", "samping", "songkok", "kebaya", "batik", "sutera", "kapas", "getah", "besi", "kaca", "emas", "perak", "gangsa", "keluli", "plastik", "lembu", "kambing", "kerbau", "arnab", "gajah", "harimau", "singa", "monyet", "burung", "kucing", "anjing", "kancil", "ular", "sotong", "udang", "ketam", "penyu", "semut", "lipas", "nyamuk", "lalat", "cacing", "lebah", "siput", "belalang", "tupai", "biawak", "buaya", "badak", "zirafah", "panda", "beruang", "landak", "unta", "keldai", "musang", "kelawar", "haruan", "keli", "tilapia", "bilis", "kembung", "selar", "pari", "ketutu", "puyu", "siakap", "paus", "jerung", "helang", "merak", "gagak", "bangau", "pipit", "merpati", "angsa", "nuri", "tiong", "puyuh", "sawa", "pelanduk", "memerang", "tapir", "tenggiling", "tenggiri", "belangkas", "unggas", "belut", "kumbang", "kelulut", "tebuan", "pepatung", "lintah", "serigala", "kanggaru", "koala", "gorila", "kera", "keluang", "epal", "oren", "pir", "pisang", "betik", "durian", "ceri", "kiwi", "anggur", "tembikai", "rambutan", "mangga", "nanas", "manggis", "jambu", "langsat", "ciku", "nangka", "kundang", "limau", "delima", "duku", "jagung", "kelapa", "keladi", "cili", "timun", "tomato", "kubis", "sawi", "lobak", "kacang", "bayam", "terung", "bawang", "halia", "kunyit", "labu", "ubi", "bendi", "lada", "ketumbar", "serai", "pandan", "kesum", "lengkuas", "gula", "garam", "tepung", "minyak", "telur", "madu", "mentega", "coklat", "keju", "jem", "biskut", "kek", "kuih", "mi", "bubur", "sup", "kari", "rendang", "sate", "sambal", "ketupat", "laksa", "lemang", "dodol", "bahulu", "karipap", "lepat", "serunding", "serbuk", "kopi", "teh", "jus", "ais", "sirap", "cendol", "puding", "santan", "kicap", "sos", "cuka", "salad", "tauhu", "tempe", "sayur", "daging", "makanan", "minuman", "sedap", "lazat", "pahit", "masin", "manis", "masam", "pedas", "tawar", "segar", "rangup", "lembut", "keras", "lapar", "haus", "kenyang", "dapur", "bilik", "ruang", "tandas", "bumbung", "pagar", "taman", "halaman", "tangga", "dinding", "lantai", "siling", "jubin", "kunci", "tombol", "loceng", "langsir", "permaidani", "cawan", "sudu", "garpu", "pisau", "mangkuk", "botol", "gelas", "jag", "dulang", "teko", "kuali", "periuk", "penutup", "bekas", "cerek", "span", "sabun", "tuala", "sikat", "baldi", "penyapu", "penyodok", "sabut", "paip", "sinki", "kolah", "mandi", "basuh", "cuci", "lap", "gosok", "jemur", "sapu", "kemas", "susun", "potong", "kupas", "masak", "kacau", "tuang", "isi", "buka", "tutup", "hidup", "mati", "bas", "lori", "kereta", "motosikal", "basikal", "teksi", "van", "feri", "kapal", "sampan", "bot", "rakit", "perahu", "tren", "pesawat", "roket", "beca", "helikopter", "ambulans", "bomba", "traktor", "jentera", "roda", "tayar", "stereng", "brek", "enjin", "sayap", "tiket", "jalan", "jambatan", "terowong", "lebuh", "raya", "simpang", "lorong", "stesen", "hentian", "lapangan", "pelabuhan", "jeti", "pantai", "pulau", "gunung", "bukit", "lembah", "sungai", "tasik", "paya", "kolam", "terjun", "hutan", "padang", "kebun", "ladang", "sawah", "kampung", "bandar", "negeri", "negara", "dunia", "benua", "peta", "utara", "selatan", "timur", "barat", "atas", "bawah", "kanan", "kiri", "tepi", "depan", "belakang", "tengah", "dalam", "luar", "sisi", "dekat", "jauh", "tinggi", "rendah", "cetek", "panjang", "pendek", "besar", "kecil", "lebar", "sempit", "berat", "ringan", "nipis", "tebal", "bulat", "bujur", "rata", "tajam", "tumpul", "lurus", "bengkok", "laju", "perlahan", "awal", "lewat", "cepat", "lambat", "sekolah", "tadika", "kelas", "murid", "pelajar", "guru", "cikgu", "kawan", "rakan", "ketua", "pengawas", "papan", "kapur", "dakwat", "latihan", "lukisan", "gambar", "huruf", "angka", "nombor", "abjad", "ayat", "cerita", "sajak", "puisi", "lagu", "pantun", "bahasa", "perkataan", "ejaan", "bunyi", "muzik", "irama", "nada", "soalan", "jawapan", "ujian", "ilmu", "nota", "surat", "kad", "sampul", "kamus", "majalah", "berita", "perpustakaan", "kantin", "dewan", "pentas", "makmal", "komputer", "skrin", "tetikus", "telefon", "radio", "televisyen", "kamera", "pembesar", "alat", "mesin", "robot", "bateri", "magnet", "tenaga", "cahaya", "haba", "bayang", "udara", "wap", "gas", "pepejal", "cecair", "elektrik", "bahan", "logam", "bentuk", "segi", "kon", "kubus", "silinder", "bongkah", "garis", "titik", "corak", "bulatan", "bintang", "separuh", "suku", "jumlah", "beza", "tambah", "tolak", "darab", "bahagi", "kira", "sama", "lebih", "kurang", "banyak", "sedikit", "semua", "setiap", "pertama", "kedua", "ketiga", "akhir", "mula", "habis", "penuh", "kosong", "cukup", "betul", "salah", "baik", "buruk", "baru", "lama", "tua", "muda", "bersih", "kotor", "cantik", "comel", "indah", "kuat", "lemah", "sihat", "sakit", "gembira", "sedih", "marah", "takut", "berani", "malu", "tenang", "riang", "ceria", "rajin", "malas", "bijak", "pandai", "cerdik", "sabar", "sopan", "jujur", "ikhlas", "ramah", "manja", "sayang", "kasih", "cinta", "suka", "benci", "senyum", "ketawa", "tangis", "aman", "selamat", "bahaya", "sunyi", "bising", "senyap", "harum", "busuk", "wangi", "halus", "kasar", "licin", "kesat", "cerah", "redup", "mendung", "doktor", "jururawat", "polis", "askar", "juruterbang", "petani", "nelayan", "peniaga", "tukang", "peguam", "hakim", "jurutera", "mekanik", "pelukis", "penulis", "penyanyi", "penari", "pelakon", "pelari", "pemandu", "pekebun", "penjaga", "penyelamat", "ahli", "angkasawan", "wartawan", "jahit", "posmen", "jurulatih", "imam", "pekerja", "pengurus", "pelanggan", "penumpang", "pesakit", "jiran", "saudara", "keluarga", "sepupu", "menantu", "cucu", "pasangan", "pengantin", "tetamu", "sahabat", "kedai", "pasar", "pejabat", "hospital", "klinik", "masjid", "surau", "kuil", "gereja", "muzium", "zoo", "akuarium", "restoran", "hotel", "bank", "balai", "gelanggang", "stadium", "bangunan", "menara", "pondok", "istana", "gua", "khemah", "pelangi", "embun", "kabus", "guruh", "ribut", "banjir", "ombak", "lumpur", "debu", "karang", "salji", "planet", "matahari", "angkasa", "komet", "orbit", "musim", "cuaca", "alam", "tumbuhan", "haiwan", "manusia", "serangga", "mamalia", "reptilia", "amfibia", "spesies", "biji", "benih", "batang", "dahan", "ranting", "pucuk", "kelopak", "duri", "rumput", "buluh", "padi", "orkid", "melur", "ros", "teratai", "lalang", "palma", "lari", "lompat", "duduk", "berdiri", "tidur", "bangun", "makan", "minum", "baca", "tulis", "lukis", "nyanyi", "main", "belajar", "ajar", "dengar", "lihat", "tengok", "rasa", "hidu", "sentuh", "pegang", "ambil", "letak", "beri", "bawa", "hantar", "terima", "tunggu", "bantu", "tolong", "minta", "jawab", "tanya", "sebut", "ulang", "faham", "fikir", "ingat", "lupa", "cari", "jumpa", "pilih", "cuba", "buat", "bina", "pasang", "cabut", "tarik", "angkat", "turun", "naik", "jatuh", "panjat", "terbang", "renang", "berenang", "terapung", "tenggelam", "selam", "kayuh", "pandu", "tunggang", "kejar", "tangkap", "baling", "sepak", "pukul", "sambut", "luncur", "tepuk", "lambai", "menangis", "peluk", "cium", "salam", "sapa", "kongsi", "simpan", "pinjam", "bayar", "beli", "jual", "tukar", "hitung", "lipat", "gunting", "tampal", "lekat", "balut", "tekan", "picit", "pusing", "putar", "gerak", "berhenti", "terus", "balik", "pulang", "pergi", "datang", "sampai", "lawat", "tinggal", "jaga", "siram", "tanam", "petik", "tuai", "bungkus", "bungkusan", "benam", "terbit", "tumbuh", "nyala", "padam", "cair", "beku", "sambung", "ikut", "patuh", "hormat", "maaf", "doa", "murni", "nilai", "budi", "adab", "jimat", "wang", "duit", "ringgit", "sen", "harga", "murah", "mahal", "baki", "tabung", "dompet", "syiling", "tunai", "resit", "hadiah", "merah", "biru", "kuning", "hijau", "hitam", "putih", "ungu", "jingga", "perang", "kelabu", "jaring", "gasing", "congkak", "wau", "guli", "galah", "hoki", "tenis", "badminton", "golf", "raket", "sukan", "permainan", "larian", "pingat", "piala", "juara", "pasukan", "lawan", "menang", "kalah", "seri", "markah", "semangat", "usaha", "kejayaan", "berjaya", "tahniah", "syabas", "hebat", "seronok", "girang", "kagum", "bangga", "Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu", "Ahad", "Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember", "Malaysia", "Perlis", "Kedah", "Perak", "Selangor", "Pahang", "Melaka", "Johor", "Kelantan", "Terengganu", "Sabah", "Sarawak", "Labuan", "Putrajaya"], "en": ["cat", "dog", "hen", "pig", "cow", "fox", "bat", "bee", "ant", "rat", "owl", "yak", "fly", "bug", "cub", "pup", "kid", "pet", "fish", "bird", "frog", "duck", "goat", "bear", "lion", "wolf", "deer", "crab", "seal", "swan", "mole", "snail", "tiger", "horse", "sheep", "zebra", "mouse", "puppy", "kitten", "rabbit", "donkey", "monkey", "eagle", "goose", "whale", "shark", "dolphin", "snake", "parrot", "spider", "turtle", "panda", "camel", "lizard", "chicken", "butterfly", "elephant", "giraffe", "flamingo", "kangaroo", "koala", "crocodile", "cheetah", "squirrel", "peacock", "penguin", "pigeon", "sparrow", "seahorse", "jellyfish", "octopus", "lobster", "shrimp", "salmon", "tuna", "trout", "worm", "beetle", "cricket", "moth", "wasp", "mosquito", "grasshopper", "cockroach", "dinosaur", "leopard", "jaguar", "rhino", "hippo", "gorilla", "chimpanzee", "orangutan", "tapir", "hornbill", "dragonfly", "caterpillar", "otter", "starfish", "squid", "rooster", "turkey", "buffalo", "hedgehog", "tortoise", "toad", "tadpole", "python", "cobra", "llama", "alpaca", "pony", "lamb", "calf", "chick", "duckling", "nest", "wing", "tail", "feather", "beak", "claw", "paw", "horn", "shell", "fin", "scale", "egg", "animal", "insect", "mammal", "reptile", "amphibian", "mum", "dad", "son", "baby", "sister", "brother", "child", "girl", "boy", "man", "woman", "parent", "aunt", "uncle", "mother", "father", "family", "cousin", "grandmother", "grandfather", "friend", "neighbour", "guest", "teacher", "doctor", "nurse", "farmer", "pilot", "driver", "singer", "writer", "dancer", "baker", "cook", "chef", "artist", "painter", "builder", "dentist", "officer", "soldier", "firefighter", "lawyer", "judge", "engineer", "astronaut", "scientist", "mechanic", "coach", "worker", "cleaner", "student", "pupil", "librarian", "waiter", "actor", "king", "queen", "prince", "princess", "hero", "captain", "sailor", "team", "people", "person", "twins", "young", "adult", "leg", "eye", "arm", "ear", "toe", "lip", "face", "head", "hair", "hand", "nose", "foot", "feet", "tooth", "teeth", "mouth", "neck", "knee", "elbow", "finger", "thumb", "skin", "tongue", "cheek", "chin", "back", "belly", "bone", "chest", "heart", "brain", "blood", "nail", "shoulder", "stomach", "ankle", "wrist", "body", "lung", "muscle", "smile", "laugh", "cry", "happy", "sad", "glad", "mad", "angry", "calm", "proud", "kind", "nice", "brave", "shy", "quiet", "polite", "honest", "wise", "smart", "clever", "lucky", "friendly", "funny", "silly", "tired", "hungry", "thirsty", "sleepy", "afraid", "excited", "surprised", "worried", "gentle", "careful", "helpful", "useful", "playful", "curious", "strong", "weak", "safe", "sick", "healthy", "ready", "busy", "lazy", "patient", "lonely", "sorry", "good", "bad", "pretty", "cute", "lovely", "beautiful", "red", "blue", "pink", "gold", "grey", "black", "brown", "white", "yellow", "green", "orange", "purple", "silver", "colour", "rainbow", "dark", "light", "bright", "shiny", "pale", "deep", "round", "square", "circle", "oval", "star", "diamond", "triangle", "rectangle", "line", "dot", "cube", "cone", "ball", "cylinder", "shape", "pattern", "flat", "straight", "curve", "point", "edge", "side", "corner", "angle", "centre", "half", "whole", "part", "pair", "group", "equal", "same", "different", "more", "less", "much", "many", "few", "all", "some", "none", "full", "empty", "first", "last", "next", "final", "total", "number", "add", "plus", "count", "take", "minus", "share", "divide", "times", "order", "size", "small", "big", "large", "tiny", "little", "tall", "high", "low", "short", "long", "wide", "narrow", "heavy", "thin", "thick", "hot", "cold", "warm", "cool", "wet", "dry", "clean", "dirty", "soft", "hard", "smooth", "rough", "sharp", "blunt", "new", "old", "slow", "fast", "quick", "early", "late", "right", "left", "near", "far", "up", "down", "here", "there", "under", "over", "above", "below", "top", "bottom", "inside", "outside", "front", "behind", "before", "after", "middle", "between", "beside", "across", "through", "around", "along", "against", "together", "apart", "north", "south", "east", "west", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "zero", "sun", "sky", "sea", "air", "mud", "rock", "sand", "rain", "wind", "tree", "leaf", "root", "seed", "nut", "wood", "log", "bush", "plant", "grass", "flower", "rose", "stem", "fruit", "branch", "forest", "jungle", "river", "lake", "stream", "pond", "waterfall", "hill", "mountain", "island", "beach", "ocean", "wave", "shore", "cloud", "snow", "ice", "fog", "dew", "storm", "thunder", "lightning", "weather", "season", "summer", "winter", "autumn", "spring", "morning", "night", "day", "evening", "noon", "afternoon", "today", "tomorrow", "yesterday", "time", "minute", "hour", "second", "week", "month", "year", "clock", "watch", "date", "calendar", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "space", "planet", "moon", "earth", "world", "comet", "rocket", "satellite", "orbit", "galaxy", "solar", "energy", "heat", "sound", "water", "fire", "smoke", "steam", "solid", "liquid", "gas", "metal", "iron", "glass", "stone", "magnet", "force", "push", "pull", "speed", "power", "battery", "wire", "electricity", "shadow", "mirror", "soil", "clay", "science", "nature", "experiment", "test", "map", "land", "town", "city", "village", "road", "street", "bridge", "tunnel", "path", "garden", "park", "farm", "field", "yard", "playground", "school", "station", "airport", "harbour", "shop", "market", "store", "hospital", "clinic", "office", "bank", "hotel", "zoo", "library", "museum", "factory", "restaurant", "castle", "house", "home", "door", "wall", "floor", "roof", "gate", "window", "stairs", "room", "bed", "table", "desk", "chair", "mat", "rug", "sofa", "shelf", "kitchen", "bathroom", "bedroom", "hall", "fence", "lamp", "fan", "key", "lock", "phone", "radio", "television", "camera", "computer", "screen", "keyboard", "button", "robot", "machine", "tool", "wheel", "engine", "toy", "train", "boat", "bus", "van", "bike", "car", "ship", "plane", "taxi", "truck", "lorry", "bicycle", "helicopter", "ambulance", "tractor", "motorcycle", "canoe", "ferry", "yacht", "tyre", "seat", "ticket", "ride", "travel", "trip", "stop", "go", "book", "pen", "bag", "box", "cap", "hat", "cup", "pot", "lid", "pan", "jug", "jar", "mug", "can", "tin", "bowl", "fork", "spoon", "plate", "dish", "knife", "bottle", "kettle", "oven", "fridge", "sink", "tap", "soap", "towel", "brush", "comb", "bath", "shower", "blanket", "pillow", "sheet", "basket", "bin", "broom", "bucket", "sponge", "rope", "string", "net", "bell", "tape", "ruler", "pencil", "eraser", "paper", "crayon", "chalk", "paint", "glue", "card", "letter", "stamp", "envelope", "story", "music", "song", "drum", "piano", "guitar", "violin", "flute", "game", "puzzle", "doll", "kite", "marble", "block", "picture", "page", "word", "spell", "read", "write", "draw", "art", "class", "lesson", "question", "answer", "idea", "name", "alphabet", "voice", "language", "poem", "rhyme", "dance", "badge", "sticker", "present", "prize", "medal", "coin", "money", "price", "gift", "ringgit", "cash", "change", "wallet", "pay", "buy", "sell", "save", "cost", "cheap", "expensive", "dress", "shirt", "skirt", "coat", "sock", "shoe", "boot", "scarf", "glove", "belt", "tie", "jacket", "shorts", "uniform", "trousers", "pocket", "zip", "cotton", "wool", "cloth", "silk", "raincoat", "umbrella", "glasses", "mask", "helmet", "necklace", "crown", "rice", "bread", "milk", "tea", "cake", "pear", "plum", "apple", "banana", "grape", "melon", "mango", "lemon", "peach", "cherry", "kiwi", "berry", "coconut", "pineapple", "papaya", "strawberry", "watermelon", "durian", "rambutan", "avocado", "guava", "lime", "tomato", "carrot", "corn", "bean", "pea", "potato", "onion", "garlic", "cabbage", "spinach", "pumpkin", "cucumber", "salad", "vegetable", "pepper", "salt", "sugar", "oil", "honey", "jam", "cheese", "butter", "meat", "beef", "soup", "noodle", "sandwich", "pizza", "burger", "biscuit", "cookie", "chocolate", "sweet", "candy", "juice", "cream", "coffee", "drink", "food", "meal", "breakfast", "lunch", "dinner", "snack", "tasty", "sour", "bitter", "spicy", "fresh", "ripe", "raw", "baked", "fried", "boiled", "run", "walk", "sit", "stand", "jump", "hop", "skip", "sleep", "wake", "eat", "swim", "sing", "play", "cut", "mix", "wash", "bake", "build", "make", "do", "have", "get", "give", "put", "set", "see", "hear", "feel", "taste", "smell", "touch", "hold", "hug", "kiss", "love", "like", "want", "need", "ask", "say", "tell", "talk", "speak", "shout", "whisper", "listen", "look", "find", "show", "learn", "teach", "know", "think", "try", "help", "care", "thank", "clap", "turn", "open", "close", "pick", "throw", "catch", "kick", "hit", "move", "carry", "lift", "drop", "fall", "climb", "crawl", "slide", "dive", "float", "sail", "drive", "bring", "send", "keep", "leave", "stay", "come", "meet", "join", "pass", "return", "visit", "wait", "rest", "start", "end", "finish", "win", "lose", "score", "race", "cheer", "match", "choose", "guess", "check", "fix", "mend", "fold", "pack", "wrap", "sort", "grow", "bloom", "shine", "blow", "melt", "freeze", "burn", "fill", "pour", "stir", "boil", "peel", "slice", "chop", "roll", "spread", "sweep", "wipe", "scrub", "wear", "hang", "hide", "seek", "ring", "knock", "reach", "stretch", "swing", "spin", "shake", "practise", "remember", "forget", "understand", "imagine", "explore", "discover", "create", "collect", "compare", "copy", "measure", "weigh", "balance", "follow", "lead", "cross", "connect", "trace", "repeat", "nod", "an", "the", "my", "your", "our", "their", "his", "her", "its", "we", "you", "they", "she", "he", "it", "us", "me", "him", "them", "this", "that", "these", "those", "is", "am", "are", "was", "were", "be", "been", "being", "has", "had", "did", "does", "may", "will", "should", "would", "could", "must", "not", "yes", "no", "and", "but", "or", "because", "so", "if", "then", "when", "why", "where", "who", "what", "which", "how", "now", "soon", "again", "always", "often", "sometimes", "never", "very", "too", "also", "just", "only", "really", "almost", "already", "still", "slowly", "quickly", "away", "from", "with", "without", "in", "on", "of", "at", "by", "to", "for", "into", "out", "off", "each", "every", "other", "another", "both", "any", "most", "enough", "important", "easy", "difficult", "simple", "special", "perfect", "true", "false", "tidy", "messy", "loud", "wonderful", "delicious", "neat", "amazing", "great", "excellent", "fantastic", "fun", "football", "badminton", "tennis", "sport", "swimming", "running", "jumping", "sandcastle", "picnic", "holiday", "festival", "party", "birthday", "celebration", "candle", "balloon", "ribbon", "invitation", "concert", "parade", "orchid", "sunflower", "bamboo", "palm", "treasure", "adventure", "journey", "valley", "desert", "cave", "coral", "country", "flag", "traffic", "sign", "crossing", "safety", "danger", "rescue", "aeroplane", "parachute", "spaceship", "telescope", "Mars", "Venus", "Jupiter", "Mercury", "Saturn", "Uranus", "Neptune"]};
const original7={hubPage,activityPage,render,normalize,award,setLanguage,worldPage,choose,board,generate};
const ml7=s=>s.split('|')[state.lang==='ms'?0:1]||s.split('|')[0];
const raw7=s=>s.split(',').map(x=>x.trim());
const animals7=raw7('Ikan|Fish,Lumba-lumba|Dolphin,Paus|Whale,Jerung|Shark,Gajah|Elephant,Harimau|Tiger,Kuda belang|Zebra,Zirafah|Giraffe,Kucing|Cat,Anjing|Dog,Singa|Lion,Monyet|Monkey,Arnab|Rabbit,Lembu|Cow,Katak|Frog,Rama-rama|Butterfly,Burung hantu|Owl,Ayam jantan|Rooster,Kambing|Goat,Kuda|Horse,Buaya|Crocodile,Orang utan|Orangutan,Flamingo|Flamingo,Kancil|Mouse deer,Sotong kurita|Octopus,Ketam|Crab,Obor-obor|Jellyfish,Kuda laut|Seahorse,Beruang madu|Sun bear,Merak|Peacock,Badak sumbu|Rhinoceros,Panda|Panda');
const groups7={
 fauna:animals7.map((s,i)=>[i<16?i:i+48,s]),
 body:raw7('Telinga|Ear,Mata|Eye,Hidung|Nose,Mulut|Mouth,Tangan|Hand,Kaki|Foot,Gigi|Tooth,Jantung|Heart').map((s,i)=>[84+i,s]),
 shape:raw7('Sfera|Sphere,Kubus|Cube,Kon|Cone,Silinder|Cylinder').map((s,i)=>[80+i,s]),
 job:raw7('Pegawai polis|Police officer,Doktor|Doctor,Ahli bomba|Firefighter,Guru|Teacher,Petani|Farmer,Cef|Chef,Juruterbang|Pilot,Mekanik|Mechanic').map((s,i)=>[52+i,s]),
 ride:raw7('Basikal|Bicycle,Kereta|Car,Teksi|Taxi,Kereta api|Train,Bot laju|Speedboat,Kapal|Ship,Sampan|Canoe,Helikopter|Helicopter,Ambulans|Ambulance,Kereta polis|Police car,Jentera bomba|Fire engine,Bas sekolah|School bus').map((s,i)=>[i<8?24+i:52+i,s]),
 food:raw7('Oren|Orange,Epal|Apple,Pisang|Banana,Mangga|Mango,Pir|Pear,Nanas|Pineapple,Kelapa|Coconut,Jagung|Corn,Lobak merah|Carrot,Brokoli|Broccoli,Timun|Cucumber,Salad|Lettuce,Ubi kentang|Potato,Bawang|Onion').map((s,i)=>[i<8?16+i:[95,'🥦','🥒','🥬','🥔','🧅'][i-8],s]),
 space:raw7('Utarid|Mercury,Zuhrah|Venus,Bumi|Earth,Marikh|Mars,Musytari|Jupiter,Zuhal|Saturn,Uranus,Neptun|Neptune').map((s,i)=>[96+i,s]),
 colour:D.colors.items.slice(0,8).map(x=>[x[0],x[1]+'|'+x[2]]),
 letter:Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ',v=>[v,v.toLowerCase()]),
 digit:Array.from({length:10},(_,i)=>[String(i+1),String(i+1)])
};
const cast7=[48,49,50,51,5,8,12,79],nick7=['Tompok','Kenit','Rimba','Penyu','Belang','Manja','Lompat','Bulat'];
const cheers7=['Syabas! Bijaknya kamu!|Well done!','Wah, hebatnya!|Fantastic work!','Tahniah! Teruskan usaha!|You did it!','Bagus! Kamu berjaya!|Great job! Keep going!'];
let topic7=0,shelf7=0,classic7=false,cheerTimer7;
function art7(n,half=''){
 if(typeof n!=='number')return '<span class="glyph7">'+esc(n)+'</span>';
 let i=n%16;return '<span class="object7 '+half+'"><i style="background-image:url(./art'+Math.floor(n/16)+'.webp);background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></i></span>'
}
normalize=s=>{let n=original7.normalize(s);n.profiles.forEach((q,i)=>{let a=s.profiles[i];q.buddy=cast7[a.buddy]!==undefined&&Number.isInteger(a.buddy)?a.buddy:i;q.deck7=Object.fromEntries(Object.entries(a.deck7||{}).filter(([k,v])=>/^[a-z0-9]+$/i.test(k)&&Number.isInteger(v)&&v>=0&&v<1e9))});return n};
function next7(key,length){let bag=p().deck7||={},k=key+state.lang,idx=bag[k]||0;bag[k]=idx+1;save();return idx%length}
function buddy7(){return p().buddy??active}
function cheer7(){
 let i=(p().stars+active)%4;
 try{if(localStorage.getItem('jom-silent5')!=='1'&&localStorage.getItem('jom-voice9')!=='0'&&state.lang!=='ms'){stopAudio();currentAudio=new Audio('./praise'+(i+(state.lang==='ms'?0:4))+'.mp3');currentAudio.play().catch(()=>{})}}catch{}
 if(!document.body||game?.mode==='studio')return;
 clearTimeout(cheerTimer7);document.getElementById('praise7')?.remove();
 let e=document.createElement('aside');e.id='praise7';e.setAttribute('role','status');e.innerHTML=art7(cast7[buddy7()])+'<b>'+ml7(cheers7[i])+'</b>';document.body.append(e);cheerTimer7=setTimeout(()=>e.remove(),1900)
}
award=function(n=1){original7.award(n);if(n>0)cheer7()}
const games7={};
function add7(id,min,img,title,mode,group='',cat=0){games7[id]={id,min,img,title,mode,group,cat}}
add7('same',2,8,'Kawan kembar|Find my twin','same','fauna')
add7('colour',2,'🔴','Cari warna|Find a colour','same','colour')
add7('half',3,5,'Cantum haiwan|Animal halves','half','fauna')
add7('fruit',2,17,'Buah saya|My fruit','same','food')
add7('feed',3,18,'Beri makan|Feed me','feed')
add7('odd',4,66,'Mana berbeza?|Odd one out','odd')
add7('rescue',5,62,'Skuad bantuan|Rescue crew','rescue')
add7('foodsort',4,95,'Dapur ceria|Kitchen sorter','sort','food')
add7('tool',5,58,'Siapa saya?|Who am I?','tool','job')
add7('sense',4,85,'Deria saya|My senses','sense','body')
add7('road',4,25,'Laluan saya|My route','sort','ride')
add7('solid',4,81,'Bentuk sepadan|Object shapes','solid','shape')
add7('pattern',4,49,'Rentak rimba|Jungle rhythm','pattern')
add7('orbit',6,98,'Jelajah planet|Planet explorer','orbit','space')
add7('spacequiz',6,101,'Misi orbit|Orbit mission','order','space')
add7('science',5,33,'Fikir sains|Science lab','science')
add7('sum',5,19,'Tambah buah|Add fruit','sum')
add7('minus',5,20,'Tolak buah|Take away','minus')
add7('blocks',6,81,'Menara 3D|3D towers','blocks')
add7('times',8,27,'Kumpulan sama|Equal groups','times')
add7('division',9,50,'Kongsi sama rata|Share equally','division')
add7('float',5,28,'Terapung atau tenggelam?|Float or sink?','float')
add7('calc',7,111,'Cabaran kira|Maths quest','calc')
add7('shop',6,92,'Kedai saya|My shop','shop')
add7('balance',8,93,'Kira baki|Find change','balance')
add7('spell',6,110,'Eja perkataan|Spelling','spell')
add7('paint',2,112,'Jom warna|Colour studio','paint')
add7('trace',3,111,'Surih nombor|Trace numbers','trace','digit')
add7('outline',3,80,'Lukis bentuk|Draw shapes','trace','shape')
add7('abcTrain',4,27,'Tren huruf|Letter train','train','letter')
add7('numTrain',4,63,'Tren nombor|Number train','train','digit')
add7('abcGap',5,109,'Huruf hilang|Missing letter','gap','letter')
add7('bubble',3,'🟠','Buih pelangi|Rainbow bubbles','legacy','colors')
add7('socks',4,12,'Kembar sebaris|Side by side','twins','animals')
add7('pigment',4,'🎨','Padan cat|Match paints','paintswap','colour')
add7('crayon',4,111,'Kotak warna|Colour box','crayon','colour')
add7('label',5,88,'Label badan|Body labels','pair','body')
add7('maze',4,5,'Jejak si Belang|Tiger trail','trail','animals')
add7('puzzle',4,50,'Teka-teki gambar|Picture puzzle','legacy','memory')
add7('memory',4,79,'Ingat kad|Remember cards','memory','memory')
add7('storybook',3,110,'Buku cerita|Story time','stories','stories')
add7('phonics',5,109,'Suku kata|Syllables','legacy','syllables')
add7('abcTrace',4,111,'Surih huruf|Trace letters','writing','writing')
add7('habitat',4,1,'Rumah haiwan|Animal homes','legacy','animals')
add7('jawi',5,'ا','Kenal Jawi|Jawi letters','learn','jawi')
for(let [key,title] of Object.entries({fauna:'Haiwan|Animals',body:'Badan|Body',job:'Kerjaya|Jobs',ride:'Kenderaan|Transport',shape:'Bentuk|Shapes',food:'Makanan|Food',letter:'ABC',digit:'123',colour:'Warna|Colours'})){
 let img=groups7[key][0][0];for(let [mode,label,min] of [['card','Lihat|Explore',3],['find','Cari|Find',4],['pair','Padan|Match',5]]){
 let [a,b]=title.split('|');add7(key+mode,min,img,label.split('|')[0]+' '+a+'|'+label.split('|')[1]+' '+(b||a),mode,key,1)}
}

const priority7=[['same','fruit','colour','paint'],['half','feed','paint','trace','same','bubble'],['odd','sense','foodsort','solid','pattern','numTrain'],['science','rescue','sum','minus','tool','abcGap'],['calc','science','spell','blocks','shop','pattern']];
function choices7(){let a=age(),first=priority7[a<=2?0:a===3?1:a===4?2:a<7?3:4];return [...new Set([...first,...Object.keys(games7)])].filter(k=>games7[k].min<=a)}
const topics7=['⭐|⭐','🔢 Kira|🔢 Maths','🔬 Sains|🔬 Science','📚 Bahasa|📚 Words','🎨 Seni|🎨 Art'];
function topicFor7(g){return ['sum','times','division','blocks','minus','feed','numTrain','calc','balance','shop','trace'].includes(g.id)||g.group==='digit'?1:['abcGap','abcTrain','spell','jawi','phonics','storybook','abcTrace'].includes(g.id)||g.group==='letter'?3:['paint','outline','puzzle','socks','pigment','bubble','crayon'].includes(g.id)||g.group==='colour'?4:2}
function shelfPage7(n){shelf7=n;classic7=false;render();if(typeof window.scrollTo==='function')window.scrollTo(0,0)}
const direct7=()=>age()<=2?2:6;
choose=function(i){topic7=0;shelf7=0;classic7=false;original7.choose(i)}
const world7=world;
world=function(k){if(!classic7&&screen==='activity'&&game?.quick7)return hub();world7(k)}
worldPage=function(){return original7.worldPage().replace(/<div class="round-picker">.*?<div class="mode-grid">/,'<div class="mode-grid">')}
hubPage=function(){
 if(limitHit())return original7.hubPage();
 if(classic7)return '<button class="primary" onclick="shelfPage7(0)">‹ '+T('Permainan','Games')+'</button>'+original7.hubPage();
 let keys=choices7().filter(k=>!topic7||topicFor7(games7[k])===topic7),n=direct7(),max=Math.ceil(keys.length/n);
 let head='<div class="hero7"><button class="buddy7" onclick="shelfPage7(-1)">'+art7(cast7[buddy7()])+'<b>'+nick7[buddy7()]+'</b></button><div><h2>'+T('Jom main, ','Let’s play, ')+esc(p().name)+'!</h2><button class="small" onclick="home()">↩ '+T('Tukar profil','Switch player')+'</button></div><button class="small" onclick="showRewards()">⭐ '+p().stars+'</button></div>';
 if(shelf7<0)return head+'<h2>'+T('Pilih kawan kamu','Choose a friend')+'</h2><div class="tiles7">'+cast7.map((v,i)=>'<button onclick="p().buddy='+i+';save();shelfPage7(0)">'+art7(v)+'<b>'+nick7[i]+'</b></button>').join('')+'</div>';
 shelf7=Math.min(shelf7,max-1);
 let nav='<div class="nav7"><button class="small" onclick="shelfPage7('+((shelf7+max-1)%max)+')">◀</button><b>'+ (shelf7+1)+' / '+max+'</b><button class="primary" onclick="shelfPage7('+((shelf7+1)%max)+')">'+T('Lagi','More')+' ▶</button></div>';
 if(age()>=5)head+='<div class="topics7">'+topics7.map((v,i)=>'<button class="'+(topic7===i?'primary':'small')+'" onclick="topic7='+i+';shelfPage7(0)">'+ml7(v)+'</button>').join('')+'</div>';
 return head+'<div class="tiles7 '+(age()===2?'baby7':'')+'">'+keys.slice(n*shelf7,n*shelf7+n).map(k=>'<button onclick="play7(\''+k+'\')">'+art7(games7[k].img)+'<b>'+ml7(games7[k].title)+'</b></button>').join('')+'</div>'+nav+(age()>=5?'<button class="secondary" onclick="classic7=true;rounds=5;render()">🌏 '+T('Semua dunia','All worlds')+'</button>':'')+notice()
}
function play7(id){
 let a=games7[id];if(!a||age()<a.min||limitHit())return;
 stopAudio();flushTime();rounds=age()<4?3:5;
 if(['legacy','trail','twins','memory','writing','learn','stories'].includes(a.mode)){missionKey=a.group;launch(a.mode==='legacy'?'work':a.mode);if(game)game.quick7=true;return}
 moduleKey=missionKey='quiz';screen='activity';game={mode:'studio',a,index:0,total:rounds,score:0};round7()
}
const science7=[
 [34,'Di manakah lebah mencari madu?|Where do bees find nectar?',35,37,39],
 [38,'Objek manakah yang ditarik oleh magnet?|What will a magnet attract?','📎',17,37],
 [33,'Apakah yang diserap oleh akar?|What do roots absorb?','💧','🪙',21],
 [44,'Apakah yang membantu burung terbang?|What helps birds fly?','🪽','🦷','👂'],
 [104,'Apakah yang mencair apabila panas?|What melts when warm?','🧊','🪨',37],
 [0,'Di manakah ikan boleh hidup?|Where can a fish live?','🌊','🌋','🌵'],
 [42,'Apakah yang diperlukan oleh angkasawan untuk bernafas?|What do astronauts need to breathe?','Oksigen|Oxygen','Pasir|Sand','Minyak|Oil'],
 [98,'Apakah yang mengelilingi Bumi?|What orbits Earth?',105,104,100],
 [35,'Apakah sumber cahaya semula jadi?|Which gives natural light?',104,40,38],
 [74,'Haiwan manakah yang bertulang belakang?|Which animal has a backbone?',5,72,73],
 [14,'Apakah nama anak katak sebelum kakinya tumbuh?|What is a young frog before it grows legs?','Berudu|Tadpole','Beluncas|Caterpillar','Larva lebah|Bee larva'],
 [46,'Apakah yang berlaku kepada air di dalam penyejuk beku?|What happens to water in a freezer?','Membeku|It freezes','Mendidih|It boils','Menjadi pasir|It turns to sand']
];
const cases7=['Terdapat kebakaran. Siapa yang memadamkan api?|Who puts out a fire?','Siapakah yang merawat pesakit?|Who treats a patient?','Siapakah yang menjaga keselamatan awam?|Who protects the public?'];
const clues7=['Saya menjaga keselamatan awam.|I protect the public.','Saya merawat pesakit.|I treat patients.','Saya memadamkan kebakaran.|I put out fires.','Saya mengajar murid.|I teach pupils.','Saya menanam padi.|I grow rice.','Saya memasak di restoran.|I cook at a restaurant.','Saya menerbangkan pesawat.|I fly a plane.','Saya membaiki enjin.|I repair engines.'];
const cash7=n=>'RM'+(n/100).toFixed(2);
function math7(i){
 let j=(i*137)%1200,x=j%30+1,y=Math.floor(j/30)+1;
 return j%2?[x+y+' − '+x,y]:[x+' + '+y,x+y]
}
function question7(a){
 let m=a.mode,k=a.group,ls=groups7[k]||[],qty=age()<=3?2:age()<=6?3:4;
 let q={prompt:a.title,pic:null,opts:[],used:[],ans:0,selected:-1};
 function options(pic,task,answer,others){q.pic=pic;q.prompt=task;q.opts=shuffle2([answer,...shuffle2([...new Set(others)].filter(x=>x!==answer)).slice(0,qty-1)]);q.ans=q.opts.indexOf(answer)}
 let idx=n=>next7(a.id,n),sample=n=>shuffle2(ls).slice(0,n);
 if(m==='blocks'){
 let w=age()<8?2:3,base=age()<8?3:4,seed=idx(base**(w*w)-1)+1;seed=seed*17%(base**(w*w)-1)+1;
 q.towers=Array.from({length:w*w},(_,i)=>Math.floor(seed/base**i)%base);q.n=w;
 let r=q.towers.reduce((x,y)=>x+y,0);options(null,'Berapa blok semuanya?|How many blocks in all?',String(r),[-2,-1,1,2,3].map(j=>r+j).filter(v=>v>0).map(String))
 }else if(m==='float'){
 let j=idx(8),items=['🪨','🪵','🪙','🧊','🔑','🍃','🧲',28];
 q.pic=items[j];q.prompt='Apakah yang berlaku di dalam air?|What happens in water?';q.opts=['Tenggelam|Sink','Terapung|Float'];q.ans=j%2
 }else if(m==='times'||m==='division'){
 let j=idx(100),x=1+j%10,y=1+Math.floor(j/10),r=m==='times'?x*y:y;
 options(m==='times'?x+' × '+y:x*y+' ÷ '+x,m==='times'?'Berapa semuanya?|How many altogether?':'Berapakah bilangan dalam setiap kumpulan?|How many in each group?',String(r),[r+1,r+2,r+3,Math.max(0,r-1)].map(String));q.arr=[x,y]
 }else if(m==='spell'){
 let words=bank7[state.lang],i=idx(words.length),w=words[i];q.word=w;q.prompt='Susun huruf mengikut contoh.|Build the word shown.';q.opts=shuffle2([...w]);q.progress='';q.pic=w;
 }else if(m==='calc'||m==='balance'||m==='sum'||m==='minus'){
 let plus=m==='sum',size=age()<=5?4:age()<=6?5:8,j=idx(m==='calc'||m==='balance'?1200:size*size),x=j%size+1,y=Math.floor(j/size)+1;
 let [v,r]=m==='calc'?math7(j):m==='balance'?[cash7(1000+Math.floor(j/180)*500)+' − '+cash7((j%180+1)*5),1000+Math.floor(j/180)*500-(j%180+1)*5]:plus?[x+' + '+y,x+y]:[x+y+' − '+y,x];
 let fmt=n=>m==='balance'?cash7(n):String(n),step=m==='balance'?5:1;
 options(v,m==='balance'?'Berapakah baki wang?|How much change?':'Berapakah jawapannya?|What is the answer?',fmt(r),[-2,-1,1,2,3].map(t=>r+t*step).filter(n=>n>=0).map(fmt));
 if(plus||m==='minus'){q.fruit=16+j%6;q.x=plus?x:x+y;q.y=y}
 }else if(m==='shop'){let j=idx(age()<8?10:1200);q.price=age()<8?(j+1)*100:5*(1+j);q.prompt='Bayar tepat.|Pay the exact price.';q.pic=cash7(q.price);q.sum=0;q.opts=age()<8?[100,500,1000]:[5,10,20,50,100,500,1000];q.goods=pick([92,93,94,95,17,20])}
 else if(m==='trace'||m==='paint'){q.asset=idx(m==='paint'?16:k==='shape'?4:age()<5?5:10);q.ink=0;q.strokes=0;q.prompt=m==='paint'?'Sentuh ruang untuk mewarna.|Tap a space to fill it.':'Ikut garisan dengan jari.|Follow the line with your finger.'}
 else if(m==='orbit'){q.planet=2;q.compare=false;q.pause=false}
 else if(m==='order'){let j=idx(7);options(96+j,'Planet manakah yang seterusnya dari arah Matahari?|Which planet comes next from the Sun?',97+j,ls.map(x=>x[0]))}
 else if(m==='science'){let [pic,task,ans,...rest]=science7[idx(age()<7?6:science7.length)];options(pic,task,ans,rest)}
 else if(m==='sense'){let j=idx(4);options(['🎶','🌈',35,18][j],['Kita dengar dengan apa?|What do we hear with?','Kita lihat dengan apa?|What do we see with?','Kita hidu dengan apa?|What do we smell with?','Kita makan dengan apa?|What do we eat with?'][j],84+j,[84,85,86,87])}
 else if(m==='tool'){let j=idx(8);options([61,'🩺',62,110,'🌾',92,41,'🔧'][j],clues7[j],52+j,ls.map(x=>x[0]))}
 else if(m==='rescue'){let j=idx(3);options(['🔥','🩺','🛡️'][j],cases7[j],[54,53,52][j],[52,53,54])}
 else if(m==='solid'){let j=idx(4);options(['⚽','🎲','🍦','🥫'][j],'Pilih bentuk yang sepadan.|Match the solid shape.',80+j,[80,81,82,83])}
 else if(m==='feed'){q.goal=1+idx(age()<4?3:5);q.food=pick([16,17,18,19]);q.pic=11;q.prompt='Sentuh buah untuk monyet.|Tap fruit for the monkey.';q.opts=Array(q.goal+1).fill(q.food)}
 else if(m==='train'||m==='gap'){let j=idx(ls.length-3);q.opts=ls.slice(j,j+4).map(x=>x[0]);q.ans=1+rand(3);let ans=q.opts[q.ans];q.seq=q.opts.slice();q.seq[q.ans]='?';q.prompt='Isi tempat kosong.|Fill the gap.';q.opts=shuffle2(q.opts.filter(v=>v!==q.seq[0]));q.ans=q.opts.indexOf(ans)}
 else if(m==='pattern'){let [x,y,z]=shuffle2([8,11,12,17,18,33,34,35,43,70]);let r=age()<6?[x,y]:pick([[x,y,y],[x,x,y],[x,y,z]]);let n=r.length*2+rand(2);q.seq=Array.from({length:n},(_,i)=>r[i%r.length]).concat('?');options(null,'Sambungkan corak ini.|Continue the pattern.',r[n%r.length],[x,y,z,20])}
 else if(m==='odd'){let animals=shuffle2(groups7.fauna).slice(0,qty-1).map(x=>x[0]);options(null,'Yang manakah bukan haiwan?|Which is not an animal?',pick([24,25,40,39,37,110]),animals)}
 else if(m==='sort'){let j=idx(ls.length),v=ls[j][0];q.pic=v;q.prompt=k==='food'?'Buah atau sayur?|Fruit or vegetable?':'Bergerak di mana?|Where does it travel?';q.opts=k==='food'?['Buah|Fruit','Sayur|Vegetable']:['Darat|Land','Air|Water','Udara|Air'];q.ans=k==='food'?+(j>=7):j===7?2:j>=4&&j<=6?1:0}
 else if(m==='pair'||m==='paintswap'||m==='crayon'){
 let arr=sample(qty);q.parts=arr.map(x=>x[0]);q.labels=arr.map(x=>m==='pair'?x[1]:x[0]);q.opts=shuffle2(q.parts);if(q.opts.every((v,i)=>v===q.parts[i]))q.opts.push(q.opts.shift());q.prompt=m==='paintswap'?'Tukar tempat dua warna supaya sepadan.|Swap two colours to match the row.':'Padankan setiap gambar.|Match each picture.'
 }else{
 let j=idx(a.id==='fruit'?7:ls.length),[v,s]=ls[j];
 if(m==='card'){q.pic=v;q.label=s;q.prompt=s}
 else options(m==='find'?s:v,m==='half'?'Cari separuh lagi.|Find the other half.':m==='same'?'Cari yang sama.|Find its twin.':'Cari gambar ini.|Find this one.',v,(a.id==='fruit'?ls.slice(0,7):ls).map(x=>x[0]))
 }
 return q
}

function round7(){
 let g=game;g.answered=false;g.q=question7(g.a);g.tip='';render()
}
function success7(){
 if(game.answered)return;game.answered=true;game.score++;game.tip='';award(1);render()
}
function more7(){
 if(!game.answered)return;if(++game.index>=game.total){game.finished=true;stopAudio();render()}else round7()
}
function wrong7(){
 game.tip=T('Cuba lagi!','Try again!');let hint=$('hint7');if(hint)hint.textContent=game.tip
}
function select7(i){
 let g=game,q=g.q,m=g.a.mode;if(g.answered||g.finished||q.used.includes(i))return;
 if(m==='spell'){
 if(q.opts[i]!==q.word[q.progress.length])return wrong7();
 q.progress+=q.opts[i];q.used.push(i);if(q.progress===q.word)return success7()
 }else if(m==='feed'){q.used.push(i);if(q.used.length===q.goal)return success7()}
 else if(m==='shop'){if(q.sum+q.opts[i]>q.price)return wrong7();q.sum+=q.opts[i];if(q.sum===q.price)return success7()}
 else if(m==='paintswap'){
 if(q.selected<0)q.selected=i;
 else{let j=q.selected;[q.opts[i],q.opts[j]]=[q.opts[j],q.opts[i]];q.selected=-1;if(q.opts.every((v,x)=>v===q.parts[x]))return success7()}
 }else if(q.parts)q.selected=i;
 else return i===q.ans?success7():wrong7();
 g.tip='';ding5();render()
}
function target7(j){
 let q=game.q,i=q.selected;if(i<0||game.answered)return;
 if(q.opts[i]!==q.parts[j])return wrong7();
 q.used.push(i);q.selected=-1;if(q.used.length===q.opts.length)return success7();ding5();game.tip='';render()
}
function alt7(v,i){for(let list of Object.values(groups7)){let item=list.find(a=>a[0]===v);if(item)return ml7(item[1])}return T('Gambar ','Picture ')+(i+1)}
function show7(v){return art7(typeof v==='string'?ml7(v):v)}
function planet7(i){game.q.planet=i;render()}
function orbit7(q){
 let ls=groups7.space,d=[.38,.95,1,.53,11.2,9.45,4,3.88];
 return '<div class="orbit7 '+(q.pause?'paused7':'')+'">'+art7(104)+ls.map(([v,t],i)=>'<button aria-label="'+ml7(t)+'" onclick="planet7('+i+')" style="--theta:'+i*45+'deg">'+art7(v)+'</button>').join('')+'</div><h2>'+ml7(ls[q.planet][1])+' · '+(q.planet+1)+' / 8</h2><div class="actions"><button class="small" onclick="game.q.pause=!game.q.pause;render()">'+(q.pause?'▶':'Ⅱ')+'</button><button class="small" onclick="game.q.compare=!game.q.compare;render()">'+T('Banding saiz','Compare sizes')+'</button><button class="primary" onclick="play7(\'spacequiz\')">'+T('Kuiz','Quiz')+'</button></div>'+(q.compare?'<p>'+T('Diameter Matahari kira-kira ','The Sun is about ')+Math.round(109/d[q.planet])+T(' kali diameter planet ini.',' times as wide as this planet.')+'</p>':'')
}
function blocks7(q){
 let cells='';q.towers.forEach((t,i)=>{for(let z=0;z<t;z++){cells+='<div class="block7" style="--x:'+(i%q.n-(q.n-1)/2)+';--y:'+(Math.floor(i/q.n)-(q.n-1)/2)+';--z:'+z+';--colour:'+['#f58c26','#29a3ed','#60cf69'][z]+'"><i></i><i></i><i></i><i></i><i></i><i></i></div>'}});
 return '<div class="tower7"><div id="rot7">'+cells+'</div></div><div class="actions"><button class="primary" onclick="turn7(-1)">↶</button><button class="small" onclick="turn7(0)">'+T('Lihat dari atas','Top view')+'</button><button class="primary" onclick="turn7(1)">↷</button></div>'
}
function turn7(d){let q=game.q;q.rot=(q.rot||0)+d*90;$('rot7').style.transform='rotateX('+(d?55:0)+'deg) rotateZ('+(q.rot-34)+'deg)';ding5()}
function studio7(){
 let g=game,a=g.a,m=a.mode,q=g.q;
 let h='<section class="studio7">'+adventureHead(ml7(a.title),'','hub()');
 if(g.finished)return h+'<div class="finish7">'+art7(cast7[buddy7()])+'<h1>⭐ '+g.score+' / '+g.total+'</h1><button class="primary" onclick="play7(\''+a.id+'\')">↻ '+T('Main lagi','Play again')+'</button></div></section>';
 if(m==='orbit')return h+orbit7(q)+'</section>';
 h+='<div class="task7"><small>'+ (g.index+1)+' / '+g.total+'</small> '+esc(ml7(q.prompt))+'</div>';
 if(g.answered)return h+'<div class="finish7">'+(['half','same','find'].includes(m)?'<div class="donePic7">'+show7(q.opts[q.ans])+art7(cast7[buddy7()])+'</div>':art7(cast7[buddy7()]))+'<h2>'+ml7(cheers7[(p().stars+active)%4])+' ⭐</h2><div>'+esc(q.word||q.label&&ml7(q.label)||q.pic&&m==='shop'&&q.pic||'')+'</div><button class="primary" onclick="more7()">'+T('Teruskan','Continue')+' ▶</button></div></section>';
 if(m==='paint'||m==='trace')return h+'<canvas id="studioCanvas" width="480" height="480"></canvas><div class="brush7">'+inks7.map((c,i)=>'<button aria-label="'+T('Warna ','Colour ')+(i+1)+'" style="background:'+c+'" aria-pressed="'+(i===q.ink)+'" onclick="ink7(this,'+i+')"></button>').join('')+'</div><div class="actions"><button class="small" onclick="round7()">↻ '+T('Tukar','Change')+'</button><button class="small" onclick="game.q.strokes=0;render()">↺</button><button class="primary" onclick="checkCanvas7()">✓ '+T('Siap','Done')+'</button></div><div id="hint7"></div></section>';
 if(q.towers)h+=blocks7(q);
 if(q.arr)h+='<div class="pips7">'+('<span>'+'●'.repeat(q.arr[1])+'</span>').repeat(q.arr[0])+'</div>';
 if(q.seq)h+='<div class="row7">'+(m==='train'?art7(27):'')+q.seq.map(v=>'<b>'+show7(v)+'</b>').join('')+'</div>';
 if(m==='feed')h+='<div class="row7">'+art7(q.food).repeat(q.goal-q.used.length)+'</div>';
 if(q.fruit!=null)h+='<div class="fruits7">'+Array.from({length:q.x},(_,i)=>'<span class="'+(m==='minus'&&i>=q.x-q.y?'out7':'')+'">'+art7(q.fruit)+'</span>').join('')+(m==='sum'?'<b>+</b>'+art7(q.fruit).repeat(q.y):'')+'</div>';
 if(q.pic!=null)h+='<div class="ask7 '+(typeof q.pic==='string'?'text7':'')+'">'+(m==='shop'?art7(q.goods):'')+(m==='half'?art7(q.pic,'left7'):show7(q.pic))+(m==='feed'?'<b>'+q.used.length+' / '+q.goal+'</b>':'')+'</div>';
 if(m==='card')return h+'<div class="actions"><button class="small" onclick="speak(ml7(game.q.label))">🔊 '+T('Dengar','Listen')+'</button><button class="primary" onclick="round7()">'+T('Lagi','More')+' ▶</button></div></section>';
 if(m==='spell')h+='<div class="spell7">'+esc(q.progress)+'<span>'+ '·'.repeat(q.word.length-q.progress.length)+'</span></div>';
 if(m==='shop')h+='<div class="till7">'+cash7(q.sum)+' <button class="small" onclick="game.q.sum=0;render()">↺</button></div>';
 let cols=q.opts.length<=3?q.opts.length:q.opts.length===4?2:3;
 let row='<div class="opts7 '+(m==='spell'?'letters7':['same','half','feed','find'].includes(m)?'move7':'')+'" style="--columns:'+cols+'">'+q.opts.map((v,i)=>'<button data-pick7="'+i+'" '+(typeof v==='number'&&m!=='shop'?'aria-label="'+esc(alt7(v,i))+'" ':'')+'aria-pressed="'+(q.selected===i)+'" '+(q.used.includes(i)?'disabled':'')+' class="'+(i===q.selected?'chosen7':'')+'" onclick="select7('+i+')">'+(m==='shop'?(v<100?v+' sen':'RM'+v/100):m==='half'?art7(v,'right7'):show7(v))+'</button>').join('')+'</div>';
 if(q.parts)h+='<div class="match7" style="--nc:'+q.parts.length+'"><div>'+q.labels.map((v,j)=>'<button data-target7="'+j+'" class="'+((m==='paintswap'?q.opts[j]===q.parts[j]:q.used.some(i=>q.opts[i]===q.parts[j]))?'fit7':'')+'" onclick="'+(m==='paintswap'?'select7':'target7')+'('+j+')">'+show7(v)+'</button>').join('')+'</div>'+row+'</div>';
 else h+=row;
 return h+'<div id="hint7" role="status">'+esc(g.tip)+'</div></section>'
}
activityPage=function(){return game?.mode==='studio'&&!limitHit()?studio7():original7.activityPage()}
setLanguage=function(l){if(screen==='activity'&&game?.mode==='studio'){if(state.lang===l)return;state.lang=l;save();if(game.finished||game.answered)render();else round7();return}original7.setLanguage(l)}
const inks7=['#ed354d','#ff892b','#ffdc21','#37cb79','#16bbe8','#2364e6','#9852e4','#ec73ba','#965533','#fff'];
function ink7(el,i){game.q.ink=i;for(let b of el.parentElement.children)b.setAttribute('aria-pressed',String(el===b))}
function checkCanvas7(){let q=game.q;if(q.trace){let data=$('studioCanvas').getContext('2d').getImageData(0,0,480,480).data,hit=0;for(let i of q.trace)if(data[i]!==200||data[i+1]!==208)hit++;if(hit<q.trace.length*.45)return wrong7()}else if(!q.strokes)return wrong7();success7()}
function canvas7(c){
 let q=game.q,x=c.getContext('2d',{willReadFrequently:true}),draw=false,ready=false;
 x.fillStyle='white';x.fillRect(0,0,480,480);
 if(game.a.mode==='paint'){
 let im=new Image();im.onload=()=>{x.drawImage(im,q.asset%4*256,Math.floor(q.asset/4)*256,256,256,0,0,480,480);let imd=x.getImageData(0,0,480,480),d=imd.data;for(let i=0;i<d.length;i+=4)d[i]=d[i+1]=d[i+2]=d[i]<163?25:255;x.putImageData(imd,0,0);ready=true};im.src='./art7.webp'
 }else{
 x.strokeStyle=x.fillStyle='#c8d0da';x.lineWidth=31;x.lineJoin='round';
 if(game.a.group==='digit'){x.font='bold 380px sans-serif';x.textAlign='center';x.fillText(String(q.asset+1),240,378,416)}
 else{x.beginPath();if(q.asset===0)x.arc(240,240,175,0,Math.PI*2);else if(q.asset===1)x.rect(64,64,352,352);else{let n=q.asset===2?3:5;for(let i=0;i<n;i++)x.lineTo(240+192*Math.sin(2*Math.PI*i/n),240-192*Math.cos(2*Math.PI*i/n));x.closePath()}x.stroke()}
 let d=x.getImageData(0,0,480,480).data;q.trace=[];for(let i=0;i<d.length;i+=16)if(d[i]===200)q.trace.push(i);ready=true
 }
 function xy(e){let b=c.getBoundingClientRect();return [Math.max(0,Math.min(479,Math.floor((e.clientX-b.left)*480/b.width))),Math.max(0,Math.min(479,Math.floor((e.clientY-b.top)*480/b.height)))]}
 c.onpointerdown=e=>{
 if(!ready)return;let [u,v]=xy(e);let colour=inks7[q.ink];
 if(q.trace){if(q.ink===9)colour='#3388ee';draw=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(u,v);x.strokeStyle=colour;x.lineWidth=36;x.lineCap='round';return}
 let im=x.getImageData(0,0,480,480),d=new Uint32Array(im.data.buffer),start=v*480+u,old=d[start],rgb=parseInt(colour.slice(1),16),val=(0xff000000|rgb>>16|rgb&65280|(rgb&255)<<16)>>>0;
 if((old&255)===25||old===val)return;
 let stack=[start];d[start]=val;function push(j){if(d[j]===old){d[j]=val;stack.push(j)}}
 while(stack.length){let i=stack.pop();if(i%480)push(i-1);if(i%480<479)push(i+1);push(i-480);push(i+480)}
 x.putImageData(im,0,0);q.strokes++;ding5()
 };
 c.onpointermove=e=>{if(draw){x.lineTo(...xy(e));x.stroke();q.strokes++}};c.onpointerup=c.onpointercancel=()=>draw=false
}
render=function(){original7.render();if(!document.body)return;
 let c=$('studioCanvas');if(c)canvas7(c)
}
if(document.addEventListener){
 let d7;
 document.addEventListener('pointerdown',e=>{let b=e.target.closest('[data-pick7]');if(!b||game?.mode!=='studio'||(!game.q.parts&&!['same','half','feed','find'].includes(game.a.mode))||b.disabled)return;d7={b,x:e.clientX,y:e.clientY,i:e.pointerId,g:game};b.setPointerCapture(e.pointerId)});
 document.addEventListener('pointermove',e=>{let d=d7;if(!d||d.i!==e.pointerId)return;let x=e.clientX-d.x,y=e.clientY-d.y;if(Math.hypot(x,y)<7)return;d.moved=true;Object.assign(d.b.style,{transform:'translate('+x+'px,'+y+'px)',zIndex:9,pointerEvents:'none'})});
 document.addEventListener('pointercancel',()=>{if(d7){d7=null;render()}});
 document.addEventListener('pointerup',e=>{let d=d7;if(!d||d.i!==e.pointerId)return;d7=null;if(!d.moved||game!==d.g)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-target7],[data-pick7],.ask7');d.b.removeAttribute('style');if(!game.q.parts){if(t?.classList.contains('ask7'))select7(+d.b.dataset.pick7);else render();return}if(!t)return render();game.q.selected=+d.b.dataset.pick7;if(game.a.mode==='paintswap')select7(+(t.dataset.pick7??t.dataset.target7));else if(t.dataset.target7!==undefined){target7(+t.dataset.target7);render()}else render()})
}
// Star totals are per-device monotone counters. Only the three numbers and random IDs leave this device.
const scoreURL8='https://lga-stars-sync.info399405.chatgpt.site/stars',ledger8='jom-family-8',previous8={award,notice,parentsPage,home,render};
let sync8=null,phase8='pending',busy8=false,timer8,refresh8=false,registration8;
function token8(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('')}
function valid8(a){return Array.isArray(a)&&a.length===3&&a.every(n=>Number.isSafeInteger(n)&&n>=0)}
function stored8(){try{let v=JSON.parse(localStorage.getItem(ledger8));if(v&&[v.id,v.code].every(t=>/^[a-f0-9]{32}$/.test(t))&&valid8(v.mine)&&valid8(v.others))return v}catch{}}
function paintScores8(){sync8.mine.forEach((n,i)=>state.profiles[i].stars=n+sync8.others[i])}
function persist8(){paintScores8();try{localStorage.setItem(ledger8,JSON.stringify(sync8))}catch{phase8='storage'}save()}
function message8(){
 if(phase8==='storage')return T('Semak ruang simpanan peranti.','Check device storage.');
 if(!navigator.onLine||phase8==='offline')return T('Skor di peranti. Menunggu internet.','Scores saved here. Waiting for internet.');
 if(phase8==='done')return T('Skor disegerakkan','Scores synced');
 if(phase8==='retry')return T('Skor di peranti. Akan cuba lagi.','Scores saved here. Will retry.');
 return T('Skor sedang disegerakkan…','Syncing scores…')
}
function status8(s){phase8=s;document.querySelectorAll('.score8').forEach(el=>el.textContent=message8())}
function schedule8(delay=900){clearTimeout(timer8);timer8=setTimeout(()=>send8(),delay)}
function boot8(){
 return; // salinan berasingan: bintang disimpan pada peranti sahaja
 if(typeof window.addEventListener!=='function')return;
 let existing=stored8();
 sync8=existing||{code:token8(),id:token8(),mine:state.profiles.map(q=>q.stars),others:[0,0,0],linked:false};
 if(existing)sync8.mine=existing.mine.map((n,i)=>Math.max(n,state.profiles[i].stars-existing.others[i]));
 persist8();
 window.addEventListener('online',()=>schedule8(0));window.addEventListener('offline',()=>status8('offline'));
 window.addEventListener('pageshow',()=>schedule8(50));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){schedule8(0);registration8?.update().catch(()=>{})}});
 window.addEventListener('storage',e=>{if(e.key===ledger8){let v=stored8();if(v){sync8=v;paintScores8();if(screen==='profiles')render()}}});
 setInterval(()=>{if(!document.hidden&&navigator.onLine)send8()},60000);schedule8(150)
}
award=function(n=1){
 if(!sync8)return previous8.award(n);
 sync8=stored8()||sync8;paintScores8();sync8.mine[active]+=n;
 persist8();if(n>0)cheer7();status8('pending');schedule8()
}
async function send8(joinCode){
 if(!sync8||busy8)return;
 if(!navigator.onLine){status8('offline');return}
 const before=stored8()||sync8,code=joinCode||before.code,join=!!joinCode;
 if(join&&code===before.code)return toast(T('Kod ini sudah digunakan.','Already linked.'));
 let counts=[...before.mine],id=before.id;
 busy8=true;
 if(join||phase8!=='done')status8('pending');
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),13000);
 try{
  const result=await fetch(scoreURL8,{method:'POST',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl.signal,headers:{'Content-Type':'text/plain'},body:JSON.stringify({id,code,counts,join})});
  if(!result.ok)throw Error(String(result.status));
  const {ack,total}=await result.json();
  if(!valid8(ack)||!valid8(total)||ack.some((n,i)=>n<counts[i]||total[i]<n))throw Error('response');
  let current=stored8()||sync8;if(current.code!==before.code||current.id!==id)return;
  let changed=state.profiles.some((q,i)=>q.stars!==total[i]);
  sync8={...current,code,linked:join||current.linked,mine:ack.map((n,i)=>Math.max(n,current.mine[i])),others:total.map((n,i)=>n-ack[i])};
  persist8();let pending=sync8.mine.some((n,i)=>n>ack[i]);status8(pending?'pending':'done');
  if(pending)schedule8();
  if(join){render();toast(T('Skor keluarga disambungkan.','Family scores linked.'))}
  else if(changed&&['profiles','hub','rewards'].includes(screen))render()
 }catch(e){
  status8('retry');if(join)toast(e.message==='404'?T('Kod tidak ditemui.','Code not found.'):T('Belum disambungkan. Cuba lagi.','Not linked yet. Retry.'));schedule8(20000)
 }finally{clearTimeout(timer);busy8=false}
}
function pair8(){
 if(!parentOK||!sync8||sync8.linked)return;
 let code=$('pair8').value.toLowerCase().replace(/[\s-]/g,'');
 if(!/^[0-9a-f]{32}$/.test(code))return toast(T('Semak kod keluarga.','Check family code.'));
 if(busy8||!navigator.onLine)return toast(T('Tunggu internet dan cuba lagi.','Wait for internet and retry.'));
 if(confirm(T('Gabungkan bintang mengikut turutan profil 1, 2 dan 3? Pastikan turutan anak sama.','Combine stars by profile 1, 2 and 3? Check that children are in the same order.')))send8(code)
}
function reveal8(){
 if(!parentOK||!sync8)return;
 $('key8').textContent=sync8.code.match(/.{4}/g).join('-');
 if(navigator.clipboard)navigator.clipboard.writeText(sync8.code).then(()=>toast(T('Kod disalin.','Code copied.'))).catch(()=>{})
}
notice=function(){return previous8.notice()+(sync8?'<div class="score8" role="status">'+message8()+'</div>':'')}
parentsPage=function(){
 let h=previous8.parentsPage();if(!sync8)return h;
 const panel='<section class="panel cloud8"><h2>'+T('Skor keluarga','Family scores')+'</h2><div class="score8">'+message8()+'</div><p>'+T('Hanya bintang dikongsi. Susun profil anak dalam urutan yang sama. Salin kod dari peranti utama dan masukkan pada peranti kedua. Simpan kod ini secara peribadi.','Only stars sync. Keep children in the same order. Copy the code on your main device and enter it on the second device. Keep it private.')+'</p><button class="secondary" onclick="reveal8()">'+T('Tunjuk dan salin kod','Show and copy code')+'</button><output id="key8"></output>'+(sync8.linked?'':'<label class="field">'+T('Kod daripada peranti utama','Code from main device')+'<input type="password" id="pair8" maxlength="64" autocomplete="off"></label><button class="primary" onclick="pair8()">'+T('Sambungkan','Connect')+'</button>')+' <button class="small" onclick="send8()">'+T('Segerakkan','Sync now')+'</button></section>';
 return h.replace('<div class="panel">',panel+'<div class="panel">')
}
function update8(){
 if(!('serviceWorker' in navigator))return;
 let had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
 if(!had){had=true;return}refresh8=true;if(screen==='profiles')location.reload()
 });
}
render=function(){if(refresh8&&screen==='profiles'){location.reload();return}previous8.render()}
if(typeof location!=='undefined'){if(location.search||location.pathname.endsWith('/index.html'))history.replaceState(null,'',new URL('./',location.href).pathname);update8()}
