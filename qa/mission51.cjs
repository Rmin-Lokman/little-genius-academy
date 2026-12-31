const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const local=new Map();const ctx=vm.createContext({console,assert,localStorage:{getItem(k){return local.get(k)||null},setItem(k,v){local.set(k,v)}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle=['Pada dinding kabin','Dengan kantung minuman dan penyedut','Roti tortilla lembut','Lap dengan kain lembap','Syampu tanpa bilas','Ikat alat pada tempatnya','Palang pemegang','Tutup dan kunci selak','Membantu menjaga otot dan tulang','Ikut jadual dan jam','Salurkan air kepada akar','Labelkan setiap bekas','Penapis udara','Rawat dan guna semula','Lampu pertumbuhan tumbuhan','Tali penahan tempat duduk','Kesan koyak atau kerosakan','Tali keselamatan khas','Membolehkan perubahan tekanan terkawal','Mengurangkan pemindahan haba','Tangguhkan pelancaran','Ke arah Bumi','Laluan yang lebih rata dan lapang','Bekas sisa yang ditutup','Kamera'];
assert.equal(mission51rows.length,25);
assert.equal(new Set(mission51rows.map(r=>r[2])).size,25);
assert.equal(new Set(mission51rows.map(r=>r[3])).size,25);
assert.equal(new Set(mission51rows.map(r=>r[4])).size,25);
assert.equal(new Set(mission51rows.map(r=>r[1])).size,25);
const m=catalog16.find(x=>x.id==='land14'),facts=new Map(),counts={};let checks=0;
for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(m.id,[]);
 const bank=book19(m).bank16,qs=bank.filter(q=>q.mission51);
 assert.equal(qs.length,mission51rows.filter(r=>r[0]<=a).length);
 assert.ok(bank.slice(0,qs.length).every(q=>q.mission51));
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const i=q.mission51.i,r=mission51rows[i],labels=q.opts.map(o=>option17(q,o)[0]);
  assert.equal(q.mission51.tag,r[2]);assert.equal(option17(q,q.right)[0].split('|')[0],oracle[i]);
  assert.equal(q.right,q.opts[0]);assert.equal(q.mission51.why,r[7]);assert.equal(prompt30(m,q),tx9(r[3]));
  assert.equal(new Set(labels).size,3);assert.ok(q.cue.includes('mission51art'));
  for(const l of [q.voice[0],...labels,q.mission51.why,prompts16.mission51])assert.ok(bundle23[l.split('|')[1]],l);
  const id=identity17(m,q);if(lang==='ms')facts.set(q.mission51.tag,id);else assert.equal(id,facts.get(q.mission51.tag));checks++
 }
 if(lang==='ms')counts[a]=[bank.length,qs.length];
 if(qs.length){const q=qs[0],id=identity17(m,q);saveCard17({id:m.id,meta16:m},q);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===id));keep20(m.id,[])}
}
({checks,counts,index:audioMission51})
`,ctx);
for(const [l,[part,offset,length]] of Object.entries(out.index))assert.ok(offset>=0&&length>100&&offset+length<=fs.statSync('bekal23/'+part+'.bin').size,l);
assert.equal(out.checks,250);
console.log(JSON.stringify({checks:out.checks,counts:out.counts,englishClips:Object.keys(out.index).length}));
