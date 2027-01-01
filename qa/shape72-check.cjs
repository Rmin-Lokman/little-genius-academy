const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),pictures=new Set(),proofs=new Set(),prompts={ms:new Set(),en:new Set()};
 for(const [i,r] of shape72rows.entries()){assert.ok(r[0]===2||r[0]>=shape72forms[r[2]][2]);assert.ok(!pictures.has(i));pictures.add(i)}
 for(const r of shape72facts){assert.ok(!proofs.has(r[1]));proofs.add(r[1]);assert.equal(new Set(r.slice(3,6)).size,3);assert.ok(r.slice(3,6).every(k=>shape72forms[k][2]<=r[0]),r[1])}
 for(const row of [...shape72rows.map(r=>r[3]),...shape72facts.map(r=>r[2])])for(const [j,lang] of ['ms','en'].entries()){const p=row.split('|')[j];assert.ok(p&&!prompts[lang].has(p),p);prompts[lang].add(p)}
 state=defaults();sharedHistory36=false;
 for(const id of ['bentukKenal','bentukCari'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  let m=catalog16.find(x=>x.id===id);state.lang=lang;p().age=a;keep20(id,[]);let bank=book19(m).bank16.filter(q=>q.shape72);
  const expected=(id==='bentukKenal'?shape72rows:shape72facts).filter(r=>r[0]<=a).length;
  assert.equal(bank.length,expected,id+lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,expected);
  for(const q of bank){const s=q.shape72;assert.ok(s.min<=a);assert.equal(s.answer,s.opts[0]);assert.ok(q.right.includes('data-shape="'+s.answer+'"'));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts).size,3);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,3);assert.ok(s.opts.every(k=>shape72forms[k][2]<=a));const key=id+'/'+s.tag,identity=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),identity);else ids.set(key,identity)}
  const used=bank.slice(0,Math.min(5,expected)).map(q=>identity17(m,q));keep20(id,used);const remaining=book19(m).bank16.filter(q=>q.shape72);assert.equal(remaining.length,expected-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));
  counts[id+'/'+a]=expected;
 }
 return {counts,objectArt:pictures.size,propertyTasks:proofs.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Shape72 audit',JSON.stringify(r));
