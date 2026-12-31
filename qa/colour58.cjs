
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;let checks=0;const counts={},keys=new Map();
assert.equal(colour58rows.length,21);for(const col of [2,3,4])assert.equal(new Set(colour58rows.map(r=>r[col])).size,21);
assert.equal(new Set(colour58rows.map(r=>colour58art(r[2]))).size,21);
// Cross-check against manually reviewed pictorial answer keys (independent of generated card).
const correctByTile={0:'redpair',1:'yellowsocks',2:'blue',3:'navymat',4:'greenfrog',5:'sky',6:'sky',7:'red',8:'redblue',9:'bluelid',10:'orange',11:'green',12:'purple',13:'sky',16:'redballs',17:'yellowbanana',18:'stop',19:'bluebin',21:'red',22:'greentag',23:'redcircle'};
for(const r of colour58rows){
 assert.equal(correctByTile[r[2]],r[8]);assert.notEqual(r[5],r[6]);assert.notEqual(r[8],r[9]);
 for(const t of r.slice(4,8))assert.equal(t.split('|').filter(Boolean).length,2,t);
 for(const k of r.slice(8,10))assert.ok(colour58choiceArt(k).includes('<i class='),k);
}
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const id of [...new Set(colour58rows.map(r=>r[0]))]){
 const m=catalog16.find(x=>x.id===id);assert.ok(m);
 const expected=colour58rows.filter(r=>r[0]===id&&r[1]<=a);
 if(!expected.length)continue;
 const bank=book19(m).bank16,qs=bank.filter(q=>q.colour58);
 assert.equal(qs.length,expected.length,id+' '+a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const r=expected.find(x=>x[3]===q.colour58.tag);assert.ok(r);
  assert.equal(q.colour58.min,r[1]);assert.equal(q.colour58.i,r[2]);
  assert.equal(q.voice[0],r[4]);assert.equal(prompt30(m,q),tx9(r[4]));
  assert.equal(option17(q,q.right)[0],r[5]);assert.equal(q.colour58.why,r[7]);
  assert.equal(new Set(q.opts).size,2);assert.ok(q.cue.includes('colour58art'));
  const key=identity17(m,q);if(lang==='ms')keys.set(r[3],key);else assert.equal(key,keys.get(r[3]));
  assert.ok(!bank.some(x=>!x.colour58&&prompt30(m,x)===prompt30(m,q)),r[3]);checks++;
 }
 if(lang==='ms')(counts[id]??={})[a]={total:bank.length,new:qs.length}
 }}
({checks,counts})
`,ctx);
console.log('Colour58 static audit',JSON.stringify(report));
