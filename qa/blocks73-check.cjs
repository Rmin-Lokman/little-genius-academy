const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const norm=p=>{const minX=Math.min(...p.map(v=>v[0])),minY=Math.min(...p.map(v=>v[1]));return p.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(v=>v.join('')).join('.')};
 const canon=p=>{let keys=[];for(const swap of [false,true])for(const sx of [-1,1])for(const sy of [-1,1])keys.push(norm(p.map(([x,y])=>swap?[sx*y,sy*x]:[sx*x,sy*y])));return keys.sort()[0]};
 const signatures=new Set(),tiers={},counts={},ids=new Map();
 for(const r of blocks73list){const p=blocks73cells(r.s),set=new Set(p.map(x=>x.join(','))),seen=new Set(),todo=[p[0]];while(todo.length){const [x,y]=todo.pop(),k=x+','+y;if(seen.has(k)||!set.has(k))continue;seen.add(k);todo.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])}assert.equal(seen.size,r.n);assert.equal(set.size,r.n);assert.equal(canon(p),r.s);assert.ok(!signatures.has(r.s));signatures.add(r.s);tiers[r.min]=(tiers[r.min]||0)+1;}
 assert.equal(signatures.size,1662);
 state=defaults();sharedHistory36=false;
 const m=catalog16.find(x=>x.id==='blocks14');
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,blocks=bank.filter(q=>q.blocks73),reviewed=bank.filter(q=>q.spatial57);
  assert.equal(blocks.length,blocks73list.filter(r=>r.min<=a).length);assert.equal(bank.length,blocks.length+reviewed.length);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of blocks){const r=q.blocks73;assert.ok(r.min<=a);assert.equal(r.options[0],r.s);assert.equal(new Set(r.options).size,3);assert.ok(r.options.every(x=>blocks73list.find(z=>z.s===x).min<=a));assert.ok(q.right.includes('data-model="'+r.s+'"'));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,3);assert.equal((q.cue.match(/blocks73hole/g)||[]).length,r.n);assert.equal((q.right.match(/blocks73raised/g)||[]).length,r.n);const key=r.s,identity=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),identity);else ids.set(key,identity);}
  const played=bank.slice(0,Math.min(500,bank.length)).map(q=>identity17(m,q));keep20(m.id,played);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-played.length);assert.ok(remaining.every(q=>!played.includes(identity17(m,q))));
  counts[lang+a]={all:bank.length,shape:blocks.length,reviewed:reviewed.length};
 }
 return {signatures:signatures.size,tiers,counts,stableIDs:ids.size};
})()`,ctx);console.log('Blocks73 independent geometry, age, answer and history',JSON.stringify(r));
