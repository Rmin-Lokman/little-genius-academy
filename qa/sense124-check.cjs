const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);if(!files.includes('sense124.js'))files.push('sense124-data.js','sense124.js');
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expected=[["wash-eyes","Beritahu penjaga"],["dry-towel","Tuala kering"],["count-knocks","Tiga ketukan"],["texture-compare","Batu kasar"],["sound-duration","Bunyi kedua"],["ear-object","Jauhkan daripada telinga"],["nose-tissue","Tisu bersih"],["screen-limits","Tidak, gambar sahaja"],["skin-arm","Kulit lengan"],["read-label","Label ramuan"],["smell-food","Jangan makan; beritahu penjaga"],["same-colour","Bentuk"],["sound-door","Bunyi"],["print-contrast","Segi tiga hitam"],["magnifier-detail","Kanta pembesar"],["silent-signal","Penglihatan"],["solid-sound","Getaran"],["glove-texture","Tiada sentuhan terus"],["accessible-symbol","Tambah bentuk yang berbeza"],["far-looks-small","Lebih jauh"],["metal-wood","Logam"],["tongue-map","Tidak, sel rasa tersebar"],["brain-sound","Otak"],["spicy-sensation","Tidak, sensasi iritasi"],["sound-meter","Meter aras bunyi"]];
 assert.deepEqual(sense124rows.map(r=>[r.tag,r.answer.split('|')[0]]),expected);
 assert.equal(sense124rows.length,25);
 const prompts={ms:new Set(),en:new Set()},display={ms:new Set(),en:new Set()},art=new Set(),identities=new Map(),results={};
 for(const [i,r] of sense124rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=3&&r.min<=10);assert.notEqual(r.answer,r.wrong);
  for(const kind of ['scene','right','wrong']){const a=kind+':'+i;assert.ok(!art.has(a));art.add(a);assert.ok(sense124art(r,kind).includes('data-art="'+i+'"'))}
  for(const [j,lang] of ['ms','en'].entries()){
   const p=r.prompt.split('|')[j],d=r.display.split('|')[j];assert.ok(p&&d&&!prompts[lang].has(p)&&!display[lang].has(d));prompts[lang].add(p);display[lang].add(d);for(const f of ['answer','wrong','why'])assert.ok(r[f].split('|')[j])
  }
 }
 assert.equal(art.size,75);assert.equal(sense124soundPlans.knocks.length,3);assert.ok(sense124soundPlans.duration[0][1]<sense124soundPlans.duration[1][1]);assert.equal(sense124rows.filter(x=>x.sound).length,2);
 state=defaults();sharedHistory36=false;
 const id='sense14',m=catalog16.find(x=>x.id===id),previousCounts={3:9,4:16,5:25,6:31,7:36,8:40,9:41,10:41},newCounts={3:3,4:9,5:15,6:18,7:20,8:23,9:25,10:25};let checked=0,previousStable=0;
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);
  const prior=sense124oldPool(m),priorIds=new Set(prior.map(q=>identity17(m,q))),priorPrompts=new Set(prior.map(q=>prompt30(m,q)));
  const bank=book19(m).bank16,added=bank.filter(q=>q.sense124);assert.equal(prior.length,previousCounts[a],lang+a);assert.equal(added.length,newCounts[a],lang+a);assert.equal(bank.length,prior.length+added.length);
  const preserved=bank.filter(q=>!q.sense124);assert.equal(preserved.length,prior.length);assert.ok(preserved.every(q=>priorIds.has(identity17(m,q))));previousStable+=preserved.length;
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of added){
   const r=q.sense124;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.equal(q.opts.length,2);
   assert.equal(option17(q,q.right)[0],r.answer);assert.equal(option17(q,q.opts[1])[0],r.wrong);assert.notEqual(tx9(r.answer),tx9(r.wrong));
   assert.ok(!priorPrompts.has(prompt30(m,q)));assert.equal(prompt30(m,q),tx9(r.prompt));assert.equal(q.voice[0],r.prompt);
   assert.equal(q.cue,sense124art(r,'scene'));const key=identity17(m,q);if(identities.has(r.tag))assert.equal(identities.get(r.tag),key);else identities.set(r.tag,key);
   checked++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,bank.length-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  results[a]={old:prior.length,new:added.length,total:bank.length};
 }
 const other=catalog16.find(x=>x.id==='sense');for(const lang of ['ms','en']){state.lang=lang;p().age=10;assert.equal(pool20(other).length,sense124oldPool(other).length);assert.ok(pool20(other).every(q=>!q.sense124))}
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const selected=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,selected);state.lang='en';assert.ok(book19(m).bank16.every(q=>!selected.includes(identity17(m,q))));
 return {results,checked,previousStable,originalConcepts:25,uniqueArtCells:art.size,sharedLanguageStableIds:identities.size,nonMusicalSoundExamples:2};
})()
`,ctx);console.log('Sense124 static audit',JSON.stringify(r));