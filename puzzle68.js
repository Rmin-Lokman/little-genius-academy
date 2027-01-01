// Stable picture IDs are independent of language, piece count and orientation.
const puzzle68games=new Set(['faunaCantum','jig']),puzzle68cache=new Map();
const puzzle68limited=id=>puzzle68games.has(id);
const puzzle68rows=id=>id==='faunaCantum'?puzzle68animals:puzzle68life;
const puzzle68path=id=>id==='faunaCantum'?'animals':'life';
function puzzle68position(image,k,piece=0){const n=5*k,x=image%5*k+piece%k,y=Math.floor(image/5)*k+Math.floor(piece/k);return {x:100*x/(n-1),y:100*y/(n-1),size:100*n}}
function puzzle68art(r,k=1,piece=0){const v=puzzle68position(r.i,k,piece);return '<i class="puz68image puz68-'+puzzle68path(r.id)+'" aria-hidden="true" style="background-size:'+v.size+'% '+v.size+'%;background-position:'+v.x+'% '+v.y+'%"></i>'}
const puzzle68hint='Seret kepingan atau sentuh petak yang betul.|Drag the piece or tap the correct square.';
const puzzle68piece='Kepingan seterusnya|Next piece';
const puzzle68preview='Lihat gambar lengkap|See the complete picture';
const puzzle68done='Syabas! Kamu berjaya mencantum gambar.|Well done! You built the whole picture.';
const puzzle68square='Petak kosong|Empty square';
prompts16.puzzle68=puzzle68hint;
const puzzle68before=pool20;
pool20=function(m){
 if(!puzzle68limited(m.id))return puzzle68before(m);
 const key=m.id+'-'+age()+'-'+state.lang;if(puzzle68cache.has(key))return puzzle68cache.get(key);
 const data=puzzle68rows(m.id);
 const bank=data.flatMap(([min,tag,label,line],i)=>{
  if(min>age())return [];
  const r={id:m.id,min,tag,label,line,i};
  const wrong=data.find(x=>x[1]!==tag&&x[0]<=age());
  // Generic deck metadata; the actual solution is the spatial mapping below.
  const q=card24('puzzle68','puzzle68:'+m.id+':'+tag,puzzle68art(r),[line],[[esc(tx9(label)),[label]],[esc(tx9(wrong[2])),[wrong[2]]]],min);
  q.puzzle68=r;return [q]
 });puzzle68cache.set(key,bank);return bank
};
const puzzle68prompt=prompt30;prompt30=(m,q)=>q.puzzle68?tx9(q.puzzle68.line):puzzle68prompt(m,q);
const puzzle68oldtexts=texts9;
const puzzle68texts=()=>[...new Set([...puzzle68animals.flatMap(r=>r.slice(2)),...puzzle68life.flatMap(r=>r.slice(2)),puzzle68hint,puzzle68piece,puzzle68preview,puzzle68done,puzzle68square])];
texts9=()=>[...puzzle68oldtexts(),...puzzle68texts()];
const puzzle68English=new Set(puzzle68texts().map(t=>t.split('|')[1]).filter(Boolean));
const puzzle68oldstart=start9;start9=function(id){if(puzzle68limited(id))return begin17(id);return puzzle68oldstart(id)};
const puzzle68engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.puzzle68)return puzzle68engine(b,c,g);
 const r=q.puzzle68;if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts;
 const k=age()<=4?2:age()<=7||innerHeight<620||innerWidth<360?3:4;
 const id=r.id+':'+r.tag+':'+k,ids=range24(k*k);
 if(g.puzzle68progress?.id!==id)g.puzzle68progress={id,order:mix9(ids),placed:new Set(),hint:age()<=4};
 const pg=g.puzzle68progress,placed=pg.placed;
 let locked=false,source,ghost=null,pointer=null,origin=null,hover=null,suppressClick=false;
 b.innerHTML='<div class="stage16 puz68stage" data-game="'+r.id+'"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="puz68layout"><div class="choices16 puz68board" style="--puz-k:'+k+'" aria-label="'+esc(tx9(r.line))+'">'+ids.map(i=>'<button type="button" class="puz68slot" data-slot="'+i+'" aria-label="'+esc(tx9(puzzle68square)+' '+(i+1))+'">'+puzzle68art(r,k,i)+'</button>').join('')+'</div><div class="puz68tray"><button type="button" class="puz68preview" aria-label="'+esc(tx9(puzzle68preview))+'">'+puzzle68art(r)+'<span class="puz68lens" aria-hidden="true">👁</span></button><div class="puz68piecewrap"><button type="button" class="puz68piece" aria-label="'+esc(tx9(puzzle68piece))+'"></button><div class="puz68count" role="status"></div></div></div></div></div>';
 const root=b.querySelector('.puz68stage'),board=root.querySelector('.puz68board'),tiles=[...root.querySelectorAll('.puz68slot')],preview=root.querySelector('.puz68preview'),count=root.querySelector('.puz68count');source=root.querySelector('.puz68piece');
 const current=()=>pg.order.find(i=>!placed.has(i));
 function repaint(){
  root.classList.toggle('puz68hint',pg.hint);preview.setAttribute('aria-pressed',String(pg.hint));
  for(const tile of tiles){const i=+tile.dataset.slot,done=placed.has(i);tile.classList.toggle('puz68placed',done);tile.disabled=done;tile.setAttribute('aria-label',done?T('Kepingan sudah dipasang','Piece placed')+' '+(i+1):tx9(puzzle68square)+' '+(i+1))}
  const i=current();source.disabled=i===undefined;source.dataset.piece=i===undefined?'':i;source.innerHTML=i===undefined?'':puzzle68art(r,k,i);count.textContent=placed.size+' / '+ids.length;
  if(i===undefined){root.classList.add('puz68complete');source.hidden=true;preview.classList.add('puz68solved')}
 }
 function clearDrag(){if(hover)hover.classList.remove('puz68over');hover=null;ghost?.remove();ghost=null;pointer=null;origin=null;source.classList.remove('puz68dragging')}
 function drop(i){
  if(locked||busy9||!c.alive()||game!==g||placed.has(i))return;
  if(i!==current()){c.bad([],tiles[i]);return}
  placed.add(i);repaint();tiles[i].classList.add('puz68snap');
  if(placed.size===ids.length){locked=true;saveCard17(g,q);g.at16++;delete g.puzzle68progress;c.good([r.label,puzzle68done]);return}
  ding9(true);wait9()
 }
 tiles.forEach((tile,i)=>{prepareAudio17(tile,[puzzle68square]);tile.onclick=()=>drop(i)});
 preview.onclick=()=>{if(locked||!c.alive()||game!==g)return;pg.hint=!pg.hint;repaint();if(voiceOn9()){wait9();say9([puzzle68preview,r.line,puzzle68hint])}};
 prepareAudio17(source,[puzzle68piece]);source.onclick=()=>{if(suppressClick){suppressClick=false;return}if(!locked&&voiceOn9()){wait9();say9(puzzle68hint)}};
 function destination(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('.puz68slot')}
 source.onpointerdown=e=>{if(locked||busy9||pointer!==null||source.disabled)return;suppressClick=false;pointer=e.pointerId;origin={x:e.clientX,y:e.clientY};try{source.setPointerCapture(pointer)}catch{}};
 source.onpointermove=e=>{
  if(pointer!==e.pointerId||locked)return;
  if(!c.alive()||game!==g){clearDrag();return}
  if(!ghost&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)>7){const rect=source.getBoundingClientRect();ghost=document.createElement('div');ghost.className='puz68ghost';ghost.style.width=rect.width+'px';ghost.style.height=rect.height+'px';ghost.innerHTML=puzzle68art(r,k,current());document.body.append(ghost);source.classList.add('puz68dragging')}
  if(!ghost)return;ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';const next=destination(e);if(hover!==next){hover?.classList.remove('puz68over');hover=next;hover?.classList.add('puz68over')}
 };
 source.onpointerup=e=>{if(pointer!==e.pointerId)return;const was=!!ghost,tile=was?destination(e):null;clearDrag();if(tile&&board.contains(tile))drop(+tile.dataset.slot);if(was){suppressClick=true;e.preventDefault()}};
 source.onpointercancel=source.onlostpointercapture=e=>{if(pointer===e.pointerId)clearDrag()};
 repaint();c.ask(r.line,[r.line,puzzle68hint]);c.demo=()=>[tiles[current()]].filter(Boolean)
};
