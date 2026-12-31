const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const out={},idsByLang={};let total=0;
assert.equal(space39rows.length,120);
assert.equal(new Set(space39rows.map(r=>r[0]+':'+r[2])).size,120);
assert.equal(new Set(space39rows.map(r=>r[4])).size,120);
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(m=>skyGames22.has(m.id)&&m.min<=a)){
  const expected=space39rows.filter(r=>r[0]===m.id&&r[1]<=a);
  const arr=book19(m).bank16,qnew=arr.filter(q=>q.space39);
  assert.equal(qnew.length,expected.length,m.id+' '+a+' '+lang);
  assert.equal(new Set(arr.map(q=>identity17(m,q))).size,arr.length,m.id);
  for(const q of qnew){
   const row=expected.find(r=>r[2]===q.space39.key);
   assert.ok(row);assert.equal(q.space39.art,row[3]);
   assert.equal(prompt30(m,q),tx9(row[4]));assert.equal(q.voice[0],row[4]);
   assert.equal(option17(q,q.right)[0],row[5]);
   assert.equal(new Set(q.opts).size,3);assert.ok(q.cue.includes('space39art'));
   for(const line of [q.voice[0],...q.opts.map(s=>option17(q,s)[0])])assert.ok(bundle23[line.split('|')[1]],line);
   const key=m.id+':'+q.space39.key;
   if(lang==='ms')idsByLang[key]=identity17(m,q);else assert.equal(idsByLang[key],identity17(m,q));
   total++;
  }
  if(lang==='ms'){out[m.id]??={};out[m.id][a]=[arr.length,qnew.length]}
 }
}
({out,total,index:audioSpace39});
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&offset+size<=bytes&&size>100,line)}
console.log(JSON.stringify({counts:result.out,checks:result.total,englishClips:Object.keys(result.index).length}));
