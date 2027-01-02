const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);if(!files.includes('body131.js'))files.push('body131-data.js','body131.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[["clap-palms","Kedua-dua tapak tangan"],["crawl-support","Tangan dan lutut"],["plant-support","Menyokong badan"],["blink-lid","Kelopak mata"],["pursed-lips","Bibir dimuncungkan"],["cough-elbow","Bahagian dalam siku"],["arms-balance","Direntangkan ke sisi"],["two-shoulder-straps","Pakai kedua-dua tali"],["cross-midline","Tangan ke lutut di sisi bertentangan"],["opposite-swing","Sisi bertentangan"],["pedal-alternate","Berselang-seli"],["lower-jaw","Rahang bawah"],["tongue-chew","Lidah"],["prepare-swallow","Ke belakang mulut"],["sound-m","Bibir atas dan bawah"],["tear-blink","Lapisan air mata"],["skin-bend","Kulit"],["depth-two-eyes","Jarak objek"],["nerve-message","Saraf"],["voice-air","Peti suara"],["oxygen-circulation","Jantung"],["rib-diaphragm","Menjadi lebih besar"],["inner-ear-balance","Telinga dalam"],["ligament-pair","Ligamen"],["opposing-muscles","Otot pembengkok memendek, otot pelurus memanjang"]];
 assert.deepEqual(body131rows.map(r=>[r.tag,r.answer.split('|')[0]]),expected);
 assert.equal(body131rows.length,25);
 const prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},art=new Set(),identities=new Map(),results={};
 for(const [i,r] of body131rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=4&&r.min<=10);assert.notEqual(r.answer,r.wrong);
  for(const kind of ['scene','right','wrong']){const a=kind+':'+i;assert.ok(!art.has(a));art.add(a);assert.ok(body131art(r,kind).includes('data-art="'+i+'"'))}
  for(const [j,lang] of ['ms','en'].entries()){
   const p=r.prompt.split('|')[j],d=r.display.split('|')[j];assert.ok(p&&d&&!prompts[lang].has(p)&&!display[lang].has(d));prompts[lang].add(p);display[lang].add(d);for(const f of ['answer','wrong','why'])assert.ok(r[f].split('|')[j])
  }
 }
 assert.equal(art.size,75);
 state=defaults();sharedHistory36=false;
 const id='bodyPair12',m=catalog16.find(x=>x.id===id),previousCounts={"4":9,"5":16,"6":19,"7":19,"8":19,"9":19,"10":19},newCounts={"4":7,"5":12,"6":16,"7":19,"8":21,"9":24,"10":25};let checked=0,previousStable=0;
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const savePool=pool20;pool20=body131oldPool;let prior;try{prior=body131oldBook(m).bank16.slice()}finally{pool20=savePool}const priorIds=new Set(prior.map(q=>identity17(m,q))),priorPrompts=new Set(prior.map(q=>prompt30(m,q)));
  const bank=book19(m).bank16,added=bank.filter(q=>q.body131);assert.equal(prior.length,previousCounts[a],lang+a);assert.equal(added.length,newCounts[a],lang+a);assert.equal(bank.length,prior.length+added.length);
  const preserved=bank.filter(q=>!q.body131);assert.equal(preserved.length,prior.length);assert.ok(preserved.every(q=>priorIds.has(identity17(m,q))));previousStable+=preserved.length;
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of added){
   const r=q.body131;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);
   assert.equal(option17(q,q.right)[0],r.answer);assert.equal(option17(q,q.opts[1])[0],r.wrong);assert.notEqual(tx9(r.answer),tx9(r.wrong));
   assert.ok(!priorPrompts.has(prompt30(m,q)));assert.equal(prompt30(m,q),tx9(r.prompt));assert.equal(q.voice[0],r.prompt);
   assert.equal(q.cue,body131art(r,'scene'));const key=identity17(m,q);if(identities.has(r.tag))assert.equal(identities.get(r.tag),key);else identities.set(r.tag,key);
   checked++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,bank.length-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  results[a]={old:prior.length,new:added.length,total:bank.length};
 }
 const other=catalog16.find(x=>x.id==='badanLabel');for(const lang of ['ms','en']){state.lang=lang;p().age=10;assert.equal(pool20(other).length,body131oldPool(other).length);assert.ok(pool20(other).every(q=>!q.body131))}
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const selected=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,selected);state.lang='en';assert.ok(book19(m).bank16.every(q=>!selected.includes(identity17(m,q))));
 return {results,checked,previousStable,originalConcepts:25,uniqueArtCells:art.size,sharedLanguageStableIds:identities.size};
})()
`,ctx);console.log('Body131 static audit',JSON.stringify(r));