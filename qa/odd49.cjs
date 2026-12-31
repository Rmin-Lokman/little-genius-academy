const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const local=new Map();const ctx=vm.createContext({console,assert,localStorage:{getItem(k){return local.get(k)||null},setItem(k,v){local.set(k,v)}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle=[
 ['food-fruit','Lobak merah','Manggis','Pisang'],['wings','Arnab','Rama-rama','Burung merpati'],['toys','Periuk','Kereta mainan','Beruang mainan'],['wheels','Sampan','Basikal','Beca'],['drawing','Garpu','Pensel warna','Berus lukisan'],['edible','Sabun','Nasi lemak','Pau'],['clothing','Mangkuk','Baju Melayu','Stoking'],['music','Berus gigi','Rebana','Tamborin'],['light','Buku cerita','Lampu suluh','Lampu meja'],['plant','Siput','Pokok pandan','Pokok paku pakis'],['sea','Lembu','Ikan badut','Ikan lumba-lumba'],['drinking-container','Raket tenis','Botol air','Gelas'],['paper-material','Kuali','Surat khabar','Buku latihan'],['calendar','Kalendar','Jam dinding','Jam tangan'],['rolling','Blok kayu berbentuk kubus','Buah oren','Bola sepak'],['float-sink','Kunci logam','Gabus','Botol plastik kosong bertutup'],['length','Jag penyukat','Pembaris','Pita ukur'],['corner','Cakera padat','Jubin segi empat sama','Sampul surat'],['beak','Kucing','Burung kenyalang','Anak ayam'],['germination','Butang plastik','Biji kacang hijau','Biji rambutan'],['cleaning-floor','Sikat rambut','Penyapu','Pengemop lantai'],['six-legs','Semut','Kuda','Gajah'],['electricity','Sudu kayu','Telefon pintar','Kalkulator elektronik'],['head-protection','Sarung tangan','Topi keledar','Topi matahari'],['tableware','Pengasah pensel','Sudu sup','Penyepit makanan']
];
assert.equal(odd49rows.length,25);assert.equal(new Set(odd49rows.map(r=>r[2])).size,25);
assert.equal(new Set(odd49rows.flatMap(r=>r.slice(4,7))).size,75);
assert.equal(new Set(odd49rows.map(r=>r[3])).size,25);
const counts={},facts=new Map();let checks=0;
for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,false);
 const m=catalog16.find(x=>x.id==='odd');keep20(m.id,[]);
 const bank=book19(m).bank16,qs=bank.filter(q=>q.odd49);
 assert.equal(qs.length,odd49rows.filter(r=>r[0]<=a).length);
 assert.ok(bank.slice(0,qs.length).every(q=>q.odd49));
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const i=q.odd49.i,r=odd49rows[i],expected=oracle[i],labels=q.opts.map(o=>option17(q,o)[0]);
  assert.equal(q.odd49.tag,expected[0]);assert.equal(q.odd49.min,r[0]);
  assert.deepEqual(labels.map(l=>l.split('|')[0]),expected.slice(1));
  assert.equal(q.right,q.opts[0]);assert.equal(q.odd49.why,r[7]);
  assert.equal(prompt30(m,q),tx9(r[3]));assert.equal(q.opts.length,3);
  for(let j=0;j<3;j++)assert.ok(q.opts[j].includes('odd49-'+'abc'[j]+'.webp'));
  for(const l of [q.voice[0],...labels,q.odd49.why,prompts16.odd49])assert.ok(bundle23[l.split('|')[1]],l);
  const id=identity17(m,q);if(lang==='ms')facts.set(q.odd49.tag,id);else assert.equal(id,facts.get(q.odd49.tag));
  checks++
 }
 if(lang==='ms')counts[a]=[bank.length,qs.length];
 // Exercise an actual history save, then reconstruct the next session.
 if(qs.length){const q=qs[0],id=identity17(m,q);saveCard17({id:m.id,meta16:m},q);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===id));keep20(m.id,[])}
}
assert.equal(facts.size,25);
state.lang='ms';p().age=6;sharedHistory36=true;
const m=catalog16.find(x=>x.id==='odd');keep20(m.id,[]);const q=book19(m).bank16.find(x=>x.odd49);const key=identity17(m,q);saveCard17({id:m.id,meta16:m},q);
state.lang='en';keep20(m.id,[]);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===key));
({counts,checks,index:audioOdd49})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(out.index)){const n=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=n,line)}
console.log(JSON.stringify({counts:out.counts,checks:out.checks,englishClips:Object.keys(out.index).length}));
