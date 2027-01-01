const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const storage=new Map(),ctx=vm.createContext({console,assert,reset87(){storage.clear()},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),get length(){return storage.size},key:i=>Array.from(storage.keys())[i]},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){},querySelectorAll(){return []}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const logic=String.raw`
(()=>{
 const counts={},proofs={};let answers=0,rounds=0;
 for(const [lang,words] of Object.entries(dict20)){assert.equal(new Set(words.map(x=>x.replace(/-/g,'').toLowerCase())).size,words.length,lang);assert.ok(words.every(w=>/^[a-z-]+$/.test(w)));proofs[lang]=words.length}
 for(const id of ['eja','post14','sukuKenal','sukuSambung','sukuPadan']){
  const m=catalog16.find(x=>x.id===id),suku=m.cat==='suku';assert.equal(suku,id.startsWith('suku'));
  for(let a=m.min;a<=10;a++)for(const lang of ['ms','en']){
   reset87();cache17.clear();state=defaults();state.lang=lang;active=0;p().age=a;sharedHistory36=true;
   const start=book19(m).bank16;assert.ok(start.length>=500,id+'/'+a+'/'+lang);assert.equal(new Set(start.map(q=>q.word20)).size,start.length,id+'/'+a+'/'+lang);assert.equal(new Set(start.map(q=>identity17(m,q))).size,start.length);
   const seen=new Set(),facts=new Set();for(let round=0;round<100;round++){
    if(suku)state.lang=round%2===0?lang:lang==='ms'?'en':'ms';
    const b=book19(m).bank16.slice(0,5);assert.equal(b.length,5,id+'/'+a+'/'+round);
    for(const q of b){assert.ok(q.word20&&q.fact20==='word:'+q.word20);assert.ok(!seen.has(q.word20),id+'/'+a+'/'+round+'/'+q.word20);seen.add(q.word20);const key=identity17(m,q);assert.ok(!facts.has(key));facts.add(key);saveCard17({id,meta16:m,single17:true},q);answers++}
    rounds++;if(round%10===9)cache17.clear()
   }
   assert.equal(seen.size,500);assert.equal(facts.size,500);
   if(suku){for(const l of ['ms','en']){state.lang=l;const bank=book19(m).bank16;assert.equal(bank.length,start.length-500);assert.ok(bank.every(q=>!seen.has(q.word20)));assert.equal(reads20(id).length,250)}}
   else {state.lang=lang;assert.equal(reads20(id).length,500);assert.ok(book19(m).bank16.every(q=>!seen.has(q.word20)));state.lang=lang==='ms'?'en':'ms';assert.equal(reads20(id).length,0)}
   // Different profile must never consume a sibling's record.
   active=1;p().age=a;state.lang=lang;assert.equal(book19(m).bank16.length,start.length);
   (counts[id]??={})[a+'/'+lang]={targetWords:start.length,completedDistinct:500,alternatingMenuLanguage:suku}
  }
 }
 return {proofs,rounds,answers,counts};
})()`;
console.log('Word87 100-round persistence and cross-menu-language history',JSON.stringify(vm.runInContext(code+'\n'+logic,ctx)));
