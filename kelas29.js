// One distinct recorded species as the target of each field observation.
// Keep introductory knowledge cards and their existing progress keys.
const field29=new Set(['faunaCari','faunaPadan','animal14','same']);
const birds29=[...wild22.values()].filter(x=>x.img===-2);
const baseSources29=sources26,basePool29=pool20,fieldCache29=new WeakMap();
sources26=function(kind,id){return kind==='field29'?birds29:baseSources29(kind,id)};
function fieldCard29(id,i){
 const bird=birds29[i],hide=id==='faunaCari',small=age()<5;
 const at=n=>(i+n)%birds29.length;
 const step={faunaCari:13,faunaPadan:47,animal14:83,same:121}[id];
 const all=[i,at(step),at(step*2+1)];
 if(hide&&small)all.pop();
 const mix=(a,k)=>shuffled17(a,hash16(id+bird.key+k));
 const a=mix(hide?all.slice():all.slice(0,2),'a');
 const b=hide?a.filter(j=>j!==i):mix([i,all[2]],'b');
 const row=xs=>row26(xs.map(j=>birds29[j]));
 const cue='<span class="pair26 nest29">'+row(a)+'<span class="arrow26">'+(hide?'↓':'• • •')+'</span>'+row(b)+'</span>';
 const options=all.map(j=>['<span class="choice26">'+birds29[j].pic+'</span>',[birds29[j].label]]);
 const q=card24(hide?'lost26':'group26','field:'+bird.key,cue,['♪'+bird.key],options,bird.ms.startsWith('Burung ·')?4:2);
 q.logic26={kind:'field29',task:hide?'remove':'common',a,b,answer:i,all};
 return q
}
families27.push([...field29]);
pool20=function(m){
 const rows=basePool29(m);
 if(!field29.has(m.id))return rows;
 if(!fieldCache29.has(rows)){
  const keep=rows.filter(q=>!q.logic26||q.logic26.task==='lone');
  fieldCache29.set(rows,keep.concat(birds29.map((_,i)=>fieldCard29(m.id,i))))
 }
 return fieldCache29.get(rows)
};
const renderField29=ENG9.quest16;
ENG9.quest16=function(b,c,g){
 renderField29(b,c,g);
 const info=g.current17?.logic26;
 if(info?.kind!=='field29')return;
 const seq=info.a.concat(info.b);
 const cells=b.querySelectorAll('.nest29 .cell26');
 cells.forEach((cell,i)=>{
  const bird=birds29[seq[i]];
  cell.onclick=e=>{
   e.stopPropagation();
   if(!c.alive()||busy9)return;
   cells.forEach((v,j)=>v.classList.toggle('focus26',i===j));
   if(voiceOn9())say9(['♪'+bird.key,bird.label])
  }
 })
};
// Measure only the play area, independently of the surrounding document.
function fitBoard29(){
 const page=document.querySelector('.play9.quest18'),board=page?.querySelector('.board9');
 const stage=board?.querySelector('.stage16'),choices=stage?.querySelector('.choices16');
 if(!choices)return;
 board.style.zoom='';
 page.classList.remove('compact29','fit29');
 stage.style.removeProperty('--scale29');
 board.style.removeProperty('--height29');
 const cap=Math.min(innerHeight,window.visualViewport?.height||innerHeight)-Math.max(14,parseFloat(getComputedStyle(page).paddingBottom)||0);
 const top=page.getBoundingClientRect().top;
 const end=()=>Math.max(stage.getBoundingClientRect().bottom,choices.getBoundingClientRect().bottom)-top;
 if(end()<=cap)return;
 page.classList.add('compact29');
 if(end()<=cap)return;
 const start=stage.getBoundingClientRect().top-top,h=end()-start;
 const ratio=(cap-start-4)/h;
 if(!(ratio>0&&ratio<1))return;
 stage.style.setProperty('--scale29',String(ratio));
 board.style.setProperty('--height29',Math.ceil(h*ratio+8)+'px');
 page.classList.add('fit29')
}
const mountBefore29=mount9;
mount9=function(){
 const result=mountBefore29();
 if(game?.eng==='quest16')fitBoard29();
 return result
};
let resize29;
function refit29(){
 cancelAnimationFrame(resize29);
 resize29=requestAnimationFrame(fitBoard29)
}
window.addEventListener('resize',refit29);
window.visualViewport?.addEventListener('resize',refit29);
document.fonts?.ready.then(refit29);
// Match short codes digit by digit when outside the child's counting range.
// Keep quantities and the original history key for the core counting exercises.
const numbersBefore29=numerical25;
numerical25=function(m){
 const rows=numbersBefore29(m),a=age();
 if(a>6)return rows;
 const limit=a<4?3:a===4?5:a===5?10:20;
 const speak=s=>Array.from(s,x=>num9(Number(x)));
 for(const q of rows){
  if(+q.right<=limit)continue;
  q.voice=speak(q.right);
  q.audio21=speak;
  if(q.type==='code21')q.cue=badge25(q.right)
 }
 return rows
};
