const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),pictures=new Set(),prompts={ms:new Set(),en:new Set()},concepts=new Set();
 // Independent content key/answer audit. Numeric cases use independent arithmetic.
 const oracle=['Talang air hujan','Menyiram pokok bunga','Tanah kebun','Angin bertiup','Hujan renyai-renyai','Kain kalis air','Dewan berbumbung','Langit tanpa awan','Tempat teduh berpengudaraan','Kawasan lapang',String(12-4)+' mm',String(33-28)+'°C','Belum pasti','Cuaca','Cahaya bergerak lebih pantas','Bumbung hitam','Butiran tanah','Cerun dengan tumbuhan','Tanah tinggi','Bayang menjadi lebih pendek','Timur','Ais','Dari timur','Pada waktu yang sama','Panas, lembap dan banyak hujan'];
 assert.equal(weather96rows.length,25);
 for(const [i,r] of weather96rows.entries()){const [min,tag,line,answer,wrong,why]=r;assert.ok(min>=3&&min<=9);assert.ok(!concepts.has(tag));concepts.add(tag);assert.equal(answer.split('|')[0],oracle[i]);assert.notEqual(answer,wrong);for(const n of [i,i+25,i+50]){assert.ok(!pictures.has(n)&&n>=0&&n<75);pictures.add(n)}for(const [j,lang] of ['ms','en'].entries()){const text=line.split('|')[j];assert.ok(text&&!prompts[lang].has(text),text);prompts[lang].add(text);for(const v of [answer,wrong,why])assert.ok(v.split('|')[j]);}}
 state=defaults();sharedHistory36=false;const id='weather10',m=catalog16.find(x=>x.id===id);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const bank=book19(m).bank16,expected=weather96rows.filter(r=>r[0]<=a).length,old=weather96oldPool(m).filter(q=>q.weather40);
  assert.equal(bank.filter(q=>q.weather96).length,expected,lang+a);assert.equal(bank.filter(q=>q.weather40).length,old.length,lang+a);assert.equal(bank.length,expected+old.length);
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,bank.length);
  for(const q of bank.filter(q=>q.weather96)){const r=q.weather96;assert.ok(r.min<=a);assert.equal(option17(q,q.right)[0],r.answer);assert.equal(q.opts.length,2);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,2);assert.ok(q.cue.includes('data-art="'+r.i+'"'));const identity=identity17(m,q);if(ids.has(r.tag))assert.equal(ids.get(r.tag),identity);else ids.set(r.tag,identity)}
  for(const q of old)assert.ok(bank.some(v=>identity17(m,v)===identity17(m,q)));
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));counts[a]={total:bank.length,newConcepts:expected,retained:old.length}
 }
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;keep20(id,[]);const used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,used);state.lang='en';assert.equal(book19(m).bank16.length,70);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,uniqueNewConcepts:concepts.size,artSlots:pictures.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size,crossLanguageHistory:5};
})()`,ctx);console.log('Weather96 audit',JSON.stringify(r));
