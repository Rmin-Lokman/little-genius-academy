
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle={"0":0,"1":1,"2":0,"3":0,"4":0,"5":0,"6":0,"7":0,"8":0,"9":1,"10":1,"11":0,"12":0,"13":0,"14":1,"15":0,"16":0,"17":1,"18":0,"19":0,"20":0,"21":1,"22":1,"23":1,"24":0,"25":0};
assert.equal(science65rows.length,26);
for(const col of [2,3,4])assert.equal(new Set(science65rows.map(r=>r[col])).size,26);
assert.equal(new Set(science65rows.map((r,i)=>science65scene(i))).size,26);
assert.equal(new Set(science65rows.flatMap((r,i)=>[science65item(i,0),science65item(i,1)])).size,52);
for(const r of science65rows){assert.equal(r[7],oracle[r[2]]);assert.notEqual(r[5],r[6]);for(const t of [r[4],r[5],r[6],r[8]])assert.equal(t.split('|').filter(Boolean).length,2)}
const counts={},keys=new Map();let checks=0;
for(const enrich of [false,true])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,enrich);
 for(const id of science65games){
 const m=catalog16.find(x=>x.id===id);if(!m||m.min>a)continue;
 const prior=science65prior(m),bank=book19(m).bank16,qs=bank.filter(q=>q.science65),expected=science65rows.filter(r=>r[0]===id&&r[1]<=a);
 assert.equal(qs.length,expected.length,id+' '+a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length,id+' '+a+' '+lang);
 assert.ok(bank.every(q=>q.science65||q.science83),id);
 for(const q of qs){
 const r=expected.find(x=>x[3]===q.science65.tag);assert.ok(r);assert.equal(q.science65.min,r[1]);assert.equal(q.science65.source,r[2]);assert.equal(q.voice[0],r[4]);assert.equal(prompt30(m,q),tx9(r[4]));
 assert.equal(option17(q,q.right)[0],r[5]);assert.equal(q.science65.why,r[8]);assert.equal(q.science65.side,r[7]);assert.equal(new Set(q.opts).size,2);
 assert.ok(q.cue.includes('science65scene'));const k=identity17(m,q);if(lang==='ms')keys.set(r[3],k);else assert.equal(k,keys.get(r[3]));checks++;
 }
 (counts[enrich]??={})[lang+a+id]={total:bank.length,new:qs.length,rawFiltered:prior.filter(q=>!science65allowed(m,q,a)).length};
 }
}
({checks,counts})
`,ctx);
console.log('Shape62 static audit',JSON.stringify(report));
