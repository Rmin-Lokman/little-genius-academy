const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const out={},idsByLang={};let total=0;
assert.equal(weather40rows.length,50);
assert.equal(new Set(weather40rows.map(r=>r[1])).size,50);
assert.equal(new Set(weather40rows.map(r=>r[2])).size,50);
assert.equal(new Set(weather40rows.map(r=>r[3])).size,50);
const m=catalog16.find(m=>m.id==='weather10');
for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
 state.lang=lang;p().age=a;
 const expected=weather40rows.filter(r=>r[0]<=a);
 const bank=book19(m).bank16,qnew=bank.filter(q=>q.weather40);
 assert.equal(qnew.length,expected.length,a+' '+lang);
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qnew){
  const row=expected.find(r=>r[1]===q.weather40.key);
  assert.ok(row);assert.equal(q.weather40.art,row[2]);
  assert.equal(prompt30(m,q),tx9(row[3]));assert.equal(q.voice[0],row[3]);
  assert.equal(option17(q,q.right)[0],row[4]);
  assert.equal(new Set(q.opts).size,3);assert.ok(q.cue.includes('weather40art'));
  for(const line of [q.voice[0],...q.opts.map(s=>option17(q,s)[0])])assert.ok(bundle23[line.split('|')[1]],line);
  const key=q.weather40.key;if(lang==='ms')idsByLang[key]=identity17(m,q);else assert.equal(idsByLang[key],identity17(m,q));
  total++;
 }
 if(lang==='ms')out[a]=[bank.length,qnew.length];
}
({out,total,index:audioWeather40});
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&offset+size<=bytes&&size>100,line)}
console.log(JSON.stringify({counts:result.out,checks:result.total,englishClips:Object.keys(result.index).length}));
