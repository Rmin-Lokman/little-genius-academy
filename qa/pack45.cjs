const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
let marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return {innerHTML:"",style:{}}},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
assert.equal(pack45rows.length,22);assert.equal(pack45labels.length,25);
const expected=['Baju hujan','Botol air','Tuala kecil','Tisu','Bekas makanan','Pakaian renang','Baju bersih','Topi matahari','Tikar berkelah','Stoking antiegelincir','Krayon','Berus gigi','Ubat gigi','Selimut','Beg kalis air','Bekas bertutup','Selipar getah','Cawan','Gam batang','Pembaris','Bekas pensel','Tag nama'];
assert.equal(new Set(pack45rows.map(r=>r[2])).size,22);
assert.equal(new Set(pack45rows.map(r=>r[1])).size,22);
const out={},identities={},all=new Set();let n=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;const m=catalog16.find(x=>x.id==='pack10');
 keep20(m.id,[]);store17('enrich36.'+active,false);
 const bank=book19(m).bank16,wanted=pack45rows.filter(r=>r[0]<=a),qs=bank.filter(q=>q.pack45);
 assert.equal(qs.length,wanted.length);assert.ok(bank.filter(q=>!q.pack59&&!q.pack84).slice(0,qs.length).every(q=>q.pack45)); // Newer reviewed packs have priority, verify legacy ordering among remaining records.
 const newest=bank.filter(q=>q.pack84);assert.ok(bank.slice(0,newest.length).every(q=>q.pack84));
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 assert.equal(new Set(qs.map(q=>prompt30(m,q))).size,qs.length);
 for(const q of qs){
  const r=wanted.find(r=>r[2]===q.pack45.k);
  assert.ok(r);assert.equal(q.pack45.i,r[1]);assert.equal(q.pack45.min,r[0]);
  assert.equal(prompt30(m,q),tx9(r[3]));
  assert.equal(option17(q,q.right)[0],pack45labels[r[1]]);
  assert.equal(option17(q,q.right)[0].split('|')[0],expected[pack45rows.indexOf(r)]);
  assert.equal(new Set(q.opts).size,3);assert.ok(q.cue.includes('pack45-scene.webp'));assert.ok(q.opts.every(t=>t.includes('pack45-item.webp')));
  for(const v of [q.voice[0],...q.opts.map(x=>option17(q,x)[0]),prompts16.pack45])assert.ok(bundle23[v.split('|')[1]],v);
  let id=identity17(m,q);if(lang==='ms')identities[q.fact20]=id;else assert.equal(id,identities[q.fact20]);
  all.add(q.fact20);n++
 }
 if(lang==='ms')out[a]=[bank.length,qs.length];
 const q=qs[0];keep20(m.id,[identity17(m,q)]);assert.ok(!book19(m).bank16.some(z=>identity17(m,z)===identity17(m,q)));keep20(m.id,[])
}
assert.equal(all.size,22);
({out,n,index:audioPack45})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){let bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=bytes,line)}
console.log(JSON.stringify({counts:result.out,checks:result.n,englishClips:Object.keys(result.index).length}));
