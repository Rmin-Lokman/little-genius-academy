function memory70Generate(){
 const canonical=arr=>{const m=new Map();return arr.map(x=>{if(!m.has(x))m.set(x,m.size);return m.get(x)}).join('')};
 const canon=(deck,h,w)=>{let keys=[];for(let fy of [0,1])for(let fx of [0,1])for(let tr of h===w?[0,1]:[0]){const a=[];for(let i=0;i<h*w;i++){let y=Math.floor(i/w),x=i%w;if(tr)[x,y]=[y,x];if(fy)y=h-1-y;if(fx)x=w-1-x;a.push(deck[y*w+x])}keys.push(canonical(a))}return keys.sort()[0]};
 const rows=[],seen=new Set();let rng=1657253;const rand=n=>((rng=Math.imul(rng,1664525)+1013904223>>>0)%n);
 function add(a,h,w,deck){let s=canon(deck,h,w),key=h+'x'+w+':'+s;if(seen.has(key))return false;seen.add(key);rows.push([a,h,w,s]);return true}
 const enumerate=(a,h,w)=>{let d=Array(h*w).fill(-1);function visit(k){const i=d.indexOf(-1);if(i<0){add(a,h,w,d);return}d[i]=k;for(let j=i+1;j<d.length;j++)if(d[j]<0){d[j]=k;visit(k+1);d[j]=-1}d[i]=-1}visit(0)};
 enumerate(4,2,2);enumerate(4,2,3);enumerate(5,2,4);
 for(const [age,h,w] of [[6,3,4],[8,4,4]]){let count=0,attempt=0;while(count<500&&attempt++<200000){let d=Array.from({length:h*w},(_,i)=>Math.floor(i/2));for(let i=d.length-1;i>0;i--){let j=rand(i+1);[d[i],d[j]]=[d[j],d[i]]}if(add(age,h,w,d))count++}if(count!==500)throw Error('not enough boards '+count)}
 return rows
}
const fs=require('node:fs'),assert=require('node:assert/strict');
const rows=JSON.parse(fs.readFileSync('memory70-data.js','utf8').match(/const memory70rows=(\[[^\n]+\]);/)[1]);assert.deepEqual(memory70Generate(),rows);
console.log('Memory70 reproducible canonical matching boards',rows.length);