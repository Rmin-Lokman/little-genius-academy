const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='numKira'),counts={},ids=new Map();let checks=0;
 assert.equal(count97simple.length,10);assert.equal(count97subset.length,15);assert.equal(new Set(count97subset.map(r=>r[0]+'/'+r[1])).size,15);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);keep20(m.id,[]);
  const old=count97beforePool(m),pool=pool20(m),bank=book19(m).bank16,limit=countLimit34(a),expected=limit+count97subset.filter(r=>r[0]+r[1]<=Math.min(limit,10)).length;
  assert.equal(old.length,700);assert.equal(pool.length,715);assert.equal(bank.length,expected,lang+a);assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,pool.length);assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,pool.length);
  for(const [i,q] of pool.entries()){
   const r=q.count97;assert.equal(+q.right,r.n);assert.ok(q.opts.includes(q.right)&&new Set(q.opts).size===q.opts.length);assert.ok(q.voice.length);assert.ok(option17(q,q.right).every(v=>!v.includes('undefined')));
   if(i<700){assert.equal(r.n,i+1);assert.equal(identity17(m,q),identity17(m,old[i]));assert.equal(q.fact20,'quantity:'+r.n)}
   if(r.kind==='place'){const parts=count97parts(r.n);assert.equal(parts.reduce((s,[u,k])=>s+u*k,0),r.n);assert.ok(parts.every(([u,k])=>[1,10,100].includes(u)&&k>=1&&k<=9))}
   else{assert.equal(r.items.filter(x=>x.target).length,r.n);assert.equal(r.items.length,r.n+(r.other||0));assert.ok(r.items.every(x=>x.art>=0&&x.art<25));if(r.kind==='subset')assert.equal(r.items.filter(x=>!x.target).length,r.other)}
   const id=identity17(m,q);if(ids.has(q.fact20))assert.equal(id,ids.get(q.fact20));else ids.set(q.fact20,id);
   checks++;
  }
  assert.ok(bank.every(q=>appropriate34(m,q,a)));
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;let used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,710);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,retainedNumericIdentities:700,distinctSubsetOperands:15,distinctObjectArt:25,uniquePromptBank:715,crossLanguageHistory:5};
})()`,ctx);console.log('Count97 audit',JSON.stringify(r));
