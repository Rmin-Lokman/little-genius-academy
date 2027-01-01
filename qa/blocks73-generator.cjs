// Enumerate free polyominoes. Rotations, translations, reflections are equivalent.
const fs=require('node:fs'),assert=require('node:assert/strict');
const norm=cells=>{let x=Math.min(...cells.map(p=>p[0])),y=Math.min(...cells.map(p=>p[1]));return cells.map(p=>[p[0]-x,p[1]-y]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};
const encode=cells=>norm(cells).map(p=>p.join('')).join('.');
function canonical(cells){
 const variants=[];
 for(let swap=0;swap<2;swap++)for(let sx of [-1,1])for(let sy of [-1,1]){
  let t=cells.map(([x,y])=>swap?[sx*y,sy*x]:[sx*x,sy*y]);variants.push(encode(t))
 }
 return variants.sort()[0]
}
const decode=s=>s.split('.').map(p=>[+p[0],+p[1]]);
const bounds=s=>{let p=decode(s);return [1+Math.max(...p.map(x=>x[0])),1+Math.max(...p.map(x=>x[1]))]};
let current=new Set(['00']),rows=[],stats={};
let extra9=0;
for(let size=2;size<=9;size++){
 const next=new Set();
 for(const key of current){let p=decode(key),seen=new Set(p.map(x=>x.join(',')));for(const [x,y] of p)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
  let pos=[x+dx,y+dy];if(!seen.has(pos.join(',')))next.add(canonical([...p,pos]))
 }}
 current=next;stats[size]=next.size;
 for(const key of [...current].sort()){
  let [w,h]=bounds(key),bound=Math.max(w,h),min=size<=3?3:size<=4?4:size<=5?5:size<=8?6:8;
  if(size===9&&bound<=5&&extra9<75){min=6;extra9++}
  if(bound> (min<=5?4:min===6?5:6))continue;
  rows.push([min,size,key])
 }
}
assert.deepEqual(stats,{2:1,3:2,4:5,5:12,6:35,7:108,8:369,9:1285});
const counts={};for(const [age] of rows)counts[age]=(counts[age]||0)+1;
fs.writeFileSync(process.argv[2]||'blocks73-data.js','// Generated free polyomino shapes: no rotations/reflections counted again.\nconst blocks73rows='+JSON.stringify(rows)+';\n');
console.log({counts,all:rows.length,stats});
