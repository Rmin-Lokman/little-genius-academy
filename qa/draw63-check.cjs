const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const m=catalog16.find(x=>x.id==='bentukLukis'),ids=new Map(),counts={};let checked=0;
assert.equal(draw63rows.length,25);
for(const k of ['tag','prompt','path','art'])assert.equal(new Set(draw63rows.map(r=>r[k])).size,25,k);
for(const r of draw63rows){assert.ok(/^M[0-9]/.test(r.path));assert.ok(r.dots>=5&&r.dots<=11);assert.ok(r.min>=3&&r.min<=8);assert.equal(r.prompt.split('|').length,2);assert.equal(r.label.split('|').length,2)}
for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
 state.lang=lang;p().age=a;const bank=book19(m).bank16,expected=draw63rows.filter(r=>r.min<=a);
 assert.equal(bank.length,expected.length,lang+a);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of bank){
  assert.ok(q.draw63&&q.draw63.min<=a);assert.equal(prompt30(m,q),tx9(q.draw63.prompt));assert.equal(q.voice[0],q.draw63.prompt);assert.equal(option17(q,q.right)[0],q.draw63.label);
  if(lang==='ms')ids.set(q.draw63.tag,identity17(m,q));else assert.equal(identity17(m,q),ids.get(q.draw63.tag));
  checked++;
 }
 counts[lang+a]=bank.length
}
({checked,counts,english:draw63English.size})
`,ctx);console.log('Draw63',JSON.stringify(result));