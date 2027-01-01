const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='numTren'),counts={},ids=new Map(),expected={4:10,5:120,6:1140,7:1740,8:2340,9:2940,10:3540};
 assert.equal(train102rows.length,3540);let checks=0;
 assert.equal(new Set(train102rows.map(r=>r.key)).size,3540);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);keep20(m.id,[]);
  const pool=pool20(m),bank=book19(m).bank16;assert.equal(pool.length,expected[a],lang+a);assert.equal(bank.length,expected[a]);
  assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,pool.length);
  for(const q of pool){
   const r=q.train102,limits={4:5,5:10,6:20,7:100,8:700,9:9999,10:99999};
   assert.ok(r.min<=a&&r.nums.at(-1)<=limits[r.min]);assert.equal(+q.right,r.order[0]);
   assert.deepEqual(r.nums,r.input.slice().sort((a,b)=>a-b));
   assert.deepEqual(r.order,r.desc?r.nums.slice().reverse():r.nums);
   assert.ok(r.input.some((n,i)=>n!==r.order[i]));
   assert.ok(r.order.every((n,i)=>i===0||(r.desc?r.order[i-1]>n:r.order[i-1]<n)));
   assert.equal(new Set(r.arts).size,r.input.length);
   assert.equal(new Set(q.opts).size,r.input.length);assert.ok(q.opts.every(v=>r.nums.includes(+v)&&option17(q,v).every(t=>t&&!t.includes('undefined'))));
   assert.ok(q.voice.every(t=>t&&tx9(t)&&!t.includes('undefined')));
   assert.equal(identity17(m,q),factCode20(q.fact20));const id=identity17(m,q);
   if(ids.has(r.key))assert.equal(id,ids.get(r.key));else ids.set(r.key,id);
   checks++
  }
  assert.ok(bank.every(q=>appropriate34(m,q,a)));
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);
  assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length;
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const used=book19(m).bank16.slice(0,500).map(q=>identity17(m,q));keep20(m.id,used);
 state.lang='en';assert.equal(book19(m).bank16.length,3040);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,distinctNumericOrderingSets:3540,artCells:25,crossLanguageHistory:500}
})()`,ctx);console.log('Train102 audit',JSON.stringify(r));
