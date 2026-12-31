const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const memory=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const out={},idsByLang={};let total=0;
assert.equal(plant43rows.length,50);
for(const i of [1,2,3])assert.equal(new Set(plant43rows.map(r=>r[i])).size,50);
const expectedAnswers=[
'Akar','Batang','Buah tomato','Akar kecil','Tanah di pangkal pokok','Supaya air berlebihan dapat keluar','Supaya setiap pokok ada ruang untuk tumbuh','Anak pokok berdaun','Kulit pisang','Supaya nyamuk tidak mudah membiak','Tanah kelihatan kering dan merekah','Orang dewasa','Sarung tangan berkebun','Label tanaman','Buah merah','Para buluh','Udara untuk akar','Akar serabut','Akar tunjang','Urat daun selari','Urat daun jejala','Tidak berkayu','Batang berkayu','Daun pelindung bunga','Air',
'Daun hijau','Klorofil','Stoma','Akar','Batang mengangkut air','Mengurangkan kehilangan air','Spora','Dalam kapsul','Rizom','Tuber batang','Akar simpanan','Bebawang','Anak pokok','Keratan batang','Sebagai tempat bertumpang untuk mendapat cahaya','Angin','Air','Melekat pada haiwan','Mekanisme letupan','Debunga','Menyebarkan biji ke tempat baharu','Akar rumput membantu memegang tanah','Air dan mineral','Cahaya','Kehadiran air'
];
for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
 state.lang=lang;p().age=a;const m=catalog16.find(m=>m.id==='plant14');
 keep20(m.id,[]);store17('enrich36.'+active,false);
 const arr=book19(m).bank16,qnew=arr.filter(q=>q.plant43),expected=plant43rows.filter(r=>r[0]<=a);
 assert.equal(qnew.length,expected.length,a+' '+lang);
 assert.ok(arr.slice(0,qnew.length).every(q=>q.plant43),'authored tasks prioritised');
 assert.ok(arr.every(q=>!plant43offtopic.has(q.fact20)),'unrelated sky card');
 assert.equal(new Set(arr.map(q=>identity17(m,q))).size,arr.length);
 for(const q of qnew){
  const row=expected.find(r=>r[1]===q.plant43.tag);assert.ok(row);assert.equal(q.plant43.art,row[2]);assert.equal(q.plant43.min,row[0]);
  assert.equal(prompt30(m,q),tx9(row[3]));assert.equal(q.voice[0],row[3]);
  assert.equal(option17(q,q.right)[0],row[4]);assert.equal(option17(q,q.right)[0].split('|')[0],expectedAnswers[row[2]]);
  assert.equal(new Set(q.opts).size,3);assert.ok(q.cue.includes('plant43art'));
  for(const line of [q.voice[0],...q.opts.map(s=>option17(q,s)[0])])assert.ok(bundle23[line.split('|')[1]],line);
  const key=q.plant43.tag;if(lang==='ms')idsByLang[key]=identity17(m,q);else assert.equal(idsByLang[key],identity17(m,q));
  total++
 }
 if(lang==='ms')out[a]=[arr.length,qnew.length];
 const first=qnew[0];keep20(m.id,[identity17(m,first)]);
 assert.ok(!book19(m).bank16.some(q=>identity17(m,q)===identity17(m,first)),'no repeat after answer');
 store17('enrich36.'+active,true);assert.ok(book19(m).bank16.some(q=>plant43offtopic.has(q.fact20)),'enrichment retains legacy');
 keep20(m.id,[]);store17('enrich36.'+active,false)
}
({out,total,index:audioPlant43});
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&offset+size<=bytes&&size>100,line)}
console.log(JSON.stringify({counts:result.out,checks:result.total,englishClips:Object.keys(result.index).length}));
