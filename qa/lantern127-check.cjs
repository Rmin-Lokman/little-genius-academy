const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);if(!files.includes('lantern127.js'))files.push('lantern127-data.js','lantern127.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[["identify-lantern","Tanglung"],["carry-handle","Pegang pemegang"],["flat-base","Meja rata"],["one-for-each","Dua tanglung"],["give-friend","Beri kepada kawan"],["big-small","Tanglung besar"],["high-shelf","Minta bantuan ibu"],["clean-dust","Kain lembut kering"],["help-fallen","Tolong kawan"],["turn-taking","Tunggu giliran"],["door-clear","Tepi dinding"],["paper-reuse","Bekas kertas kitar semula"],["craft-safe","Pelekat kertas"],["switch-off","Suis dimatikan"],["theme-garden","Hiasan daun"],["fragile-packing","Pelapik lembut"],["label-identification","Tag pengenalan"],["fan-clearance","Cangkuk jauh daripada kipas"],["quiet-space","Sudut tenang"],["even-spacing","Jarak sama"],["translucent-paper","Kertas lut cahaya"],["measure-around","Pita ukur lentur"],["symmetry","Corak simetri"],["shadow-scale","Lebih dekat lampu"],["cultural-respect","Tanya dengan sopan"]];
 assert.deepEqual(lantern127rows.map(r=>[r.tag,r.answer.split('|')[0]]),expected);
 assert.equal(lantern127rows.length,25);
 const prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},art=new Set(),identities=new Map(),results={};
 for(const [i,r] of lantern127rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=2&&r.min<=10);assert.notEqual(r.answer,r.wrong);
  for(const kind of ['scene','right','wrong']){const a=kind+':'+i;assert.ok(!art.has(a));art.add(a);assert.ok(lantern127art(r,kind).includes('data-art="'+i+'"'))}
  for(const [j,lang] of ['ms','en'].entries()){
   const p=r.prompt.split('|')[j],d=r.display.split('|')[j];assert.ok(p&&d&&!prompts[lang].has(p)&&!display[lang].has(d));prompts[lang].add(p);display[lang].add(d);for(const f of ['answer','wrong','why'])assert.ok(r[f].split('|')[j])
  }
 }
 assert.equal(art.size,75);
 state=defaults();sharedHistory36=false;
 const id='tanglung',m=catalog16.find(x=>x.id===id),previousCounts={2:14,3:16,4:18,5:18,6:18,7:18,8:18,9:18,10:18},newCounts={2:6,3:11,4:15,5:19,6:21,7:23,8:25,9:25,10:25},priorIdentity={"2":["mv5qgd.12","1kexbd1.17","isgiiw.14","16ltqgu.k","1gkow9h.t","16ejz4d.l","kkbxbb.o","z9tc42.m","kz4yt3.o","16bve6h.l","uf4f7u.n","1atb5jw.m","ujqfzt.n","hc9iqd.o"],"3":["isgiiw.14","1kexbd1.17","mv5qgd.12","3h3lmf.1b","1wjek1f.13","16ejz4d.l","hc9iqd.o","z9tc42.m","1atb5jw.m","16ltqgu.k","kz4yt3.o","16bve6h.l","kkbxbb.o","ujqfzt.n","1gkow9h.t","uf4f7u.n"],"4":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","kz4yt3.o","16bve6h.l","1gkow9h.t","z9tc42.m","uf4f7u.n","16ltqgu.k","hc9iqd.o","16m5ynv.k","ujqfzt.n","ym64xy.m"],"5":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"],"6":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"],"7":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"],"8":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"],"9":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"],"10":["mv5qgd.12","isgiiw.14","1kexbd1.17","3h3lmf.1b","1wjek1f.13","zctto7.14","1axu13k.17","16ejz4d.l","16bve6h.l","z0z6fq.m","z9tc42.m","16ltqgu.k","1o8fno6.r","16bvll7.l","16m5ynv.k","ym64xy.m","ve3qd0.m","16ghmd6.l"]};let checked=0,previousStable=0;
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const priorIds=new Set(priorIdentity[a]);const prior=lantern127oldPool(m).filter(q=>priorIds.has(identity17(m,q))),priorPrompts=new Set(prior.map(q=>prompt30(m,q)));
  const bank=book19(m).bank16,added=bank.filter(q=>q.lantern127);assert.equal(prior.length,previousCounts[a],lang+a);assert.equal(added.length,newCounts[a],lang+a);assert.equal(bank.length,prior.length+added.length);
  const preserved=bank.filter(q=>!q.lantern127);assert.equal(preserved.length,prior.length);assert.ok(preserved.every(q=>priorIds.has(identity17(m,q))));previousStable+=preserved.length;
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of added){
   const r=q.lantern127;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);
   assert.equal(option17(q,q.right)[0],r.answer);assert.equal(option17(q,q.opts[1])[0],r.wrong);assert.notEqual(tx9(r.answer),tx9(r.wrong));
   assert.ok(!priorPrompts.has(prompt30(m,q)));assert.equal(prompt30(m,q),tx9(r.prompt));assert.equal(q.voice[0],r.prompt);
   assert.equal(q.cue,lantern127art(r,'scene'));const key=identity17(m,q);if(identities.has(r.tag))assert.equal(identities.get(r.tag),key);else identities.set(r.tag,key);
   checked++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,bank.length-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  results[a]={old:prior.length,new:added.length,total:bank.length};
 }
 const other=catalog16.find(x=>x.id==='sock14');for(const lang of ['ms','en']){state.lang=lang;p().age=10;assert.equal(pool20(other).length,lantern127oldPool(other).length);assert.ok(pool20(other).every(q=>!q.lantern127))}
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const selected=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,selected);state.lang='en';assert.ok(book19(m).bank16.every(q=>!selected.includes(identity17(m,q))));
 return {results,checked,previousStable,originalConcepts:25,uniqueArtCells:art.size,sharedLanguageStableIds:identities.size};
})()
`,ctx);console.log('Lantern127 static audit',JSON.stringify(r));