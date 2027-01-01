// Real guided tracing with persistent question identities, not selection-based completion.
const draw63art=i=>'<span class="draw63art" aria-hidden="true" style="background-position:'+(i%5*25)+'% '+Math.floor(i/5)*25+'%"></span>';
const draw63prior=pool20,draw63memo=new Map();
const draw63games=new Set(['bentukLukis']);
const draw63limited=id=>draw63games.has(id);
prompts16.draw63='Ikut titik yang bercahaya dengan jari.|Follow the glowing dots with your finger.';
const draw63point='Sentuh titik ini atau seret jari.|Tap this dot or drag your finger.';
const draw63praise='Syabas! Cantik lukisan kamu!|Well done! What a lovely drawing!';
pool20=function(m){
 if(!draw63limited(m.id))return draw63prior(m);
 const k=age()+'-'+state.lang;if(draw63memo.has(k))return draw63memo.get(k);
 const rows=draw63rows.filter(r=>r.min<=age()).map(r=>{
  const wrong=draw63rows.find(x=>x.tag!==r.tag&&x.min<=age()&&x.label!==r.label);
  const q=card24('draw63','draw63:'+r.tag,draw63art(r.art),[r.prompt],[[esc(tx9(r.label)),[r.label]],[esc(tx9(wrong.label)),[wrong.label]]],Math.max(0,r.min-3));
  q.draw63=r;return q
 });draw63memo.set(k,rows);return rows
};
const draw63prompt=prompt30;prompt30=(m,q)=>q.draw63?tx9(q.voice[0]):draw63prompt(m,q);
const draw63oldTexts=texts9;
const draw63texts=()=>[...new Set([...draw63rows.flatMap(r=>[r.prompt,r.label]),prompts16.draw63,draw63point,draw63praise])];
texts9=()=>[...draw63oldTexts(),...draw63texts()];
const draw63English=new Set(draw63texts().map(s=>s.split('|')[1]).filter(Boolean));
const draw63engine=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 const q=g.bank16[g.at16-g.base17];if(!q?.draw63)return draw63engine(b,c,g);
 const r=q.draw63;if(five19)g.n=g.i+Math.min(5-g.i,g.total17-g.at16);
 g.current17=q;b.dataset.kind=q.type;g.lastChoices17=q.opts;
 const paths=r.path.match(/M[^M]+/g);
 b.innerHTML='<div class="stage16 draw63stage"><div class="meter16">'+showCount17(g,q,{ids:[0],k:0})+'</div><div class="draw63layout"><button type="button" class="draw63picture" aria-label="'+esc(tx9(r.prompt))+'">'+q.cue+vIcon9()+'</button><div class="choices16 draw63board" aria-label="'+esc(tx9(prompts16.draw63))+'"><svg viewBox="0 0 100 100" class="draw63svg" aria-hidden="true">'+paths.map(d=>'<path class="draw63guide" d="'+d+'"/><path class="draw63ink" d="'+d+'"/>').join('')+'</svg><div class="draw63dots"></div></div></div></div>';
 const root=b.querySelector('.draw63stage'),board=root.querySelector('.draw63board'),svg=root.querySelector('svg.draw63svg'),guide=[...svg.querySelectorAll('.draw63guide')],ink=[...svg.querySelectorAll('.draw63ink')],wrap=root.querySelector('.draw63dots');
 let points=[],next=0,locked=false,pointer=null,previous=null;
 guide.forEach((p,seg)=>{
  const len=p.getTotalLength(),n=paths.length>1?Math.floor(r.dots/paths.length):r.dots;
  ink[seg].style.strokeDasharray=len;ink[seg].style.strokeDashoffset=len;
  for(let i=0;i<n;i++){const lenAt=len*i/(n-1),v=p.getPointAtLength(lenAt);points.push({seg,len,lenAt,x:v.x,y:v.y})}
 });
 const dots=points.map((v,i)=>{
  const el=document.createElement('button');el.type='button';el.className='draw63dot';
  el.style.left=v.x+'%';el.style.top=v.y+'%';el.setAttribute('aria-label',T('Titik ','Point ')+(i+1)+'. '+tx9(draw63point));el.innerHTML='<i aria-hidden="true"></i>';
  prepareAudio17(el,[draw63point]);el.setAttribute('aria-label',T('Titik ','Point ')+(i+1)+'. '+tx9(draw63point));el.onclick=e=>{if(e.detail===0)choose(i,true)};wrap.append(el);return el
 });
 function update(){
  dots.forEach((el,i)=>{el.classList.toggle('passed63',i<next);el.classList.toggle('next63',i===next);el.tabIndex=i===next?0:-1;el.setAttribute('aria-current',i===next?'step':'false');if(i<next)el.setAttribute('aria-disabled','true')});
 }
 function choose(i,report=false){
  if(locked||busy9||!c.alive()||game!==g)return;
  if(i!==next){if(report&&i>next)c.bad([],dots[i]);return}
  const v=points[next];ink[v.seg].style.strokeDashoffset=String(Math.max(0,v.len-v.lenAt));next++;update();
  if(next===points.length){locked=true;root.classList.add('draw63done');saveCard17(g,q);g.at16++;c.good([r.label,draw63praise]);return}
  ding9(true);
 }
 function pos(e){const rect=svg.getBoundingClientRect();return{x:(e.clientX-rect.left)/rect.width*100,y:(e.clientY-rect.top)/rect.height*100}}
 function follow(v){
  if(locked||!points[next])return;
  const r=svg.getBoundingClientRect(),radius=Math.max(9.5,22*100/Math.min(r.width,r.height));
  if(Math.hypot(v.x-points[next].x,v.y-points[next].y)<radius)choose(next);
 }
 board.onpointerdown=e=>{if(pointer!==null||locked)return;pointer=e.pointerId;board.setPointerCapture(pointer);previous=pos(e);const before=next;follow(previous);if(before===next){const wrong=points.findIndex((v,i)=>i>next&&Math.hypot(v.x-previous.x,v.y-previous.y)<8);if(wrong>=0)choose(wrong,true)}e.preventDefault()};
 board.onpointermove=e=>{
  if(pointer!==e.pointerId||!previous||locked)return;const v=pos(e),dx=v.x-previous.x,dy=v.y-previous.y,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/3));
  for(let i=1;i<=n&&!locked;i++)follow({x:previous.x+dx*i/n,y:previous.y+dy*i/n});previous=v
 };
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;previous=null}};
 root.querySelector('.draw63picture').onclick=()=>{if(voiceOn9()&&!locked&&c.alive()&&game===g){wait9();say9([r.prompt,prompts16.draw63])}};
 update();c.ask(r.prompt,[r.prompt,prompts16.draw63]);c.demo=()=>[dots[next]].filter(Boolean)
};
