const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='faunaBunyi'),counts={},common=new Set([...Object.keys(BUNYI9),...local22.map(x=>x[0])]);
 assert.equal(common.size,24);assert.equal(animal95index.size,24);assert.deepEqual([...common].sort(),[...animal95index.keys()].sort());
 const ids=new Map();let tested=0;
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16;
  assert.equal(bank.length,24+(a<8?bird42rows.filter(r=>r[1]<=a).length:500));
  const heard=new Set();for(const q of bank){const key=q.voice[0].slice(1),label=hearing42.get(q.right);
   assert.equal(q.type,'sound');assert.equal(q.voice[0],'♪'+label.k);assert.equal(key,label.k);assert.ok(!heard.has(key));heard.add(key);
   assert.ok(q.opts.every(v=>hearing42.has(v)));assert.ok(q.opts.includes(q.right));
   const id=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),id);else ids.set(key,id);tested++
  }
  const used=bank.slice(0,Math.min(500,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[lang+a]=bank.length
 }
 return {counts,distinctCommonIllustrations:animal95index.size,distinctRealRecordingIds:ids.size,checked:tested}
})()`,ctx);console.log('Animal95 preserved actual sound targets and all history IDs',JSON.stringify(r));
