const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+`
state=defaults();sharedHistory36=false;let checks=0;const counts={},idsByLang={};
assert.equal(spatial57rows.length,22);
for(const col of [1,2,3])assert.equal(new Set(spatial57rows.map(r=>r[col])).size,22);
assert.equal(new Set(spatial57rows.map(r=>spatial57art(r[1]))).size,22);
for(const r of spatial57rows){
 assert.ok([2,3,4,5,6].includes(r[0]));assert.notEqual(r[4],r[5]);
 for(const t of r.slice(3,7))assert.equal(t.split('|').filter(Boolean).length,2,t);
 for(const k of r.slice(7,9))assert.ok(spatial57mini[k]?.length,k)
}
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 const m=catalog16.find(x=>x.id==='blocks14'),expected=spatial57rows.filter(r=>r[0]<=a),bank=book19(m).bank16,qs=bank.filter(q=>q.spatial57);
 assert.equal(qs.length,expected.length,a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const r=expected.find(x=>x[2]===q.spatial57.tag);assert.ok(r);
  assert.equal(q.spatial57.min,r[0]);assert.equal(q.spatial57.i,r[1]);
  assert.equal(q.voice[0],r[3]);assert.equal(prompt30(m,q),tx9(r[3]));
  assert.equal(option17(q,q.right)[0],r[4]);assert.equal(q.spatial57.why,r[6]);
  assert.equal(new Set(q.opts).size,2);assert.ok(q.cue.includes('spatial57art'));
  const id=identity17(m,q);if(lang==='ms')idsByLang[r[2]]=id;else assert.equal(idsByLang[r[2]],id);
  checks++;
 }
 if(lang==='ms')counts[a]={all:bank.length,new:qs.length}
}
({checks,counts})
`,ctx);
assert.equal(report.checks,360);
console.log('Spatial57 static audit',JSON.stringify(report));
