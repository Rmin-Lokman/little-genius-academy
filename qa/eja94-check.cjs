const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},art=new Set(),words={ms:new Set(),en:new Set()},clues={ms:new Set(),en:new Set()};
 for(const row of eja94rows){const [bm,en,min,bmc,enc,a]=row;assert.ok(min>=5&&min<=7);for(const [l,w,c] of [['ms',bm,bmc],['en',en,enc]]){assert.ok(!words[l].has(w)&&!clues[l].has(c),w);assert.ok(dict20[l].includes(w),w);assert.match(w,/^[a-z]+$/);words[l].add(w);clues[l].add(c)}if(a!==null){assert.ok(Number.isInteger(a)&&a>=0&&a<25&&!art.has(a));art.add(a)}}
 assert.equal(words.ms.size,100);assert.equal(words.en.size,100);assert.equal(art.size,25);
 state=defaults();sharedHistory36=false;const id='eja',m=catalog16.find(x=>x.id===id);
 for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);const former=eja94oldPool(m),now=pool20(m);assert.equal(now.length,former.length);
  const bank=book19(m).bank16,mapped=bank.filter(q=>q.eja94);
  for(const q of mapped){const x=q.eja94,old=former.find(v=>v.fact20===q.fact20);assert.ok(old);assert.equal(identity17(m,q),identity17(m,old));assert.equal(q.word20,x.word);assert.equal(q.fact20,'word:'+x.word);assert.equal(tx9(q.voice[0]),x.word);assert.equal(prompt30(m,q),tx9(x.clue));assert.equal(q.right,x.word.toUpperCase()[0]);assert.ok(x.min<=a)}
  assert.equal(new Set(mapped.map(q=>prompt30(m,q))).size,mapped.length);
  const used=mapped.map(q=>identity17(m,q));keep20(id,used);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[lang+a]={total:bank.length,reviewed:mapped.length,newArt:mapped.filter(q=>q.eja94.art!==null).length}
 }
 return {counts,distinctWordsBM:words.ms.size,distinctWordsEN:words.en.size,distinctArt:art.size}
})()`,ctx);console.log('Eja94 independently written hints; preserved word IDs and correct targets',JSON.stringify(r));
