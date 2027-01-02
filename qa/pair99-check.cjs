const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]).filter(f=>f!=='satu126.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='numPair12'),counts={},ids=new Map();let checks=0;
 assert.equal(pair99rows.length,15);assert.equal(new Set(pair99rows.map(r=>r[0]+'/'+r[1])).size,15);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);keep20(m.id,[]);
  const old=pair99beforePool(m),pool=pool20(m),bank=book19(m).bank16,limit=countLimit34(a),expected=limit+pair99rows.filter(r=>r[0]+r[1]<=Math.min(limit,10)).length;
  assert.equal(old.length,700);assert.equal(pool.length,715);assert.equal(bank.length,expected,lang+a);
  assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,pool.length);assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,pool.length);
  for(const [i,q] of pool.entries()){
   const r=q.pair99;assert.equal(+q.right,r.n);assert.ok(q.opts.includes(q.right)&&new Set(q.opts).size===q.opts.length);assert.ok(q.voice.length);
   if(i<700){assert.equal(r.n,i+1);assert.equal(identity17(m,q),identity17(m,old[i]),'retained identity '+i);assert.equal(q.fact20,'quantity:'+r.n)}
   if(r.kind==='combine'){assert.equal(r.a+r.b,r.n);assert.ok(r.artA!==r.artB);assert.ok(r.n<=10)}
   for(const s of q.opts){
    const n=+s;assert.ok(n>=1&&n<=700);
    if(n>10)assert.equal(pair99parts(n).reduce((sum,[u,k])=>sum+u*k,0),n);
    else assert.equal((pair99model(n,r.art).match(/data-art=/g)||[]).length,n);
    assert.ok(option17(q,s).every(v=>v&&!v.includes('undefined')))
   }
   const id=identity17(m,q);if(ids.has(q.fact20))assert.equal(id,ids.get(q.fact20));else ids.set(q.fact20,id);checks++
  }
  assert.ok(bank.every(q=>appropriate34(m,q,a)));
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;let used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,710);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,retainedNumericIdentities:700,distinctCombinedOperands:15,distinctObjectArt:25,uniquePromptBank:715,crossLanguageHistory:5};
})()`,ctx);console.log('Pair99 audit',JSON.stringify(r));
