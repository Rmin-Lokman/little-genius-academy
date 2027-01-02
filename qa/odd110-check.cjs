const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='odd'),counts={},ids=new Map(),art=new Set();
 assert.equal(m.min,4);assert.equal(odd110rows.length,25);
 for(const k of [1,2,3,6,7])assert.equal(new Set(odd110rows.map(r=>r[k])).size,25,'unique concept '+k);
 assert.equal(new Set(odd110rows.flatMap(r=>r.slice(3,6))).size,75);assert.ok(odd110rows.every(r=>r.slice(2).every(v=>v.split('|').length===2&&v.split('|').every(Boolean))));
 for(let i=0;i<25;i++)for(let k=0;k<3;k++)art.add(odd110art(i,k));assert.equal(art.size,75);
 assert.ok(odd110art(17,0).includes('odd110-goat.webp'));let checks=0;
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const all=pool20(m),bank=book19(m).bank16,expected=odd110rows.filter(r=>r[0]<=a),old=odd49rows.filter(r=>r[0]<=a).length;
  const pool=all.filter(q=>q.odd110),fresh=bank.filter(q=>q.odd110);assert.equal(pool.length,expected.length);assert.equal(fresh.length,expected.length);assert.equal(bank.length,old+expected.length);assert.equal(bank.filter(q=>q.odd49).length,old);
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,bank.length);
  for(const q of pool){
   const d=q.odd110,row=odd110rows[d.i];assert.equal(d.tag,row[1]);assert.equal(d.min,row[0]);assert.ok(d.min<=a);assert.equal(q.voice[0],row[2]);assert.equal(d.why,row[6]);assert.equal(d.display,row[7]);
   assert.equal(prompt30(m,q),tx9(row[2]));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts).size,3);assert.equal(q.right,q.opts[0]);
   assert.deepEqual(q.opts.map(v=>option17(q,v)[0]),row.slice(3,6));for(let k=0;k<3;k++)assert.ok(q.opts[k].includes(odd110art(d.i,k)));
   const key=identity17(m,q);assert.equal(key,factCode20(q.fact20));if(ids.has(d.tag))assert.equal(ids.get(d.tag),key);else ids.set(d.tag,key);
   checks++
  }
  const used=fresh.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,old+expected.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));counts[a]={old,new:expected.length,total:old+expected.length}
 }
 state.lang='ms';p().age=6;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const bank=book19(m).bank16,used=bank.filter(q=>q.odd110).map(q=>identity17(m,q));assert.equal(used.length,25);keep20(m.id,used);state.lang='en';
 assert.equal(book19(m).bank16.filter(q=>q.odd110).length,0);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,distinctConcepts:25,retainedOriginal:25,artCells:75,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Odd110 audit',JSON.stringify(r));