// Real navigation: only a passable adjacent tile can move Belang.
// Each solved puzzle records one stable topology identity, not one reward per move.
const maze69directions=['Atas|Up','Kanan|Right','Bawah|Down','Kiri|Left'];
const maze69arrows=['↑','→','↓','←'];
const maze69hint='Sentuh anak panah atau seret jari untuk bergerak.|Tap an arrow or swipe to move.';
const maze69promptText='Bantu Belang sampai ke bendera.|Help Belang reach the flag.';
const maze69praise='Syabas! Belang sudah tiba.|Well done! Belang has arrived.';
const maze69wall='Cuba jalan lain.|Try another path.';
const maze69goal='Bendera destinasi|Destination flag';
const maze69start='Kedudukan Belang|Belang’s position';
const maze69limited=id=>id==='maze';
const maze69delta=[[-1,0],[0,1],[1,0],[0,-1]];
function maze69neighbour(n,i,d){const y=Math.floor(i/n)+maze69delta[d][0],x=i%n+maze69delta[d][1];return x>=0&&y>=0&&x<n&&y<n?y*n+x:-1}
function maze69route(row,s=row[2]){
 const [,n,,g,hex]=row,m=[...hex].map(x=>parseInt(x,16)),prev=Array(n*n).fill(-1),q=[s];prev[s]=s;
 for(let z=0;z<q.length;z++){const i=q[z];if(i===g)break;for(let d=0;d<4;d++)if(m[i]>>d&1){const j=maze69neighbour(n,i,d);if(j>=0&&prev[j]<0){prev[j]=i;q.push(j)}}}
 if(prev[g]<0)throw Error('Unreachable maze');
 const route=[g];while(route.at(-1)!==s)route.push(prev[route.at(-1)]);
 return route.reverse()
}
function maze69steps(n,route){return route.slice(1).map((v,i)=>maze69delta.findIndex((_,d)=>maze69neighbour(n,route[i],d)===v))}
const maze69before=pool20,maze69cache=new Map();
prompts16.maze69=maze69promptText;
pool20=function(m){
 if(!maze69limited(m.id))return maze69before(m);
 const key=age()+'-'+state.lang;if(maze69cache.has(key))return maze69cache.get(key);
 const bank=maze69rows.flatMap((r,i)=>{
  if(r[0]>age())return [];
  const [,n,s,g,hex,len]=r,steps=maze69steps(n,maze69route(r)),bad=[(steps[0]+2)%4,...steps.slice(1)];
  const cue='<span class="maze69mini" data-size="'+n+'" data-start="'+s+'" data-goal="'+g+'" style="--maze-n:'+n+'">'+[...hex].map((v,j)=>'<i data-open="'+v+'" class="'+(j===s?'maze69ministart ':j===g?'maze69minigoal ':'')+['n','e','s','w'].map((side,d)=>(parseInt(v,16)>>d&1)?'':'wall69'+side).join(' ')+'"></i>').join('')+'</span>';
  const q=card24('maze69','maze69:'+n+':'+s+':'+g+':'+hex,cue,[maze69promptText],[[steps.map(d=>maze69arrows[d]).join(''),steps.map(d=>maze69directions[d])],[bad.map(d=>maze69arrows[d]).join(''),bad.map(d=>maze69directions[d])]],r[0]-4);
  q.maze69={i,row:r};return [q]
 });
 maze69cache.set(key,bank);return bank
};
const maze69bookBefore=book19;
book19=function(m){const d=maze69bookBefore(m);if(maze69limited(m.id))d.bank16.sort((a,b)=>b.maze69.row[0]-a.maze69.row[0]);return d};
const maze69promptBefore=prompt30;
prompt30=(m,q)=>q.maze69?tx9(maze69promptText):maze69promptBefore(m,q);
const maze69textsBefore=texts9;
const maze69texts=()=>[...maze69directions,maze69hint,maze69promptText,maze69praise,maze69wall,maze69goal,maze69start];
texts9=()=>[...maze69textsBefore(),...maze69texts()];
const maze69English=new Set(maze69texts().map(t=>t.split('|')[1]));
const maze69startBefore=start9;start9=function(id){return id==='maze'?begin17(id):maze69startBefore(id)};
const maze69engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.maze69)return maze69engine(b,c,g);
 if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 const row=q.maze69.row,[,n,s,goal,hex]=row,m=[...hex].map(v=>parseInt(v,16)),id=q.fact20;
 if(g.maze69progress?.id!==id)g.maze69progress={id,pos:s,moves:0};
 const pg=g.maze69progress;g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts;
 const open=(i,d)=>!!(m[i]>>d&1),edges=i=>['n','e','s','w'].map((name,d)=>open(i,d)?'':' wall69'+name).join('');
 b.innerHTML='<div class="stage16 maze69stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="maze69layout"><div class="choices16 maze69map" style="--maze-n:'+n+'" aria-label="'+esc(tx9(maze69promptText))+'">'+m.map((_,i)=>'<button type="button" class="maze69cell'+edges(i)+(i===goal?' maze69goal':'')+'" data-cell="'+i+'" aria-label="'+esc(T('Petak ','Square ')+(i+1))+'">'+(i===goal?'<span class="maze69flag" aria-hidden="true">⚑</span>':'')+'</button>').join('')+'</div><div class="maze69panel"><button type="button" class="maze69listen" aria-label="'+esc(tx9(maze69hint))+'">'+vIcon9()+'</button><div class="maze69controls" aria-label="'+esc(tx9(maze69hint))+'">'+maze69arrows.map((arrow,d)=>'<button type="button" data-dir="'+d+'" class="maze69move maze69dir'+d+'" aria-label="'+esc(tx9(maze69directions[d]))+'">'+arrow+'</button>').join('')+'</div></div></div></div>';
 const root=b.querySelector('.maze69stage'),board=root.querySelector('.maze69map'),cells=[...root.querySelectorAll('.maze69cell')],arrows=[...root.querySelectorAll('.maze69move')],avatar=document.createElement('span');avatar.className='maze69avatar';avatar.setAttribute('aria-hidden','true');avatar.innerHTML=pic9(204);
 let locked=false,pointer=null,origin=null,skipClick=false;
 function paint(){
  cells.forEach((el,i)=>{el.classList.toggle('maze69here',i===pg.pos);el.setAttribute('aria-label',i===pg.pos?tx9(maze69start):i===goal?tx9(maze69goal):T('Petak ','Square ')+(i+1))});
  cells[pg.pos].append(avatar);avatar.classList.remove('maze69step');void avatar.offsetWidth;avatar.classList.add('maze69step');
  arrows.forEach((el,d)=>{el.classList.toggle('maze69open',open(pg.pos,d));el.setAttribute('aria-label',tx9(maze69directions[d]));el.setAttribute('aria-pressed','false')})
 }
 function move(d){
  if(locked||busy9||!c.alive()||g!==game)return;
  if(!open(pg.pos,d)){c.bad([maze69wall],arrows[d]);return}
  const next=maze69neighbour(n,pg.pos,d);if(next<0)return;pg.pos=next;pg.moves++;paint();ding9(true);wait9();
  if(pg.pos===goal){locked=true;root.classList.add('maze69complete');saveCard17(g,q);g.at16++;delete g.maze69progress;c.good([maze69praise])}
 }
 arrows.forEach((el,d)=>{prepareAudio17(el,[maze69directions[d]]);el.onclick=()=>move(d)});
 cells.forEach((el,i)=>{el.onclick=()=>{if(skipClick){skipClick=false;return}if(i===pg.pos)return;const d=maze69delta.findIndex((_,v)=>maze69neighbour(n,pg.pos,v)===i);if(d>=0)move(d)}});
 board.onpointerdown=e=>{if(pointer!==null||locked)return;pointer=e.pointerId;origin={x:e.clientX,y:e.clientY};skipClick=false;try{board.setPointerCapture(pointer)}catch{}};
 board.onpointerup=e=>{if(pointer!==e.pointerId)return;const dx=e.clientX-origin.x,dy=e.clientY-origin.y;pointer=null;origin=null;if(Math.max(Math.abs(dx),Math.abs(dy))>20){skipClick=true;const d=Math.abs(dx)>Math.abs(dy)?dx>0?1:3:dy>0?2:0;move(d);e.preventDefault()}else{const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.maze69cell');if(target&&board.contains(target)){const i=+target.dataset.cell,d=maze69delta.findIndex((_,v)=>maze69neighbour(n,pg.pos,v)===i);if(d>=0){skipClick=true;move(d)}}}};
 board.onpointercancel=board.onlostpointercapture=e=>{if(pointer===e.pointerId){pointer=null;origin=null}};
 root.querySelector('.maze69listen').onclick=()=>{if(voiceOn9()&&!locked&&c.alive()){wait9();say9([maze69promptText,maze69hint])}};
 paint();c.ask(maze69promptText,[maze69promptText,maze69hint]);c.demo=()=>{if(locked)return[];const path=maze69route(row,pg.pos),d=maze69steps(n,path)[0];return [arrows[d]].filter(Boolean)}
};
