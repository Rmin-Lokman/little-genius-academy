const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),pictures=new Set(),prompts={ms:new Set(),en:new Set()},roles=new Set();
 for(const [i,r] of work121rows.entries()){const [min,tag,line,display,answer,wrong,why]=r;assert.ok(min>=3&&min<=8);assert.ok(!roles.has(answer));roles.add(answer);assert.notEqual(answer,wrong);for(const n of [i,i+25,i+50]){assert.ok(!pictures.has(n)&&n>=0&&n<75);pictures.add(n)}for(const [j,lang] of ['ms','en'].entries()){const text=line.split('|')[j];assert.ok(text&&!prompts[lang].has(text),text);prompts[lang].add(text);for(const v of [display,answer,wrong,why])assert.ok(v.split('|')[j]);}}
 state=defaults();sharedHistory36=false;const id='shift14',m=catalog16.find(x=>x.id===id);
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const bank=book19(m).bank16,expected=work121rows.filter(r=>r[0]<=a).length;
  assert.equal(bank.length,expected,lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of bank){const r=q.work121;assert.ok(r.min<=a);assert.equal(option17(q,q.right)[0],r.answer);assert.equal(q.opts.length,2);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,2);assert.ok(q.cue.includes('data-art="'+r.i+'"'));const identity=identity17(m,q);if(ids.has(r.tag))assert.equal(ids.get(r.tag),identity);else ids.set(r.tag,identity)}
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));counts[a]=bank.length
 }
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';
 const expectedNames=['Bilik darjah','Kedai roti','Kabin pemandu bas','Pusat pengisihan pos','Dapur kantin','Taman bunga','Klinik gigi','Perpustakaan','Kedai jahit','Sawah padi','Bot nelayan','Bengkel kereta','Klinik haiwan','Studio foto','Balai bomba','Bengkel kayu','Kedai bunga','Wad hospital','Kabin pemandu tren','Kedai gunting rambut','Menara pengawasan kolam','Bengkel tembikar','Makmal sains','Stesen cuaca','Menara kawalan trafik udara'];assert.deepEqual(work121rows.map(r=>r[4].split('|')[0]),expectedNames);const bank=pool20(m);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,25);for(const q of bank){assert.equal(q.fact20,q.work121.stable);assert.equal(q.right,q.opts[0]);assert.equal(q.voice[0],work121rows[q.work121.i][2])};sharedHistory36=true;const used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,used);state.lang='en';assert.equal(book19(m).bank16.length,20);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,uniqueWorkplaceLabels:roles.size,originalArt:pictures.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size,goal500:false,crossLanguageHistory:5};
})()`,ctx);console.log('Work121 audit',JSON.stringify(r));
