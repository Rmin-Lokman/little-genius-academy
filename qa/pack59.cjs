
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='pack10'),counts={},keys=new Map();let checks=0;
assert.equal(pack59rows.length,20);
const oracle={0:0,1:1,2:0,3:1,4:0,5:1,6:0,7:1,8:0,10:0,11:1,12:0,13:1,14:0,17:1,19:1,20:0,22:0,23:1,24:0};
for(const col of [1,2,3])assert.equal(new Set(pack59rows.map(r=>r[col])).size,20);
assert.equal(new Set(pack59rows.map((r,i)=>pack59scene(i))).size,20);
assert.equal(new Set(pack59rows.flatMap((r,i)=>[pack59item(i,0),pack59item(i,1)])).size,40);
for(const r of pack59rows){assert.equal(r[6],oracle[r[1]]);assert.notEqual(r[4],r[5]);for(const t of [r[3],r[4],r[5],r[7]])assert.equal(t.split('|').filter(Boolean).length,2)}
for(const enrich of [false,true])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,enrich);
 const prior=pack59prior(m),bank=book19(m).bank16,qs=bank.filter(q=>q.pack59),expected=pack59rows.filter(r=>r[0]<=a);
 assert.equal(qs.length,expected.length);assert.equal(bank.filter(q=>q.type==='pack1028').length,0,'permutations remain in '+a+' '+lang+' '+enrich);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const r=expected.find(x=>x[2]===q.pack59.tag);assert.ok(r);assert.equal(q.pack59.min,r[0]);assert.equal(q.pack59.source,r[1]);assert.equal(q.voice[0],r[3]);assert.equal(prompt30(m,q),tx9(r[3]));
  assert.equal(option17(q,q.right)[0],r[4]);assert.equal(q.pack59.why,r[7]);assert.equal(q.pack59.side,r[6]);assert.equal(new Set(q.opts).size,2);
  assert.ok(q.cue.includes('pack59scene'));const k=identity17(m,q);if(lang==='ms')keys.set(r[2],k);else assert.equal(k,keys.get(r[2]));
  assert.ok(!bank.some(x=>!x.pack59&&prompt30(m,x)===prompt30(m,q)));checks++;
 }
 if(lang==='ms')(counts[enrich]??={})[a]={total:bank.length,new:qs.length,filtered:prior.filter(q=>q.type==='pack1028').length}
}
({checks,counts})
`,ctx);
console.log('Pack59 static audit',JSON.stringify(report));
