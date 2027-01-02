const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);if(!files.includes('match128.js'))files.push('match128-data.js','match128.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[["trim-missing","Jalur biru"],["same-two-colours","Gelang jingga dan ungu"],["opposite-colour","Petak putih"],["two-colour-order","Merah di kiri, hijau di kanan"],["outline-colour","Bingkai ungu"],["button-code","Butang kuning"],["match-reversed-pair","Biru kemudian merah"],["hue-not-tint","Kain hijau tua"],["paint-sample","Jingga lembut"],["fill-centre-mosaic","Kepingan kuning bulat"],["colour-key-map","Jalur ungu"],["matching-warm","Kuning"],["neutral-palette","Kelabu"],["overlap-colours","Biru"],["only-one-palette","Ungu"],["two-feature-label","Tag kuning, bintang hitam"],["mirror-border","Biru di kiri, merah di kanan"],["three-colour-union","Merah, kuning dan biru"],["equal-colour-count","Dua merah dan satu biru"],["contrast-sign-letter","Tulisan hitam"],["colour-grid-location","Hijau"],["palette-adjacency","Kuning"],["equal-colour-area","Separuh hijau, separuh jingga"],["saturation","Ungu kelabu lembut"],["complementary-wheel","Hijau"]];
 assert.deepEqual(match128rows.map(r=>[r.tag,r.answer.split('|')[0]]),expected);
 assert.equal(match128rows.length,25);
 const prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},art=new Set(),identities=new Map(),results={};
 for(const [i,r] of match128rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=4&&r.min<=10);assert.notEqual(r.answer,r.wrong);
  for(const kind of ['scene','right','wrong']){const a=kind+':'+i;assert.ok(!art.has(a));art.add(a);assert.ok(match128art(r,kind).includes('data-art="'+i+'"'))}
  for(const [j,lang] of ['ms','en'].entries()){
   const p=r.prompt.split('|')[j],d=r.display.split('|')[j];assert.ok(p&&d&&!prompts[lang].has(p)&&!display[lang].has(d));prompts[lang].add(p);display[lang].add(d);for(const f of ['answer','wrong','why'])assert.ok(r[f].split('|')[j])
  }
 }
 assert.equal(art.size,75);
 state=defaults();sharedHistory36=false;
 const id='warnaPadan',m=catalog16.find(x=>x.id===id),previousCounts={"4":18,"5":18,"6":18,"7":18,"8":18,"9":18,"10":18},newCounts={"4":6,"5":11,"6":16,"7":20,"8":23,"9":23,"10":25},priorIdentity={"4":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","kz4yt3.o","16m5ynv.k","hc9iqd.o","16bve6h.l","1gkow9h.t","16ltqgu.k","ym64xy.m","ujqfzt.n","z9tc42.m","uf4f7u.n"],"5":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"],"6":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"],"7":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"],"8":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"],"9":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"],"10":["klh8by.17","15uxc8n.19","g45lh9.1i","1yqsgj3.1b","10okr33.1d","c9n1id.1j","1t814lz.1b","16ejz4d.l","16m5ynv.k","z0z6fq.m","ve3qd0.m","16bve6h.l","16ltqgu.k","ym64xy.m","1o8fno6.r","16ghmd6.l","z9tc42.m","16bvll7.l"]};let checked=0,previousStable=0;
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const priorIds=new Set(priorIdentity[a]);const prior=match128oldPool(m).filter(q=>priorIds.has(identity17(m,q))),priorPrompts=new Set(prior.map(q=>prompt30(m,q)));
  const bank=book19(m).bank16,added=bank.filter(q=>q.match128);assert.equal(prior.length,previousCounts[a],lang+a);assert.equal(added.length,newCounts[a],lang+a);assert.equal(bank.length,prior.length+added.length);
  const preserved=bank.filter(q=>!q.match128);assert.equal(preserved.length,prior.length);assert.ok(preserved.every(q=>priorIds.has(identity17(m,q))));previousStable+=preserved.length;
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of added){
   const r=q.match128;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);
   assert.equal(option17(q,q.right)[0],r.answer);assert.equal(option17(q,q.opts[1])[0],r.wrong);assert.notEqual(tx9(r.answer),tx9(r.wrong));
   assert.ok(!priorPrompts.has(prompt30(m,q)));assert.equal(prompt30(m,q),tx9(r.prompt));assert.equal(q.voice[0],r.prompt);
   assert.equal(q.cue,match128art(r,'scene'));const key=identity17(m,q);if(identities.has(r.tag))assert.equal(identities.get(r.tag),key);else identities.set(r.tag,key);
   checked++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,bank.length-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  results[a]={old:prior.length,new:added.length,total:bank.length};
 }
 const other=catalog16.find(x=>x.id==='warnaCari');for(const lang of ['ms','en']){state.lang=lang;p().age=10;assert.equal(pool20(other).length,match128oldPool(other).length);assert.ok(pool20(other).every(q=>!q.match128))}
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const selected=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,selected);state.lang='en';assert.ok(book19(m).bank16.every(q=>!selected.includes(identity17(m,q))));
 return {results,checked,previousStable,originalConcepts:25,uniqueArtCells:art.size,sharedLanguageStableIds:identities.size};
})()
`,ctx);console.log('Match128 static audit',JSON.stringify(r));