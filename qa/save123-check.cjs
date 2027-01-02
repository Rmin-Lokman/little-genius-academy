const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
for(const f of ['save123-data.js','save123.js'])if(!files.includes(f))files.push(f);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const expectedConcepts=[
 ['safe-box','Tabung bertutup'],['school-need','Pensel baharu'],['found-money','Serahkan kepada guru'],['wait-goal','Simpan lagi dan tunggu'],['ask-first','Tanya penjaga dahulu'],['price-sign','Tanda harga'],['saving-log','Tanda pada carta simpanan'],['separate-wallet','Dua bekas berasingan'],['compare-price','RM4'],['afford-exact','Ya, cukup tepat'],['two-item-budget','Buku dan pemadam'],['source-money','Wang saku sendiri'],['three-days','RM5'],['correct-receipt','RM5'],['save-part','RM3'],['recheck-item','Minta juruwang semak resit'],['compare-offer','Kedai B, RM7'],['repair-or-buy','Baiki beg jika boleh'],['reserve-fare','Asingkan RM4 untuk tambang'],['verified-donation','Semak tabung sekolah bersama penjaga'],['compare-saving-rate','Rancangan A, RM12'],['log-discrepancy','Betulkan kepada RM14'],['sen-equivalent','Dua syiling 50 sen'],['impulse','Tangguh pembelian mainan'],['balanced-budget','RM5']
 ];
 assert.deepEqual(save123rows.map(r=>[r.tag,r.answer.split('|')[0]]),expectedConcepts);
 const counts={6:[8,15,23],7:[15,99,114],8:[21,674,695],9:[24,1319,1343],10:[25,1874,1899]},ageCounts={},prompts={ms:new Set(),en:new Set()},displays={ms:new Set(),en:new Set()},arts=new Set(),ids=new Map(),previous=new Map();
 for(const [i,r] of save123rows.entries()){
  assert.equal(r.i,i);assert.ok(r.min>=6&&r.min<=10);
  for(const k of ['scene','right','wrong']){const id=k+':'+i;assert.ok(!arts.has(id));arts.add(id);assert.ok(save123art(i,k).includes('data-art="'+i+'"'))}
  assert.notEqual(r.answer,r.wrong);
  for(const [j,lang] of ['ms','en'].entries()){const t=r.prompt.split('|')[j];assert.ok(t&&!prompts[lang].has(t));prompts[lang].add(t);const v=r.display.split('|')[j];assert.ok(v&&!displays[lang].has(v));displays[lang].add(v);for(const f of ['display','answer','wrong','why'])assert.ok(r[f].split('|')[j]);}
 }
 assert.equal(arts.size,75);
 state=defaults();sharedHistory36=false;const id='save14',m=catalog16.find(x=>x.id===id);assert.equal(m.min,6);let records=0,math=0,lessons=0,matchedHistory=0;
 for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
  p().age=a;state.lang=lang;keep20(id,[]);
  const old=save123before(m);const past=new Map(old.map(q=>[q.fact20,identity17(m,q)]));
  const bank=book19(m).bank16,[conceptCount,numCount,total]=counts[a];assert.equal(bank.length,total,lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,total);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,total);
  const numeric=bank.filter(q=>q.save123.kind==='number'),concept=bank.filter(q=>q.save123.kind==='lesson');assert.equal(numeric.length,numCount);assert.equal(concept.length,conceptCount);
  for(const q of bank){
   const r=q.save123;assert.ok(r.min<=a);assert.equal(q.right,q.opts[0]);assert.ok(q.voice.length>0);assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,q.opts.length);
   const ident=identity17(m,q);if(ids.has(r.tag))assert.equal(ids.get(r.tag),ident);else ids.set(r.tag,ident);
   if(r.kind==='lesson'){
    assert.equal(option17(q,q.right)[0],save123say(r.answer));assert.equal(q.cue,save123art(r.i,'scene'));assert.equal(q.fact20,'save123:lesson:'+r.tag);assert.equal(q.voice[0],r.prompt)
   }else{
    assert.equal(r.amount,r.goal-r.have);assert.ok(r.amount>0&&r.have>=0&&r.have<r.goal);assert.ok(r.goal<=({6:500,7:1000,8:3500,9:5000,10:6000}[a]));
    assert.equal(r.vals[0],r.amount);assert.equal(q.right,save123numeric(r.amount));assert.equal(q.opts.length,r.vals.length);assert.deepEqual(option17(q,q.right),save123cashVoice(r.amount));
    assert.ok(q.cue.includes('data-goal="'+r.goal+'"')&&q.cue.includes('data-have="'+r.have+'"'));
    assert.ok(prompt30(m,q).includes(save123amount(r.goal))&&prompt30(m,q).includes(save123amount(r.have)));
    assert.ok(!(r.goal===600&&r.have===300));
    if(past.has(q.fact20)){assert.equal(ident,past.get(q.fact20));matchedHistory++}
   }
  }
  const used=bank.slice(0,Math.min(5,total)).map(q=>identity17(m,q));keep20(id,used);const rem=book19(m).bank16;assert.equal(rem.length,total-used.length);assert.ok(rem.every(q=>!used.includes(identity17(m,q))));
  records+=bank.length;math+=numeric.length;lessons+=concept.length;ageCounts[a]={concept:conceptCount,numeric:numCount,total};
 }
 p().age=10;state.lang='ms';keep20(id,[]);state.lang='en';keep20(id,[]);state.lang='ms';sharedHistory36=true;
 const v=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(id,v);state.lang='en';assert.equal(book19(m).bank16.length,1894);assert.ok(book19(m).bank16.every(q=>!v.includes(identity17(m,q))));
 const age10=pool20(m),sets=new Set(age10.filter(q=>q.save123.kind==='number').map(q=>q.save123.goal+':'+q.save123.have));assert.equal(sets.size,1874);
 assert.ok(matchedHistory>0,'equivalent prior numeric histories should retain identifiers');
 return {ageCounts,records,math,lessons,originalConcepts:save123rows.length,plannedArtCells:arts.size,uniqueNumericPairs:sets.size,stableIds:ids.size,matchedPriorHistory:matchedHistory,goal500ByAge:[8,9,10],unverifiedAge6And7:true};
})()`,ctx);console.log('Save123 static audit',JSON.stringify(r));
