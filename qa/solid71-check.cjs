const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const signatures=new Set(),tiers={},names=new Map();
 for(const [min,s] of solid71rows){const key=s.length+':'+[s,[...s].reverse().join('')].sort()[0];assert.ok(!signatures.has(key));signatures.add(key);assert.ok(+s.at(0)>0&&+s.at(-1)>0);assert.ok(new Set(s).size>1);const maximum={4:3,5:4,6:6,8:7}[min];assert.ok([...s].every(n=>+n>=0&&+n<=maximum));assert.equal(s.length,min<6?3:4);tiers[min]=(tiers[min]||0)+1}
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='solid'),counts={};
 for(let lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,expected=solid71rows.filter(r=>r[0]<=a).length;assert.equal(bank.length,expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,expected);
  for(const q of bank){const {s,opts,min}=q.solid71;assert.ok(min<=a);assert.equal(q.right,solid71shape(s));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts).size,3);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,3);assert.equal(q.voice.slice(2).map(tx9).join('|'),[...s].map(n=>tx9(num9(+n))).join('|'));assert.equal(opts[0],s);assert.ok(opts.every(v=>v.length===s.length));assert.ok(opts.slice(1).every(v=>[v,[...v].reverse().join('')].sort()[0]!==[s,[...s].reverse().join('')].sort()[0]));const id=identity17(m,q);if(names.has(q.fact20))assert.equal(names.get(q.fact20),id);else names.set(q.fact20,id)}
  const played=bank.slice(0,Math.min(500,expected)).map(q=>identity17(m,q)),set=new Set(played);keep20(m.id,played);const remain=book19(m).bank16;assert.equal(remain.length,expected-played.length);assert.ok(remain.every(q=>!set.has(identity17(m,q))));
  counts[lang+a]=expected
 }
 return {uniqueStructures:signatures.size,tiers,counts,nonduplicateSpokenOptions:true}
})()`,ctx);console.log('Solid71 independent structure and audio labels',JSON.stringify(r));
