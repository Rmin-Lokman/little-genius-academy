
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle={0:0,1:1,2:0,3:1,4:0,5:1,6:0,7:1,8:0,9:1,10:0,11:1,12:0,13:1,14:0,15:1,16:0,17:1,18:0,19:1,20:0,21:1,22:0,23:1,24:0};
assert.equal(body64rows.length,25);
for(const col of [2,3,4])assert.equal(new Set(body64rows.map(r=>r[col])).size,25);
assert.equal(new Set(body64rows.map((r,i)=>body64scene(i))).size,25);
assert.equal(new Set(body64rows.flatMap((r,i)=>[body64item(i,0),body64item(i,1)])).size,50);
for(const r of body64rows){assert.equal(r[7],oracle[r[2]]);assert.notEqual(r[5],r[6]);for(const t of [r[4],r[5],r[6],r[8]])assert.equal(t.split('|').filter(Boolean).length,2)}
const counts={},keys=new Map();let checks=0;
for(const enrich of [false,true])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,enrich);
 for(const id of body64games){
 const m=catalog16.find(x=>x.id===id);if(!m||m.min>a)continue;
 const prior=body64prior(m),bank=book19(m).bank16,qs=bank.filter(q=>q.body64),expected=body64rows.filter(r=>r[0]===id&&r[1]<=a);
 assert.equal(qs.length,expected.length,id+' '+a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length,id+' '+a+' '+lang);
 assert.ok(bank.every(q=>q.body64||(q.sense74&&q.sense74.min<=a&&sense74limited(m.id))||(q.sense86&&q.sense86.min<=a&&sense86limited(m.id))||(q.sense124&&q.sense124.min<=a&&sense124limited(m.id))||(q.body75&&q.body75.min<=a&&body75limited(m.id))||(q.body131&&q.body131.min<=a&&body131limited(m.id))||body64allowed(m,q,a)),id);
 for(const q of qs){
 const r=expected.find(x=>x[3]===q.body64.tag);assert.ok(r);assert.equal(q.body64.min,r[1]);assert.equal(q.body64.source,r[2]);assert.equal(q.voice[0],r[4]);assert.equal(prompt30(m,q),tx9(r[4]));
 assert.equal(option17(q,q.right)[0],r[5]);assert.equal(q.body64.why,r[8]);assert.equal(q.body64.side,r[7]);assert.equal(new Set(q.opts).size,2);
 assert.ok(q.cue.includes('body64scene'));const k=identity17(m,q);if(lang==='ms')keys.set(r[3],k);else assert.equal(k,keys.get(r[3]));checks++;
 }
 (counts[enrich]??={})[lang+a+id]={total:bank.length,new:qs.length,rawFiltered:prior.filter(q=>!body64allowed(m,q,a)).length};
 }
}
({checks,counts})
`,ctx);
console.log('Shape62 static audit',JSON.stringify(report));
