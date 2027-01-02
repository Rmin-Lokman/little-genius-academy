const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]).filter(f=>f!=='satu126.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='rideTeka'),counts={},ids=new Map(),art=new Set();assert.equal(m.min,5);assert.equal(route119rows.length,25);
 function expected(r){
  const k=r.rule,unique=a=>{assert.equal(a.length,1,r.tag);return a[0]},min=o=>unique(Object.keys(o).filter(x=>o[x]===Math.min(...Object.values(o)))),time=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  switch(k.kind){
   case 'lookup':return k.map[k.target];case 'match':return k.value;case 'after':return k.seq[k.seq.indexOf(k.target)+1];case 'last':return k.seq.at(-1);
   case 'flag':return unique(Object.keys(k.flags).filter(x=>k.flags[x]));case 'rotate':return k.directions[(k.directions.indexOf(k.start)+k.quarter+4)%4];
   case 'segments':return String(k.path.length-1);case 'intersection':return unique(k.a.filter(x=>k.b.includes(x)));
   case 'min':return min(k.values);case 'pathmin':return min(Object.fromEntries(Object.entries(k.paths).map(([x,v])=>[x,v.length])));
   case 'before':return unique(Object.keys(k.times).filter(x=>k.times[x]<k.deadline));
   case 'next':return time(Math.min(...k.times.filter(t=>t>k.now)));case 'timeadd':return time(k.start+k.duration);case 'lasttime':return k.now>k.last?'missed':k.now===k.last?'exact':'early';
   case 'join':return k.values.join('');case 'budget':return unique(Object.keys(k.values).filter(x=>k.values[x]<=k.budget));case 'difference':return String(k.b-k.a);case 'multiply':return String(k.a*k.b);
  }throw Error(r.tag)
 }
 for(const key of ['tag','prompt','display','why','i'])assert.equal(new Set(route119rows.map(r=>r[key])).size,25,key);
 for(const r of route119rows){
  assert.equal(expected(r),r.choices[0].code,r.tag);assert.equal(new Set(r.choices.map(x=>x.code)).size,3);assert.equal(r.choices.filter(v=>v.code===expected(r)).length,1);
  for(const lang of [0,1]){assert.equal(new Set(r.choices.map(x=>x.text.split('|')[lang])).size,3);assert.equal(new Set(r.evidence.map(x=>x[0].split('|')[lang])).size,r.evidence.length)}
  assert.ok([r.prompt,r.display,r.why].every(v=>v.split('|').length===2&&v.split('|').every(Boolean)));
  const pic=route119scene(r.i);assert.ok(pic.includes('data-scene="'+r.i+'"'));art.add(pic)
 }assert.equal(art.size,25);
 let checks=0;
 for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const pool=pool20(m),bank=book19(m).bank16,rows=route119rows.filter(r=>r.min<=a);
  assert.equal(pool.length,rows.length);assert.equal(bank.length,rows.length);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,rows.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,rows.length);
  for(const q of pool){const d=q.route119;assert.equal(q.voice[0],d.prompt);assert.equal(q.right,q.opts[0]);assert.ok(q.right.includes('data-code="'+expected(d)+'"'));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts.map(v=>option17(q,v)[0])).size,3);assert.equal(prompt30(m,q),tx9(d.prompt));const key=identity17(m,q);assert.equal(key,factCode20(q.fact20));if(ids.has(d.tag))assert.equal(key,ids.get(d.tag));else ids.set(d.tag,key);checks++}
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));counts[a]=bank.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const bank=book19(m).bank16,used=bank.map(q=>identity17(m,q));assert.equal(used.length,25);keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,0);
 return {counts,checks,distinctPracticalTasks:25,uniqueScenes:25,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Route119 audit',JSON.stringify(r));