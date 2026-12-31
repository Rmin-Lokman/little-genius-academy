// A tapped strip is read independently. No timed action is required.
Object.assign(bundle23,voice31);
const spatial31=q=>q.geom27?.[0]||(q.type==='draw23'?q.fact20.slice(5):null);
function map31(code){
 const cells=Array.from(code,c=>parseInt(c,36)),rows=[],cols=[];
 for(const x of cells){
  const r=Math.floor(x/5),c=x%5;
  rows[r]=(rows[r]||0)+1;cols[c]=(cols[c]||0)+1
 }
 return {cells,rows,cols}
}
function animals31(q){
 if(q.type==='remember22')return option17(q,q.right);
 const rule=q.rule27;
 if(!rule)return [];
 return [...rule.code].map(k=>q.audio21(q.opts[rule.order.indexOf(+k)])[0])
}
function panel31(b,c,q){
 const code=spatial31(q),sequence=animals31(q);
 if(!code&&!sequence.length)return;
 const clue=b.querySelector('.cue16');if(!clue)return;
 const box=document.createElement('div');box.className='steps31';
 const speak=(v,el)=>{
  if(!c.alive()||busy9)return;
  for(const x of box.children)x.classList.toggle('active31',el===x);
  if(voiceOn9())say9(v)
 };
 if(code){
  const {rows,cols,cells}=map31(code);
  const svg=clue.querySelector('.board27 svg');
  if(svg){
   const r=78/Math.max(rows.length,cols.length);
   const x0=(100-r*cols.length)/2,y0=(100-r*rows.length)/2;
   const ns='http://www.w3.org/2000/svg';
   cells.forEach((v,i)=>{
    const x=v%5,y=Math.floor(v/5),part=document.createElementNS(ns,'rect');
    const attrs={x:x0+x*r+.6,y:y0+y*r+.6,width:r-1.2,height:r-1.2,rx:1.15,'class':'cube31','data-row':y,'data-col':x};
    for(const [k,val] of Object.entries(attrs))part.setAttribute(k,val);
    part.style.setProperty('--j',i);
    svg.appendChild(part)
   })
  }
  for(const [index,values] of [rows,cols].entries()){
   const el=document.createElement('button'),lead=index?cue31.columns:cue31.rows;
   el.type='button';el.setAttribute('aria-label',tx9(lead)+' '+values.join(', '));
   el.innerHTML='<span aria-hidden="true">'+(index?'→':'↓')+'</span>'+values.map((v,i)=>'<b style="--j:'+i+'">'+v+'</b>').join('');
   el.onclick=()=>{
    speak([lead,...values.map(v=>num9(v))],el);
    if(svg)for(const cube of svg.querySelectorAll('.cube31')){
     cube.style.setProperty('--j',cube.getAttribute(index?'data-col':'data-row'));
     cube.classList.remove('pulse31');void cube.getBoundingClientRect();cube.classList.add('pulse31')
    }
   };
   box.append(el)
  }
 }else{
  const listen=document.createElement('button');
  const memory=q.type==='remember22',lead=memory?cue31.listen:cue31.hear;
  listen.type='button';listen.textContent='🔊 '+tx9(lead);
  listen.onclick=()=>{
   if(memory)clue.click();
   speak([lead,...sequence],listen)
  };
  box.append(listen)
 }
 clue.after(box)
}
const drawBefore31=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 drawBefore31(b,c,g);
 if(g.current17)panel31(b,c,g.current17)
};
