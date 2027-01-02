const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
for(const f of ['kitchen122-data.js','kitchen122.js'])if(!files.includes(f))files.push(f);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[
 ['cup-water','Cawan'],['soup-bowl','Mangkuk sup'],['bread-to-go','Beg kertas'],['kuih-recognition','Kuih lapis'],['cucumber-side','Hirisan timun'],['no-ice','Air tanpa ais'],['napkin-request','Tisu makan'],['fork-request','Garpu'],['hand-wash','Sabun','Air bersih'],['clean-utensil','Sudu bersih'],['sauce-side','Bekas sos berasingan'],['covered-soup','Bekas sup bertutup'],['washed-fruit','Epal bersih'],['food-cover','Tudung saji'],['separate-cooked','Ayam masak di pinggan berasingan'],['meat-free','Sayur tanpa daging'],['replacement','Jus oren'],['two-guests','Dua cawan','Dua sudu'],['table-ticket','Meja 3'],['missing-sandwich','Sandwic'],['fragile-kuih','Kotak keras'],['clear-table','Tempat cucian pinggan','Tong sampah'],['measure-water','Cawan penyukat'],['queue-order','Pesanan 2'],['no-extra-sauce','Nasi','Sup']
 ];
 const counts={3:8,4:14,5:20,6:23,7:24,8:25,9:25,10:25},ids=new Map(),arts=new Set(),prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},why={ms:new Set(),en:new Set()};
 assert.deepEqual(kitchen122rows.map(r=>[r.tag,...r.steps.map(x=>x.split('|')[0])]),expected);
 assert.equal(kitchen122rows.length,25);
 for(const [i,r] of kitchen122rows.entries()){
   assert.equal(r.i,i);assert.ok(r.min>=3&&r.min<=8);
   for(const k of ['scene','right','wrong',...(r.steps.length===2?['extra']:[])]){const id=k+':'+i;assert.ok(!arts.has(id));arts.add(id);assert.ok(kitchen122art(i,k).includes('data-kind="'+k+'"'))}
   assert.equal(new Set([...r.steps,r.wrong]).size,r.steps.length+1);
   for(const [j,lang] of ['ms','en'].entries()){for(const [key,collection] of [['prompt',prompts],['display',display],['why',why]]){const v=r[key].split('|')[j];assert.ok(v&&!collection[lang].has(v),v);collection[lang].add(v)}for(const v of [...r.steps,r.wrong])assert.ok(v.split('|')[j]);}
 }
 assert.equal(arts.size,79);assert.equal(kitchen122rows.filter(r=>r.steps.length===2).length,4);assert.equal(Object.keys(kitchen122extra).length,4);
 state=defaults();sharedHistory36=false;const id='recipe14',m=catalog16.find(x=>x.id===id);assert.equal(m.min,3);let banks=0,records=0;
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
   p().age=a;state.lang=lang;keep20(id,[]);
   const bank=book19(m).bank16;assert.equal(bank.length,counts[a]);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,bank.length);
   for(const q of bank){const r=q.kitchen122;assert.ok(r.min<=a);assert.equal(q.fact20,'kitchen122:'+r.tag);assert.equal(q.cue,kitchen122art(r.i,'scene'));assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);assert.deepEqual(option17(q,q.right),r.steps);assert.deepEqual(option17(q,q.opts[1]),[r.wrong]);assert.equal(q.voice[0],r.prompt);assert.ok(q.right.includes('data-order="complete"'));
    const key=identity17(m,q);if(ids.has(r.tag))assert.equal(ids.get(r.tag),key);else ids.set(r.tag,key)
   }
   const use=bank.slice(0,5).map(q=>identity17(m,q));keep20(id,use);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-use.length);assert.ok(remaining.every(q=>!use.includes(identity17(m,q))));
   banks++;records+=bank.length;
 }
 assert.equal(records,328);p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const use=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,use);state.lang='en';assert.equal(book19(m).bank16.length,20);assert.ok(book19(m).bank16.every(q=>!use.includes(identity17(m,q))));
 return {counts,banks,records,uniqueConcepts:ids.size,illustratedCells:arts.size,multiStep:4,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},goal500:false,crossLanguageHistory:5};
})()`,ctx);console.log('Kitchen122 audit',JSON.stringify(r));
