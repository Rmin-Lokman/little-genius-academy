const dailyClips={"Pack your bag. Follow the pictures.": [0, 18044, 3007], "It is raining. What will keep you dry?": [18044, 16316, 2719], "It is sunny. What will protect you from the sun?": [34360, 18764, 3127], "Fill the basket. Follow the shopping list.": [53124, 20204, 3367], "Share the fruit equally.": [73328, 11708, 1951], "Lunch box": [85036, 6956, 1159], "Water bottle": [91992, 8828, 1471], "Pencil case": [100820, 8684, 1447], "Umbrella": [109504, 5660, 943], "Rain boots": [115164, 6668, 1111], "Sun hat": [121832, 6092, 1015], "Sunglasses": [127924, 8540, 1423], "Apple": [136464, 6668, 1111], "Bananas": [143132, 6668, 1111], "Carrot": [149800, 5084, 847], "Try the other plate.": [154884, 9692, 1615], "Check the pictures.": [164576, 10556, 1759], "Daily adventures": [175132, 11708, 1951], "Pack my bag": [186840, 8684, 1447], "Rain or shine": [195524, 9116, 1519], "Market basket": [204640, 8396, 1399], "Fair shares": [213036, 6812, 1135], "Listen to the sound. Which animal is it?": [219848, 16892, 2815], "Guess the animal sound": [236740, 11996, 1999], "Jawi letters": [248736, 9548, 1591], "Match quantities": [258284, 11276, 1879], "Match body parts": [269560, 10700, 1783], "Crayon box": [280260, 7532, 1255], "Fruit stall": [287792, 7676, 1279], "Give change": [295468, 8684, 1447], "The customer has paid. Give the change.": [304152, 17324, 2887], "Pay for the fruit.": [321476, 8252, 1375], "Pick the fruit in the order.": [329728, 12572, 2095]};
(()=>{
const art=i=>'<i aria-hidden="true" class="pic9 dailyArt" style="background-image:url(./daily.webp);background-position:'+i%4*100/3+'% '+Math.floor(i/4)*100/3+'%"></i>';
const names={5:'Bekal|Lunch box',6:'Botol air|Water bottle',7:'Bekas pensel|Pencil case',8:'Payung|Umbrella',9:'But hujan|Rain boots',10:'Topi|Sun hat',11:'Cermin mata hitam|Sunglasses',13:'Epal|Apple',14:'Pisang|Bananas',15:'Lobak merah|Carrot'};
const games=[['pack10','Kemas beg','Pack my bag','daily',2,4],['weather10','Hujan atau panas?','Rain or shine','daily',3,8],['shop10','Bakul pasar','Market basket','daily',3,12],['share10','Kongsi sama rata','Fair shares','daily',4,13]];
MODS9.unshift({id:'daily',pic:4,host:4,c:'#16887c',ms:'Misi Harian',en:'Daily adventures',hi:'Misi harian|Daily adventures',d:'quiz',games});
const oldIcon=gicon9,oldMod=modPage9,oldHub=hubPage,oldActivity=activityPage;
gicon9=(g,m)=>g[3]==='daily'?art(g[5]):oldIcon(g,m);
hubPage=()=>{let h=oldHub();return !v9.mod&&!v9.old?h.replace(pic9(4)+'<b>'+T('Misi Harian','Daily adventures'),art(0)+'<b>'+T('Misi Harian','Daily adventures')):h};
modPage9=()=>{let h=oldMod().split('<p class="soon9">')[0];if(!h.endsWith('</div></div>'))h+='</div>';if(v9.mod==='daily')h=h.replace(pic9(4,'bob9'),art(2));return h.replace('<div class="qn9"','<div class="how10">'+T('Berapa pusingan?','How many rounds?')+'</div><div class="qn9"')};
activityPage=()=>{let h=oldActivity();return game?.eng==='daily'?h.replace(pic9(game.host,'bob9'),art(games.findIndex(x=>x[0]===game.id))):h};
const clip=clip9;let data;
clip9=(l,t,buf,opt,tok)=>{
 if(l!=='en'||!dailyClips[t])return clip(l,t,buf,opt,tok);
 return (async()=>{try{let bytes=await(data||=fetch('./daily.bin').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}));if(tok!==voiceTok9)return;
 let [off,len,ms]=dailyClips[t],url=URL.createObjectURL(new Blob([bytes.slice(off,off+len)],{type:'audio/mpeg'}));
 try{await play9(url,ms,opt,tok)}finally{URL.revokeObjectURL(url)}
 }catch{data=null;if(tok===voiceTok9&&'speechSynthesis' in window)await tts9(l,t,null,opt)}})()
};
const last={};
ENG9.daily=(b,c,g)=>{
 const small=age()<=3, level=lv9(),pack=g.id==='pack10',shop=g.id==='shop10',share=g.id==='share10',weather=g.id==='weather10';
 const next=arr=>{let a=pick9(arr.filter(x=>x!==last[g.id]));last[g.id]=a;return a};
 const rain=weather&&next([8,10])===8, item=nextItem(), n=share?(age()>=8?3:2):1;
 function nextItem(){return shop||share?next([13,14,15]):pack?next([5,6,7]):0}
 const each=share?1+Math.floor(Math.random()*(level+1)):1;
 let want=pack?[item,...mix9([5,6,7].filter(x=>x!==item)).slice(0,Math.min(level,2))]:weather?(rain?[8,9]:[10,11]):shop?[item,...mix9([13,14,15].filter(x=>x!==item)).slice(0,Math.min(level,2))]:[item];
 if(weather&&small)want=[pick9(want)];
 let choices=share?[item]:mix9(want.concat(mix9((weather?(rain?[10,11]:[8,9]):pack?[8,10,11]:[13,14,15].filter(x=>!want.includes(x)))).slice(0,small?1:4-want.length)));
 let totals=want.map(()=>shop?1+Math.floor(Math.random()*(level+1)):1),got=want.map(()=>0),counts=Array(n).fill(0);
 let prompt=pack?'Kemas beg ikut gambar.|Pack your bag. Follow the pictures.':weather?(rain?'Hujan! Apa yang boleh mengelakkan kamu daripada basah?|It is raining. What will keep you dry?':'Panas! Apa yang boleh melindungi kamu daripada matahari?|It is sunny. What will protect you from the sun?'):shop?'Isi bakul ikut senarai beli-belah.|Fill the basket. Follow the shopping list.':'Bahagikan buah sama rata.|Share the fruit equally.';
 let remaining=()=>each*n-counts.reduce((a,b)=>a+b,0);
 const draw=()=>{
 b.innerHTML='<div class="scene10"><div class="list10" aria-live="polite"></div><div class="targets10">'+counts.map((_,i)=>'<button class="goal10" data-t="'+i+'">'+art(share?i:pack?4:shop?12:1)+'<span></span></button>').join('')+'</div><div class="items10" style="--cols:'+choices.length+'">'+choices.map(x=>'<button class="take10" data-v="'+x+'">'+art(x)+'<span>'+tx9(names[x])+'</span></button>').join('')+'</div><div role="status" class="tip10"></div></div>';
 };
 function update(){
 b.querySelector('.list10').innerHTML=share?art(item)+' × '+remaining()+' '+T('lagi','left'):want.map((x,i)=>'<span class="'+(got[i]===totals[i]?'done10':'')+'">'+art(x)+(got[i]===totals[i]?'✓':shop?got[i]+' / '+totals[i]:'')+'</span>').join('');
 b.querySelectorAll('.goal10').forEach((e,i)=>{e.setAttribute('aria-label',share?T('Pinggan ','Plate ')+(i+1):T('Letak di sini','Place here'));e.querySelector('span').innerHTML=share?'<strong>'+counts[i]+'</strong>'+art(item):want.map((x,j)=>got[j]?art(x)+(got[j]>1?'×'+got[j]:''):'').join('')||T('Letak di sini','Place here')});
 b.querySelector('.tip10').textContent=share?T('Seret buah kepada setiap kawan.','Drag fruit to each friend.'):T('Seret atau sentuh gambar.','Drag or tap a picture.');
 }
 draw();update();
 function put(el,target){
 if(busy9||el.disabled)return;
 const x=+el.dataset.v,i=want.indexOf(x),j=+target.dataset.t;
 if(share?counts[j]>=each:i<0||got[i]>=totals[i]){
 let hint=share?'Cuba pinggan lain.|Try the other plate.':'Semak gambar semula.|Check the pictures.';
 b.querySelector('.tip10').textContent=tx9(hint);return c.bad(hint,el)}
 if(share)counts[j]++;else got[i]++;
 if(!share&&got[i]===totals[i])el.disabled=true;
 update();pokes9(target);
 let voice=share?num9(counts[j]):shop?[num9(got[i]),names[x]]:names[x];
 if(share?!remaining():got.every((k,i)=>k===totals[i])){b.querySelector('.tip10').textContent=T('Syabas!','Well done!');return c.good(voice)}
 say9(voice);wait9()
 }
 dnd9(b,{drop:put,tap:el=>{if(share)return false;put(el,b.querySelector('[data-t]'));return true},name:el=>names[+el.dataset.v]});
 c.demo=()=>{let e=[...b.querySelectorAll('[data-v]')].find(el=>want.includes(+el.dataset.v)&&!el.disabled);return e&&[e,b.querySelector('[data-t="'+(share?counts.indexOf(Math.min(...counts)):0)+'"]')]};
 c.ask(prompt,pack||shop?[prompt,...want.flatMap((x,i)=>shop?[num9(totals[i]),names[x]]:[names[x]])]:prompt);
};
})();
// Keep modules without a suitable activity out of a younger child's menu.
const dailyHub10=hubPage;
hubPage=function(){
 let html=dailyHub10();
 if(!v9.mod&&!v9.old&&!limitHit()){
 let box=document.createElement('div');box.innerHTML=html;
 for(let m of MODS9)if(!m.direct&&m.games&&!m.games.some(a=>a[4]<=age()))box.querySelector('button[onclick="openMod9(\''+m.id+'\')"]')?.remove();
 return box.innerHTML
 }return html
};
const dailySort10=ENG9.sort;
ENG9.sort=(b,c,g)=>{
 dailySort10(b,c,g);
 const pool=g.id==='makanAsing'?[...FRUIT9,...VEG9]:RIDES9;
 b.querySelectorAll('[data-v]').forEach(el=>{
 const x=pool.find(k=>k.p===+el.dataset.v);if(!x)return;
 el.setAttribute('aria-label',x[state.lang]);el.title=x[state.lang];
 if(g.id==='makanAsing'&&x.p>=160&&x.p<=169)el.classList.add('veg10');
 });
 b.querySelectorAll('[data-t]').forEach(el=>{
 el.setAttribute('role','button');el.tabIndex=0;
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}};
 });
};
const dailyNotice10=notice;
notice=function(){return dailyNotice10().replace('Semua fail kandungan yang disertakan telah disimpan pada peranti.','Permainan sudah disimpan. Uji suara BM sebelum mematikan Internet.').replace('All bundled content files are saved on this device.','Games saved. Test the Malay voice before going offline.')};
