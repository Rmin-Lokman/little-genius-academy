(()=>{
 const gameList=[
 ['num','numPair12','Padan bilangan','Match quantities','line',3,17],
 ['badan','bodyPair12','Padan anggota badan','Match body parts','line',4,85],
 ['warna','crayon12','Kotak krayon','Crayon box','line',3,111],
 ['duit','cashier12','Gerai buah','Fruit stall','counter',6,19],
 ['duit','change12','Pulangkan baki','Give change','counter',7,17]
 ];
 for(let [category,...g] of gameList)mod9(category).games.push(g);
 const origIcon=gicon9;
 gicon9=(g,m)=>g[0]==='crayon12'?'<span class="ic9">'+crayon('#fd6351')+'</span>':g[5]!==undefined&&g[3]!=='daily'?pic9(g[5]):origIcon(g,m);
 function crayon(col){
 return '<svg viewBox="0 0 128 80"><g transform="rotate(-24 64 40)" fill="'+col+'" stroke="#193954" stroke-width="2"><path d="M5 40L31 24H115Q123 24 123 32V48Q123 56 115 56H31Z"/><path d="M23 29L32 24V56L23 51Z" fill="#f9d395"/><path d="M43 25V55M111 25V55" stroke-width="6"/><ellipse cx="77" cy="40" rx="17" ry="10" fill="white"/><path d="M35 30H116" stroke="#fff" stroke-opacity=".55" stroke-width="5"/><path d="M35 51H116" stroke-opacity=".2" stroke-width="5"/></g></svg>'
 }
 window.crayon12=crayon;
 const format=v=>'RM'+(v/100).toFixed(2);
 let last;
 ENG9.counter=(b,c,g)=>{
 const change=g.id==='change12',sen=age()>=8;
 const foods=[17,18,19,16,21,47],fruit=pick9(foods.filter(v=>v!==last));last=fruit;
 const name=x=>nm9(FRUIT9.find(f=>f.p===x));
 let options=mix9([fruit,...mix9(foods.filter(v=>v!==fruit)).slice(0,2)]);
 const pay=sen?1000:500;
 let prices=PRICES9.filter(v=>(sen||v%100===0)&&v<pay&&(!change||PRICES9.includes(pay-v)));
 let price=draw9(g,prices,x=>x),due=change?pay-price:price,sum=0,packed=false;
 const ask=change?'Pelanggan sudah bayar. Pulangkan baki.|The customer has paid. Give the change.':'Bayar harga buah.|Pay for the fruit.';
 let title=change?'Baki|Change':'Bayaran|Payment';
 let cash=CASH9.filter(x=>x[0]!==5&&(sen||x[0]>=100)&&x[0]<=pay);
 b.innerHTML='<div class="stall12"><div class="seller12"><div class="order12">'+pic9(fruit)+'<strong>'+tx9(name(fruit))+'<br>'+format(price)+'</strong></div></div><div class="work12"></div><div role="status" class="tip12"></div></div>';
 const $m=s=>b.querySelector(s),work=$m('.work12'),tip=$m('.tip12');
 function move(el,t){let r=el.getBoundingClientRect(),z=t.getBoundingClientRect();if(matchMedia('(prefers-reduced-motion: reduce)').matches||!el.animate)return;
 let copy=el.cloneNode(true);copy.removeAttribute('id');copy.className='flying12';copy.style.cssText='position:fixed;pointer-events:none;background:white;overflow:hidden;border-radius:18px;z-index:115;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';document.body.append(copy);
 let x=z.left+z.width/2-r.left-r.width/2,y=z.top+z.height/2-r.top-r.height/2;
 copy.animate([{transform:'scale(1)'},{transform:'translate('+x*.55+'px,'+(y*.6-45)+'px) scale(.92)'},{transform:'translate('+x+'px,'+y+'px) scale(.4)',opacity:.25}],{duration:430,easing:'ease-out'}).onfinish=()=>copy.remove()
 }
 function update(){let x=$m('.sum12');x.textContent=format(sum);x.classList.remove('pulse12');void x.offsetWidth;x.classList.add('pulse12');$m('.fill12').style.width=(100*sum/due)+'%'}
 function counter(){
 work.innerHTML='<div class="receipt12" data-t="cash"><span>'+T('Harga','Price')+'<b>'+format(price)+'</b></span>'+(change?'<span>'+T('Dibayar','Paid')+'<b>'+format(pay)+'</b></span>':'')+'<span>'+tx9(title)+'<b class="sum12"></b></span><div class="meter12"><i class="fill12"></i></div></div><div class="cash12">'+cash.map(([v,t])=>'<button data-v="'+v+'" aria-label="'+tx9(t)+'">'+money9(v)+'<strong>'+format(v)+'</strong></button>').join('')+'</div><button class="reset12">↺ '+T('Kira semula','Start over')+'</button>';
 $m('.reset12').onclick=()=>{if(!busy9){sum=0;update();tip.textContent=tx9(ask);say9(ask)}};
 tip.textContent=T('Seret atau sentuh duit.','Drag or tap the money.');update();
 c.ask(ask,[ask,priceT9(price)]);
 }
 function put(el){
 if(busy9||!el.isConnected)return;
 let v=+el.dataset.v;
 if(!packed){
 if(v!==fruit){tip.textContent=T('Lihat buah dalam pesanan.','Look at the order.');return c.bad(name(v),el)}
 move(el,$m('.order12'));packed=true;ding9(true);counter();return
 }
 if(sum+v>due){tip.textContent=tx9(U9.tooMuch);return c.bad(U9.tooMuch,el)}
 move(el,$m('.receipt12'));sum+=v;update();
 if(sum===due){tip.textContent=change?T('Baki betul!','Correct change!'):T('Bayaran tepat!','Exact payment!');$m('.stall12').classList.add('paid12');return c.good(priceT9(due))}
 tip.textContent=T('Teruskan mengira.','Keep counting.');ding9(true);say9(CASH9.find(x=>x[0]===v)[1]);wait9()
 }
 work.innerHTML='<div class="orderDrop12" data-t="basket">'+pic9(px('basket'))+T('Masukkan ke dalam bakul','Put it in the basket')+'</div><div class="fruit12">'+options.map(x=>'<button data-v="'+x+'">'+pic9(x)+tx9(name(x))+'</button>').join('')+'</div>';
 tip.textContent=T('Seret atau sentuh buah.','Drag or tap a fruit.');
 dnd9(b,{drop:put,tap:el=>{put(el);return true}});
 c.demo=()=>{let val=packed?[...cash].reverse().find(([v])=>v<=due-sum)[0]:fruit;return [$m('[data-v="'+val+'"]'),$m('[data-t]')]};
 c.ask('Pilih buah yang dipesan.|Pick the fruit in the order.',['Pilih buah yang dipesan.|Pick the fruit in the order.',name(fruit)])
 };
 const previousWin=win9;
 win9=function(c,voice){
 if(c.b?.isConnected){let toast=document.createElement('div');toast.className='medal12';toast.textContent=T('★ Syabas!','★ Well done!');toast.setAttribute('role','status');let host=document.querySelector('.ask9');host?.append(toast);setTimeout(()=>toast.remove(),1250)}
 return previousWin(c,voice)
 };
 const daily=ENG9.daily;
 ENG9.daily=(b,c,g)=>{
 daily(b,c,g);
 let box=b.querySelector('.scene10'),tip=box.querySelector('.tip10');
 if(g.id==='weather10')box.classList.add(c.voice[0].startsWith('Hujan')?'rain12':'sun12');
 let observer=new MutationObserver(()=>{if(!box.isConnected)return;box.classList.toggle('celebrate12',busy9);for(let el of box.querySelectorAll('.goal10 span .pic9'))el.classList.add('pop12')});
 observer.observe(tip,{childList:true})
 };
})();
