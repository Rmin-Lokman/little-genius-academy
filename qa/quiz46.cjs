const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
let local=new Map();const ctx=vm.createContext({console,assert,localStorage:{getItem(k){return local.get(k)||null},setItem(k,v){local.set(k,v)}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
assert.equal(quiz46rows.length,25);assert.equal(new Set(quiz46rows.map(r=>r[2])).size,25);assert.equal(new Set(quiz46rows.map(r=>r[1])).size,25);
const answers=['Teleskop','Tempat gelap','Awan tebal','Graviti Bumi','Graviti lebih lemah','Bulan','Buruj','Bulan','Badan menghalang cahaya','Karbon dioksida','Lebih rendah','Zarah bercas','Aurora','Cahaya','Eksoplanet','Gelombang radio','Jarak','Bintang','Angin','Hampir tiada atmosfera','Tiada angin atau hujan','Gas dan debu','Graviti','Matahari lebih dekat','Atmosfera Bumi'];
const counts={},identities={},seen=new Set();let checks=0;
for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
 state.lang=lang;p().age=a;
 const m=catalog16.find(m=>m.id==='planetKuiz');keep20(m.id,[]);store17('enrich36.'+active,false);
 const bank=book19(m).bank16,qs=bank.filter(q=>q.quiz46),want=quiz46rows.filter(r=>r[0]<=a);
 assert.equal(qs.length,want.length,a+' '+lang);assert.ok(bank.slice(0,qs.length).every(q=>q.quiz46));
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 assert.equal(new Set(qs.map(q=>prompt30(m,q))).size,qs.length);
 for(const q of qs){
  const r=want.find(v=>v[2]===q.quiz46.key);assert.ok(r);assert.equal(q.quiz46.min,r[0]);assert.equal(q.quiz46.i,r[1]);
  assert.equal(prompt30(m,q),tx9(r[3]));assert.equal(option17(q,q.right)[0],r[4]);assert.equal(r[4].split('|')[0],answers[r[1]]);
  assert.equal(new Set(q.opts).size,3);
  for(const line of [q.voice[0],...q.opts.map(o=>option17(q,o)[0]),prompts16.quiz46])assert.ok(bundle23[line.split('|')[1]],line);
  const id=identity17(m,q);if(lang==='ms')identities[q.fact20]=id;else assert.equal(id,identities[q.fact20]);
  seen.add(q.fact20);checks++;
 }
 if(lang==='ms')counts[a]=[bank.length,qs.length];
 if(qs.length){keep20(m.id,[identity17(m,qs[0])]);assert.ok(!book19(m).bank16.some(z=>identity17(m,z)===identity17(m,qs[0])));keep20(m.id,[])}
}
assert.equal(seen.size,25);
({counts,checks,index:audioQuiz46})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){let bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=bytes,line)}
console.log(JSON.stringify({counts:result.counts,checks:result.checks,englishClips:Object.keys(result.index).length}));
