
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle={0:0,1:1,2:0,3:1,4:0,5:1,7:0,8:0,9:0,10:0,11:1,12:1,13:0,14:1,15:0,17:0,19:0,20:0,21:0,22:0,23:0};
assert.equal(young60rows.length,21);
for(const col of [2,3,4])assert.equal(new Set(young60rows.map(r=>r[col])).size,21);
assert.equal(new Set(young60rows.map((r,i)=>young60scene(i))).size,21);
assert.equal(new Set(young60rows.flatMap((r,i)=>[young60item(i,0),young60item(i,1)])).size,42);
for(const r of young60rows){assert.equal(r[7],oracle[r[2]]);assert.notEqual(r[5],r[6]);for(const t of [r[4],r[5],r[6],r[8]])assert.equal(t.split('|').filter(Boolean).length,2)}
const ids=['warnaKenal','warnaCari','tanglung','sock14','pop14','abcKenal','listen15','badanKenal'],counts={},keys=new Map();let checks=0;
for(const enrich of [false,true])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,enrich);
 const natural=pool20(catalog16.find(m=>m.id==='warnaKenal')).filter(q=>q.real27).map(q=>q.real27[1]),picture=pool20(catalog16.find(m=>m.id==='warnaCari')).filter(q=>q.real27).map(q=>q.real27[1]);
 assert.ok(natural.every(x=>!picture.includes(x)));
 for(const id of ids){
 const m=catalog16.find(x=>x.id===id);if(!m||m.min>a)continue;
 const prior=young60prior(m),bank=book19(m).bank16,qs=bank.filter(q=>q.young60),expected=young60rows.filter(r=>r[0]===id&&r[1]<=a);
 assert.equal(qs.length,expected.length,id+' '+a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length,id+' '+a+' '+lang);
 if(young60games.has(id))assert.ok(bank.every(q=>!q.real27),id);
 if(a<=3&&id==='listen15')assert.ok(bank.every(q=>q.type==='listen'||(q.type==='listen100'&&q.listen100?.min<=a&&q.opts.length===2&&q.opts.every(x=>String(x).includes('listen100art')))),id);
 if(a===2&&id==='abcKenal')assert.ok(bank.every(q=>q.type!=='first17'),id);
 if(a<=3&&id==='badanKenal')assert.ok(bank.every(q=>young60allowed(m,q,a)),id);
 for(const q of qs){
 const r=expected.find(x=>x[3]===q.young60.tag);assert.ok(r);assert.equal(q.young60.min,r[1]);assert.equal(q.young60.source,r[2]);assert.equal(q.voice[0],r[4]);assert.equal(prompt30(m,q),tx9(r[4]));
 assert.equal(option17(q,q.right)[0],r[5]);assert.equal(q.young60.why,r[8]);assert.equal(q.young60.side,r[7]);assert.equal(new Set(q.opts).size,2);
 assert.ok(q.cue.includes('young60scene'));const k=identity17(m,q);if(lang==='ms')keys.set(r[3],k);else assert.equal(k,keys.get(r[3]));checks++;
 }
 (counts[enrich]??={})[lang+a+id]={total:bank.length,new:qs.length,rawFiltered:prior.filter(q=>!young60allowed(m,q,a)).length};
 }
}
({checks,counts})
`,ctx);
console.log('Young60 static audit',JSON.stringify(report));
