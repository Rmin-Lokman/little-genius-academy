const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const names=[...html.matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]).filter(f=>f!=='satu126.js');
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
let marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
vm.runInContext(code+`
state=defaults();
assert.equal(subjects34.size,49);
let counts34={},uniqueArt=new Set(),all=0,banks=0,models=0,modelGames=new Set(),limited=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);
 for(const m of catalog16.filter(x=>x.min<=a)){
  const bank=pool20(m);all+=bank.length;banks++;
  if(modes26[m.id]?.startsWith('colour')){
   for(const q of bank.filter(q=>subjects34.has(q.art32))){
    assert.ok(q.cue.includes(illustration32(q.art32)));
    assert.equal(option17(q,q.right)[0],nm9(COLOURS9[q.real27[0]]));
    uniqueArt.add(q.art32)
   }
  }
  if(!mathGames34.has(m.id))continue;
  keep20(m.id,[]);
  const seen=new Set(),views=new Set();
  for(const q of bank){
   const d=mat34(m,q);if(!d)continue;
   modelGames.add(m.id);models++;
   const v=picture34(d);
   assert.ok(!views.has(v),m.id+' repeated model '+q.fact20);views.add(v);
   const {kind,n,a:x,b:y}=d;
   const expected=kind==='quantity'?n:kind==='bus'?x-y+n:kind==='missing'?y-x:kind==='add'?x+y:kind==='sub'?x-y:kind==='product17'?x*y:x/y;
   assert.equal(Number(q.right),expected,m.id+' '+q.fact20);
   assert.ok(!/NaN|undefined/.test(v),v);
   assert.ok(!seen.has(identity17(m,q)));seen.add(identity17(m,q))
  }
  const base=book19(m),size=bank.filter(q=>appropriate34(m,q,a)).length;
  assert.equal(base.bank16.length,size,m.id+' '+a);
  assert.equal(base.total17,size);
  assert.ok(base.bank16.every(q=>appropriate34(m,q,a)));
  if(size<bank.length){
   limited++;assert.ok(size>0);
   const key=identity17(m,base.bank16[0]);keep20(m.id,[key]);
   const after=book19(m);assert.equal(after.at16,1);
   assert.ok(!after.bank16.some(q=>identity17(m,q)===key));
   store17('mathEnrich34.'+active,true);
   const enriched=book19(m);assert.equal(enriched.total17,bank.length);
   assert.equal(enriched.bank16.length,bank.length-1);
   store17('mathEnrich34.'+active,false);
   assert.equal(book19(m).bank16.length,size-1);
   keep20(m.id,base.bank16.map(q=>identity17(m,q)));
   assert.equal(book19(m).bank16.length,0);
   store17('mathEnrich34.'+active,true);
   assert.equal(book19(m).bank16.length,bank.length-size);
   store17('mathEnrich34.'+active,false);
   keep20(m.id,[]);
  }
  if(lang==='ms')counts34[m.id]??={},counts34[m.id][a]=size;
 }
}
assert.equal(uniqueArt.size,49);
assert.equal(catalog16.length,107);
assert.equal(banks,1534);
console.log('Visual34',models,'arithmetic model appearances across',modelGames.size,'games;',uniqueArt.size,'new unique assets');
console.log('Age34',limited,'limited banks',JSON.stringify(counts34));
console.log('Reviewed records',all,'bank combinations',banks);
`,ctx);
