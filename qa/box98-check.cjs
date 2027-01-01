const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='box14'),counts={},ids=new Map(),expected=[1,2,2,2,0,3,2,2,1,2,2,1,1,3,1,6,2,1,12,4,8,3,6,3,3];let checks=0;
 assert.equal(box98rows.length,25);assert.equal(new Set(box98rows.map(r=>r[1])).size,25);
 assert.equal(new Set(box98rows.map(r=>r[2])).size,25);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);keep20(m.id,[]);
  const bank=book19(m).bank16,pool=pool20(m),eligible=box98rows.filter(r=>r[0]<=a);
  assert.equal(pool.length,eligible.length);assert.equal(bank.length,eligible.length);
  assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,pool.length);assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,pool.length);
  for(const q of pool){
   const r=q.box98;assert.equal(+q.right,expected[r.art],r.tag);assert.equal(box98answer(r),expected[r.art],r.tag);
   assert.equal(r.before.length,r.after.length);assert.ok(r.after.length<=4);assert.ok([...r.before,...r.after].every(n=>Number.isInteger(n)&&n>=0&&n<=6));
   assert.ok(r.stock>=Math.max(0,box98sum(r.after)-box98sum(r.before)),r.tag);assert.ok(r.before.every((n,i)=>n<=r.after[i])||r.before.every((n,i)=>n>=r.after[i]));
   if(r.kind==='per')assert.ok(r.after.every(n=>n===r.after[0]));
   assert.ok(q.opts.includes(q.right)&&new Set(q.opts).size===q.opts.length&&q.voice.length);
   const id=identity17(m,q);if(ids.has(q.fact20))assert.equal(id,ids.get(q.fact20));else ids.set(q.fact20,id);checks++;
  }
  assert.ok(bank.every(q=>appropriate34(m,q,a)));
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;let used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,20);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,uniqueQuestions:25,uniqueObjectArt:25,handCheckedAnswers:25,crossLanguageHistory:5};
})()`,ctx);console.log('Box98 audit',JSON.stringify(r));
