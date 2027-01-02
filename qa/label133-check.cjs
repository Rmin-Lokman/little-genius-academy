const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);if(!files.includes('label133.js'))files.push('label133-data.js','label133.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[["forehead","Dahi"],["eyebrow","Kening"],["cheek","Pipi"],["chin","Dagu"],["nostril","Lubang hidung"],["earlobe","Cuping telinga"],["fingernail","Kuku jari"],["knuckle","Buku jari"],["heel","Tumit"],["ankle","Buku lali"],["calf","Betis"],["thigh","Paha"],["waist","Pinggang"],["navel","Pusat"],["shin","Tulang kering"],["foot-arch","Lengkung tapak kaki"],["hairline","Garis rambut"],["kneecap","Tempurung lutut"],["collarbone","Tulang selangka"],["shoulder-blade","Tulang belikat"],["femur","Tulang paha"],["incisors","Gigi kacip"],["canines","Gigi taring"],["molars","Gigi geraham"],["trachea","Trakea"]];
 assert.deepEqual(label133rows.map(r=>[r.tag,r.answer.split('|')[0]]),expected);
 assert.equal(label133rows.length,25);
 const prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},art=new Set(),identities=new Map(),results={};
 for(const [i,r] of label133rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=5&&r.min<=10);assert.notEqual(r.answer,r.wrong);
  const a=r.sheet+':'+r.crop.join(',');assert.ok(!art.has(a));art.add(a);assert.ok(label133art(r).includes('data-art="'+i+'"'));for(const p of [r.rightPos,r.wrongPos])assert.ok(p.every(x=>x>=11&&x<=89));assert.ok(Math.hypot(r.rightPos[0]-r.wrongPos[0],r.rightPos[1]-r.wrongPos[1])>=25,r.tag);
  for(const [j,lang] of ['ms','en'].entries()){
   const p=r.prompt.split('|')[j],d=r.display.split('|')[j];assert.ok(p&&d&&!prompts[lang].has(p)&&!display[lang].has(d));prompts[lang].add(p);display[lang].add(d);for(const f of ['answer','wrong','why'])assert.ok(r[f].split('|')[j])
  }
 }
 assert.equal(art.size,25);
 state=defaults();sharedHistory36=false;
 const id='badanLabel',m=catalog16.find(x=>x.id===id),previousCounts={5:6,6:9,7:12,8:15,9:21,10:21},newCounts={5:12,6:17,7:20,8:24,9:25,10:25};let checked=0,previousStable=0;
 for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const savePool=pool20;pool20=label133oldPool;let prior;try{prior=label133oldBook(m).bank16.slice()}finally{pool20=savePool}const priorIds=new Set(prior.map(q=>identity17(m,q))),priorPrompts=new Set(prior.map(q=>prompt30(m,q)));
  const bank=book19(m).bank16,added=bank.filter(q=>q.label133);assert.equal(prior.length,previousCounts[a],lang+a);assert.equal(added.length,newCounts[a],lang+a);assert.equal(bank.length,prior.length+added.length);
  const preserved=bank.filter(q=>!q.label133);assert.equal(preserved.length,prior.length);assert.ok(preserved.every(q=>priorIds.has(identity17(m,q))));previousStable+=preserved.length;
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of added){
   const r=q.label133;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);
   assert.equal(option17(q,q.right)[0],r.answer);assert.equal(option17(q,q.opts[1])[0],r.wrong);assert.notEqual(tx9(r.answer),tx9(r.wrong));
   assert.ok(!priorPrompts.has(prompt30(m,q)));assert.equal(prompt30(m,q),tx9(r.prompt));assert.equal(q.voice[0],r.prompt);
   assert.equal(q.cue,label133art(r));const key=identity17(m,q);if(identities.has(r.tag))assert.equal(identities.get(r.tag),key);else identities.set(r.tag,key);
   checked++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,bank.length-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  results[a]={old:prior.length,new:added.length,total:bank.length};
 }
 const other=catalog16.find(x=>x.id==='bodyPair12');for(const lang of ['ms','en']){state.lang=lang;p().age=10;assert.equal(pool20(other).length,label133oldPool(other).length);assert.ok(pool20(other).every(q=>!q.label133))}
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const selected=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,selected);state.lang='en';assert.ok(book19(m).bank16.every(q=>!selected.includes(identity17(m,q))));
 return {results,checked,previousStable,originalConcepts:25,uniqueArtCells:art.size,sharedLanguageStableIds:identities.size};
})()
`,ctx);console.log('Label133 static audit',JSON.stringify(r));