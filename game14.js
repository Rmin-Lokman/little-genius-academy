(()=>{
 const games=[
 ['warna','sock14','Stoking di ampaian|Laundry day',2,0,'Cari pasangan stoking.|Find the matching socks.'],
 ['warna','pop14','Parti belon|Balloon party',2,1,'Pecahkan belon mengikut warna.|Pop the balloons of this colour.'],
 ['warna','swap14','Bengkel cat|Paint workshop',3,2,'Tukar tempat tin cat supaya sepadan dengan baju.|Swap the paint cans to match the shirts.'],
 ['num','box14','Bekal sekolah|Lunch boxes',3,3,'Isi setiap bekas. Kemudian kira semuanya.|Fill each box. Then count them all.'],
 ['num','bus14','Bas sekolah|School bus',5,5,'Turunkan penumpang di hentian ini. Berapa yang tinggal?|Let the passengers off at this stop. How many are left?'],
 ['ride','trip14','Tiket perjalanan|Travel tickets',3,4,'Pilih kenderaan yang sesuai di sini.|Choose the right vehicle for this place.'],
 ['kerja','shift14','Tempat kerja|Workplaces',3,8,'Siapa yang bekerja di sini?|Who works here?'],
 ['makan','recipe14','Pesanan dapur|Kitchen orders',3,10,'Masukkan bahan mengikut urutan gambar.|Add the ingredients in picture order.'],
 ['fauna','animal14','Penjaga haiwan|Animal keeper',3,13,'Pilih makanan yang sesuai untuk haiwan ini.|Choose a suitable food for this animal.'],
 ['abc','post14','Pos huruf|Letter delivery',4,12,'Hantar huruf kecil ke peti huruf besar yang sepadan.|Deliver the small letter to the matching capital letter.'],
 ['bentuk','blocks14','Kotak bentuk|Shape sorter',2,14,'Masukkan bentuk ke ruang yang sepadan.|Fit the shapes into the matching spaces.'],
 ['badan','sense14','Lima deria|Five senses',3,8,'Pilih anggota badan yang betul.|Choose the right body part.'],
 ['angkasa','land14','Misi mendarat|Space landing',5,15,'Dengar petunjuk dan pilih planet untuk mendarat.|Listen to the clue and choose a planet to land on.'],
 ['duit','save14','Tabung saya|My savings',6,3,'Simpan wang sehingga cukup untuk membeli barang ini.|Save enough money to buy this item.'],
 ['daily','plant14','Kebun saya|My garden',4,11,'Susun langkah menanam pokok.|Put the planting steps in order.']
 ];
 let words='jururawat|nurse;doktor gigi|dentist;posmen|postal worker;pekerja binaan|construction worker;jurugambar|photographer;nelayan|fisherman;tukang jahit|tailor;pembuat roti|baker;penjual bunga|florist;pemandu bas|bus driver;labu|pumpkin;kubis|cabbage;kubis bunga|cauliflower;lobak merah bulat|radish;kacang pis|peas;kayak|kayak;kapal terbang laut|seaplane;van|van;kapal udara|airship;ambulans|ambulance;kelawar|bat;anai-anai|termite;tupai|squirrel;landak kecil|hedgehog;memerang|otter'.split(';');
 let clues='Saya menjaga pesakit di wad.|I look after patients on a ward.;Saya memeriksa gigi.|I check teeth.;Saya menghantar surat.|I deliver letters.;Saya membina bangunan.|I construct buildings.;Saya mengambil gambar.|I take photographs.;Saya menangkap ikan.|I catch fish.;Saya menjahit pakaian.|I sew clothes.;Saya membakar roti.|I bake bread.;Saya menggubah dan menjual bunga.|I arrange and sell flowers.;Saya memandu bas.|I drive a bus.'.split(';');
 CLUES9.push(...clues);
 words.forEach((t,i)=>{let [ms,en]=t.split('|'),x={ms,en,p:300+i};if(i<10)JOBS9.push(x);else if(i<15)VEG9.push(x);else if(i<20){x.bin=[2,1,0,1,0][i-15];RIDES9.push(x)}else{ANIMALS9.push(x);FAUNA9[['liar','serangga','rimba','liar','liar'][i-20]][1].push(x)}});
 SOS9.push({a:24,b:53,k:2,t:'Penunggang basikal cedera parah selepas terjatuh.|A cyclist is badly hurt after a fall.'},{a:178,b:181,k:1,t:'Asap tebal keluar dari rumah jiran.|Thick smoke is coming from a nearby home.'},{a:25,b:52,k:0,t:'Seseorang sedang mencuri kereta.|Someone is stealing a car.'});
 const extra=['Berapa semuanya?|How many in total?','Masukkan tanah ke dalam pasu.|Put soil in the pot.','Tanam benih.|Plant a seed.','Siram sedikit air.|Add a little water.','Pokok mula tumbuh!|The plant starts to grow!','Apa yang kita gunakan untuk melihat?|What do we use to see?','Apa yang kita gunakan untuk mendengar?|What do we use to hear?','Apa yang kita gunakan untuk menghidu?|What do we use to smell?','Kita makan dengan apa?|What do we eat with?','Kita menyentuh kain dengan apa?|What do we touch fabric with?','Lihat contoh.|Show me.','Kira semua objek.|Count all the objects.','Dengar dan pilih.|Listen and choose.','Istana dan puteri|Castles and princesses'];
 THEMES9.push([extra[13],['crown','gown','mirror','castle','princess']]);
 for(let [i,v] of [['rabbit'],['egg'],['mushroom','rainbow'],['boat'],['melon','berry'],['octo'],['kite','tower']].entries())THEMES9[i][1].push(...v);
 for(let [m,id,title,min,art] of games)mod9(m).games.push([id,...title.split('|'),'adventure14',min,art]);
 const all=texts9;texts9=()=>[...all(),...games.map(x=>x[5]),...extra,...Array.from({length:21},(_,i)=>num9(i))];
 const scene=(n,s=false)=>'<i class="obj14 '+(s?'place14':'')+'" style="background-image:url(./'+(s?'scenes':'items')+'14.webp);background-position:'+n%4*100/3+'% '+Math.floor(n/4)*100/3+'%"></i>';
 const icon=gicon9;gicon9=(g,m)=>g[3]==='adventure14'?scene(g[5],true):icon(g,m);
 const others=(correct,pool,n=age()<4?2:3)=>choices15(game,correct,pool,n);
 const indices=n=>Array.from({length:n},(_,i)=>i);
 ENG9.adventure14=(b,c,g)=>{
 const id=g.id,def=games.find(x=>x[1]===id),small=age()<4,N=small?2:age()<7?3:4,ask=def[5],pick=l=>draw9(g,l,x=>String(x)),colors=['sock14','swap14'].includes(id)?fresh15(id+'.order',()=>mix9([0,1,2,3]).slice(0,N),a=>a.join('')):[],key=id==='pop14'?pick([0,1,2,3]):0;
 let go,voice=ask;b.innerHTML='<div class="set14"><div class="stage14"></div><div class="tray14"></div><div class="note14" role="status"></div></div>';
 const $=q=>b.querySelector(q),stage=$('.stage14'),tray=$('.tray14'),note=$('.note14'),tile=(v,content,label='',attrs='')=>'<button data-v="'+v+'" '+attrs+'>'+content+(label?'<span>'+esc(label)+'</span>':'')+'</button>',target=(n,h)=>'<button class="target14" data-t="'+n+'">'+h+'</button>',select=v=>$('[data-v="'+v+'"]'),slot=v=>$('[data-t="'+v+'"]'),art=x=>pic9(x),hint=(v,t)=>()=>[select(v),t!=null?slot(t):null],back=n=>{stage.innerHTML=scene(n,true)},ok=(el,s)=>{el.classList.add('right14');c.good(s||[])},bad=el=>c.bad([],el);
 function answers(list,right,html,sound,labels){
 tray.innerHTML=list.map(x=>tile(x,html(x),labels?.(x))).join('');
 go=el=>{let x=+el.dataset.v;if(x!==right)return bad(el);if(id==='land14')stage.classList.add('launch14');ok(el,sound?.(x))};c.demo=hint(right)
 }
 function countResult(n){answers(others(n,indices(n+3).filter(v=>Math.abs(v-n)<=2)),n,x=>'<b>'+x+'</b>',num9);c.ask(extra[0])}
 function pair(vals,source,dest,name){
 let remaining=vals.slice();stage.innerHTML=vals.map(x=>target(x,dest(x))).join('');let row=mix9(vals);if(row.every((x,i)=>x===vals[i]))row.push(row.shift());
 tray.innerHTML=row.map(x=>tile(x,source(x))).join('');
 function put(el,t){let x=+el.dataset.v;if(el.disabled||busy9)return;if(x!==+t.dataset.t)return bad(el);el.disabled=true;t.classList.add('right14');t.innerHTML=source(x);remaining=remaining.filter(y=>y!==x);if(!remaining.length)return c.good(name(x));ding9(true);say9(name(x));wait9()}
 dnd9(b,{drop:put,name:el=>name(+el.dataset.v)});c.demo=()=>hint(remaining[0],remaining[0])()
 }
 if(id==='sock14')pair(colors,x=>scene(x),x=>scene(x),x=>nm9(COLOURS9[x]));
 if(id==='blocks14'){let vals=varied15(g,indices(small?3:6),N);pair(vals,x=>face9(SHAPES9[x]),x=>'<div class="shadow14">'+face9(SHAPES9[x])+'</div>',x=>nm9(SHAPES9[x]))}
 if(id==='post14'){let vals=varied15(g,indices(26),N);pair(vals,x=>'<b>✉ '+LET9[x].toLowerCase()+'</b>',x=>'<b>'+LET9[x]+'</b>',x=>nm9(LETTERS9[x]))}
 if(id==='pop14'){
 let l=others(key,indices(4),N);if(!small)l=mix9([...l,key]);stage.innerHTML=scene(key+4);stage.classList.add('sample14');tray.innerHTML=l.map((x,i)=>tile(x,scene(x+4),nmLabel(x),'style="--j:'+i+'"')).join('');tray.classList.add('float14');
 function nmLabel(x){return tx9(nm9(COLOURS9[x]))}
 voice=[ask,nm9(COLOURS9[key])];go=el=>{if(+el.dataset.v!==key)return bad(el);el.disabled=true;el.classList.add('burst14');if(!tray.querySelector('[data-v="'+key+'"]:not(:disabled)'))c.good(nm9(COLOURS9[key]));else ding9(true)};
 c.demo=()=>[tray.querySelector('[data-v="'+key+'"]:not(:disabled)')]}
 if(id==='swap14'){
 let row=mix9(colors);if(row.every((x,i)=>colors[i]===x))row.push(row.shift());stage.innerHTML=colors.map(x=>scene(12+x)).join('');let paint=()=>tray.innerHTML=row.map((x,i)=>tile(i,scene(x+8),'','data-t="'+i+'" class="'+(colors[i]===x?'right14':'')+'"')).join('');paint();
 dnd9(b,{can:(a,z)=>a!==z,drop:(a,z)=>{let i=+a.dataset.v,j=+z.dataset.v;[row[i],row[j]]=[row[j],row[i]];paint();if(row.every((x,i)=>x===colors[i]))c.good();else{ding9(true);wait9()}}});
 c.demo=()=>{if(row.every((x,i)=>x===colors[i]))return null;let i=row.findIndex((x,j)=>colors[j]!==x);return hint(i,row.indexOf(colors[i]))()}}
 if(id==='box14'){
 let limits=small?[1,1+Math.floor(Math.random()*2)]:[1+Math.floor(Math.random()*4),1+Math.floor(Math.random()*4)],filled=[0,0],f=take15('lunchFruit',FRUIT9).p;
 stage.innerHTML=limits.map((n,i)=>target(i,'<strong>0 / '+n+'</strong><div class="mini14"></div>')).join('');tray.innerHTML=tile(f,art(f));let next=()=>filled[0]<limits[0]?0:1;
 let put=(el,t)=>{if(busy9)return;if(go)return go(el);let i=+t.dataset.t;if(filled[i]>=limits[i])return bad(t);filled[i]++;t.querySelector('strong').textContent=filled[i]+' / '+limits[i];t.lastElementChild.insertAdjacentHTML('beforeend',art(f));ding9(true);if(filled.every((n,i)=>n===limits[i]))countResult(filled[0]+filled[1]);else say9(num9(filled[i]))};
 c.demo=()=>hint(f,next())();dnd9(b,{tap:el=>{if(go)go(el);else put(el,slot(next()));return true},drop:put})
 }
 if(id==='bus14'){
 let n=pick(indices(age()<7?4:8).map(i=>i+3)),off=take15('bus'+n,indices(n-1).map(i=>i+1)),left=n;
 stage.innerHTML=scene(5,true)+'<b>'+n+' − '+off+' = ?</b>';tray.classList.add('pass14');tray.innerHTML=indices(n).map(i=>tile(i,art([4,5,48,49,12][i%5]))).join('');
 note.textContent=T('Turun','Get off')+' 0 / '+off;
 c.demo=()=>[tray.querySelector('button:not(:disabled)')];go=el=>{el.disabled=true;el.classList.add('exit14');left--;note.textContent=T('Turun','Get off')+' '+(n-left)+' / '+off;ding9(true);
 if(n-left===off){stage.innerHTML='<b>'+n+' − '+off+' = ?</b><div class="pass14">'+Array.from(tray.querySelectorAll('button:not(:disabled)')).map(e=>e.innerHTML).join('')+'</div>';tray.classList.remove('pass14');answers(others(left,indices(n+2)),left,x=>'<b>'+x+'</b>',num9);c.ask(ask)}}}
 if(id==='shift14'||id==='trip14'){
 let work=id==='shift14',pairs=work?[[8,53],[9,54],[10,57],[11,56],[12,55],[15,106]]:[[4,27],[5,63],[6,29],[7,41]],r=pick(indices(pairs.length)),right=pairs[r][1],name=n=>nm9((work?JOBS9:RIDES9).find(x=>x.p===n));
 back(pairs[r][0]);answers(others(right,pairs.map(x=>x[1])),right,art,name,x=>tx9(name(x)))}
 if(id==='recipe14'){let seq=fresh15('recipe',()=>mix9([95,160,161,162,163,164,23,168,310,311,312,313,314]).slice(0,N),a=>a.join(',')),pos=0;
 stage.innerHTML=seq.map((x,i)=>target(i,art(x))).join('');slot(0).classList.add('current14');let row=mix9(seq);tray.innerHTML=row.map(x=>tile(x,art(x))).join('');
 const put=(el,t)=>{if(+el.dataset.v!==seq[pos]||+t.dataset.t!==pos)return bad(el);let nm=nm9(VEG9.find(x=>x.p===seq[pos]));el.disabled=true;t.className='right14';if(++pos===N)return c.good(nm);slot(pos).classList.add('current14');say9(nm);wait9()};
 dnd9(b,{drop:put,tap:el=>{put(el,slot(pos));return true}});c.demo=()=>hint(seq[pos],pos)()}
 if(id==='animal14'){let pair=[[12,95],[11,18],[8,0],[43,23]],r=pick(indices(4)),[animal,x]=pair[r];
 stage.innerHTML=art(animal);let list=[42,25,27,24,150,41,26,28,63,31,30,152];answers(choices15(g,x,list,3),x,art,()=>nm9(ANIMALS9.find(y=>y.p===animal)))}
 if(id==='sense14'){let vals=[2,3,4,5,10],r=pick(indices(5)),right=vals[r],nm=x=>nm9(BODY9[x]);voice=extra[5+r];stage.innerHTML=scene(8,true);answers(others(right,vals),right,x=>body9(ring9(BODY9[x])),nm,x=>tx9(nm(x)))}
 if(id==='land14'){let r=pick(indices(8));voice=planetHints14[r];stage.innerHTML=art(42)+scene(15,true);let name=x=>nm9(PLANETS9[x]);answers(others(r,indices(8)),r,x=>art(PLANETS9[x].p),name,x=>tx9(name(x)))}
 if(id==='save14'){let due=pick([200,300,400,500,600,700,800,900,1000]),sum=0,values=age()<8?[100,500]:[50,100,500],rm=x=>'RM'+(x/100).toFixed(2);
 stage.innerHTML=art(take15("saving.fruit",FRUIT9).p)+target(0,'<b>'+rm(due)+'</b><progress max="'+due+'" value="0"></progress><strong>RM0.00</strong>');tray.innerHTML=values.map(x=>tile(x,money9(x),rm(x))).join('');
 let put=el=>{let v=+el.dataset.v;if(sum+v>due)return c.bad(U9.tooMuch,el);sum+=v;$('progress').value=sum;$('strong').textContent=rm(sum);if(sum===due)c.good();else{ding9(true);wait9()}};
 c.demo=()=>hint([...values].reverse().find(v=>sum+v<=due),0)();dnd9(b,{drop:put,tap:el=>{put(el);return true}})}
 if(id==='plant14'){let idx=0,order=fresh15('plant',()=>mix9([1,2,3]),a=>a.join(''));const grow=()=>{stage.innerHTML=scene(11,true)+'<b>'+idx+' / 3</b>';tray.innerHTML=order.map(n=>tile(n,plant14(n),tx9(extra[n]),n<=idx?'disabled':'')).join('')};grow();go=el=>{if(+el.dataset.v!==idx+1)return bad(el);let word=extra[++idx];grow();if(idx===3){stage.classList.add('grow14');c.good(extra[4])}else{say9(word);wait9()}};c.demo=()=>[select(idx+1)]}
 if(go)b.onclick=e=>{let el=e.target.closest('[data-v]');if(el&&!busy9&&!el.disabled)go(el)};
 c.ask(Array.isArray(voice)?ask:voice,voice)
 };
 function plant14(n){return svg9('<path d="M13 37H87L76 89H24Z" fill="#de6e41"/><ellipse cx="50" cy="37" rx="38" ry="10" fill="#774035"/>'+(n===1?'':n===2?'<ellipse cx="50" cy="30" rx="11" ry="16" fill="#ffca58"/>':'<path d="M50 0Q13 45 50 46Q87 45 50 0" fill="#21adfb"/>'))}
})();
const planetHints14=['Planet paling dekat dengan Matahari.|The closest planet to the Sun.','Planet paling panas.|The hottest planet.','Di sinilah kita tinggal.|This is where we live.','Planet merah.|The red planet.','Planet paling besar.|The largest planet.','Planet dengan gelang lebar yang jelas kelihatan.|The planet with wide and clearly visible rings.','Planet yang berputar mengiring.|The planet that spins on its side.','Planet paling jauh daripada Matahari.|The farthest planet from the Sun.'];
const bank14=texts9;texts9=()=>[...bank14(),...planetHints14];
(()=>{
 const path=d=>'<path d="'+d+'"/>',oval=(x,y,r,h=r,f='white')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'"/>',eye=(x,y)=>oval(x,y,7,9,'#191919'),box=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="white"/>',smile=path('M165 235Q200 270 235 235'),face=eye(146,195)+eye(254,195)+smile,roof=path('M45 155L200 35L355 155Z'),crown=path('M73 281L45 108L136 166L200 64L264 166L355 108L327 281Z M70 246H330')+oval(200,195,25)+oval(45,95,15)+oval(200,48,15)+oval(355,95,15);
 Object.assign(LINE9,{
 crown,gown:path('M165 40Q200 108 235 40L300 75L276 138L250 125L240 161Q333 235 357 335Q200 398 43 335Q67 235 160 161L150 125L124 138L100 75Z M160 161H240M165 180H235M183 183L136 355M217 183L264 355')+oval(200,168,19),
 mirror:box(171,215,58,159)+oval(200,151,135,130)+oval(200,151,105,100)+path('M139 140L193 86M158 165L224 99')+oval(200,321,12),
 castle:roof+box(90,155,220,201)+box(33,120,80,236)+box(287,120,80,236)+path('M28 120L73 45L118 120ZM282 120L327 45L372 120ZM156 356V281A44 44 0 0 1 244 281V356')+oval(200,193,20)+box(57,160,32,54)+box(311,160,32,54),
 princess:oval(200,214,150,146)+path('M127 290L65 360H335L273 290Z')+oval(200,202,112,105)+face+path('M91 175Q160 176 200 117Q240 176 309 175')+'<g transform="translate(91 3) scale(.55)" fill="white">'+crown+'</g>'+oval(200,324,15),
 rabbit:oval(134,119,46,102)+oval(266,119,46,102)+oval(134,117,22,73)+oval(266,117,22,73)+oval(200,239,146,120)+face+oval(200,225,12,8)+path('M95 237L33 220M99 267L33 280M305 237L367 220M301 267L367 280'),
 egg:oval(200,201,135,167)+path('M66 229L103 273L158 215L210 270L256 225L297 268L334 229')+eye(150,154)+eye(250,154)+path('M175 180L200 205L225 180Z')+oval(150,307,20)+oval(230,318,19),
 mushroom:box(105,152,190,211)+path('M16 192C16 -20 384 -20 384 192Q200 225 16 192Z')+oval(200,102,45)+oval(88,148,22)+oval(312,148,22)+eye(155,261)+eye(245,261)+path('M171 294Q200 322 229 294'),
 rainbow:indices(6).map(i=>path('M'+(24+i*27)+' 284A'+(176-i*27)+' '+(176-i*27)+' 0 0 1 '+(376-i*27)+' 284')).join('')+oval(106,292,90,49)+oval(294,292,90,49)+oval(320,53,30),
 boat:path('M35 263H365L300 355H100Z M200 263V34L344 234H200M175 88L62 234H175Z')+oval(140,305,16)+oval(200,305,16)+oval(260,305,16),
 melon:path('M24 108H376A176 176 0 0 1 24 108ZM55 108A145 145 0 0 0 345 108')+[99,166,233,300].map(x=>oval(x,161,7,13)).join('')+oval(200,217,7,13),
 berry:path('M200 98C-75 32 103 369 200 369C297 369 475 32 200 98Z')+path('M200 97Q83 15 100 80L166 111L99 157L200 130L301 157L234 111L300 80Q317 15 200 97Z')+[117,200,283].map(x=>oval(x,203,7,12)).join('')+oval(160,266,7,12)+oval(240,266,7,12),
 octo:indices(8).map(i=>oval(46+44*i,269,21,61+14*(i%2))).join('')+oval(200,158,144,123)+face,
 kite:path('M200 25L342 132L200 290L58 132ZM200 25V290M58 132H342M200 290Q295 355 112 366M198 335L245 313V357Z'),
 tower:box(172,145,56,222)+path('M200 21V84M65 102H335L283 187H117ZM85 138H315M150 102V173M250 102V173')+oval(200,91,132,19)+box(105,343,190,30)
 });
 function indices(n){return Array.from({length:n},(_,i)=>i)}
 const oldJig=ENG9.jig;
 ENG9.jig=(b,c,g)=>{
 if(g.i%3===2)return oldJig(b,c,g);
 let x=draw9(g,indices(16),n=>'room'+n),cols=age()<4?2:3,rows=age()<7?2:3,k=cols,ids=indices(cols*rows);
 const cell=v=>{let i=v%cols,j=Math.floor(v/cols),nx=4*cols,ny=4*rows;return '<span class="pz9" style="background:url(./scenes14.webp) '+((x%4*cols+i)*100/(nx-1))+'% '+((Math.floor(x/4)*rows+j)*100/(ny-1))+'%/'+(nx*100)+'% '+(ny*100)+'%"></span>'};
 b.innerHTML='<div class="jigwrap9"><div class="jig9" style="--k:'+cols+';--ar:1">'+ids.map(i=>'<div class="slot9 js9" data-t="'+i+'"><em>'+cell(i)+'</em></div>').join('')+'</div></div>'+tray9(ids,cell,'jigt9 k'+k);
 b.style.setProperty('--k',cols);b.style.setProperty('--ar',rows/cols);fill9(b,c,{slots:ids,tileHtml:cell});c.ask(U9.jig)
 };
})();
