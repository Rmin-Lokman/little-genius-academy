const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='plant14'),counts={},ids=new Map(),art=new Set();
 assert.equal(m.min,4);assert.equal(plant111rows.length,25);
 for(const k of ['tag','q','short','a','why'])assert.equal(new Set(plant111rows.map(r=>r[k])).size,25,'unique metadata '+k);
 for(const r of plant111rows){assert.ok([r.q,r.short,r.a,r.b,r.why,...r.display].every(v=>v.split('|').length===2&&v.split('|').every(Boolean)));assert.notEqual(r.a,r.b)}
 for(let i=0;i<25;i++)for(const k of ['scene','right','wrong'])art.add(plant111art(i,k));assert.equal(art.size,75);let checks=0;
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const all=pool20(m),bank=book19(m).bank16,expected=plant111rows.filter(r=>r.min<=a),old=plant43rows.filter(r=>r[0]<=a).length,fresh=bank.filter(q=>q.plant111);
  assert.equal(all.filter(q=>q.plant111).length,expected.length);assert.equal(fresh.length,expected.length);assert.equal(bank.filter(q=>q.plant43).length,old);assert.ok(bank.slice(0,old).every(q=>q.plant43));
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.filter(q=>q.plant43||q.plant111).map(q=>prompt30(m,q))).size,old+expected.length);
  for(const q of fresh){const d=q.plant111,row=plant111rows[d.i];assert.equal(d.tag,row.tag);assert.equal(d.min,row.min);assert.ok(d.min<=a);assert.equal(q.voice[0],row.q);assert.equal(d.why,row.why);assert.equal(d.display,row.short);
   assert.equal(prompt30(m,q),tx9(row.q));assert.equal(q.cue,plant111art(d.i,'scene'));assert.equal(q.opts.length,2);assert.equal(new Set(q.opts).size,2);assert.equal(q.right,q.opts[0]);assert.deepEqual(q.opts.map(v=>option17(q,v)[0]),[row.a,row.b]);assert.ok(q.opts[0].includes(plant111art(d.i,'right')));assert.ok(q.opts[1].includes(plant111art(d.i,'wrong')));
   const key=identity17(m,q);assert.equal(key,factCode20(q.fact20));if(ids.has(d.tag))assert.equal(ids.get(d.tag),key);else ids.set(d.tag,key);checks++
  }
  const used=fresh.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.filter(q=>q.plant111).length,expected.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));counts[a]={oldReviewed:old,newReviewed:expected.length,totalRaw:bank.length}
 }
 state.lang='ms';p().age=7;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;const used=book19(m).bank16.filter(q=>q.plant111).map(q=>identity17(m,q));assert.equal(used.length,25);keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.filter(q=>q.plant111).length,0);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,distinctNewConcepts:25,retainedReviewed:50,artCells:75,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Plant111 audit',JSON.stringify(r));