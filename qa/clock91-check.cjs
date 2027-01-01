const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='jam');assert.equal(m.min,6);
 const applied=clock91rows;assert.equal(applied.length,26);assert.equal(new Set(applied.map(r=>r[1])).size,26);const ages={},keysByLang={},prompts=[new Set(),new Set()];
 for(const [a,tag,mode,line,target,shown,labels,why] of applied){assert.ok(a>=6&&a<=10);assert.ok(['read','set','choice'].includes(mode));assert.ok(typeof why==='string'&&why.includes('|'));if(mode!=='choice')assert.ok(Number.isInteger(target)&&target>=0&&target<720);assert.equal(labels.length,2);assert.notEqual(labels[0],labels[1]);for(const [i,s] of line.split('|').entries()){assert.ok(s&&!prompts[i].has(s));prompts[i].add(s)}}
 for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
  state=defaults();state.lang=lang;p().age=a;keep20(m.id,[]);store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
  const bank=book19(m).bank16,ids=bank.map(q=>identity17(m,q)),facts=bank.map(q=>q.fact20),lines=bank.map(q=>prompt30(m,q));
  assert.equal(new Set(ids).size,bank.length,a+' id collision');assert.equal(new Set(facts).size,bank.length);assert.equal(new Set(lines).size,bank.length,a+' '+lang+' duplicate prompt');
  const actual=bank.filter(q=>q.clock91.kind==='applied'),math=bank.filter(q=>q.clock91.kind==='addition'),time=bank.filter(q=>q.clock91.kind==='time');
  assert.equal(actual.length,applied.filter(r=>r[0]<=a).length);
  assert.equal(math.length,a>=9?504:0);
  assert.equal(new Set(math.map(q=>q.clock91.start+'/'+q.clock91.dur)).size,math.length);
  for(const q of bank){const v=q.clock91;assert.equal(q.opts.length,2);assert.ok(q.opts.includes(q.right));assert.equal(v.tag,q.fact20);assert.ok(q.voice.length&&option17(q,q.right).length);if(v.mode==='set')assert.notEqual(v.initial,v.target);
   if(v.kind==='addition'){assert.equal(v.target,(v.start+v.dur)%720);assert.ok(v.start>=60&&v.dur>=5&&v.dur<=60);assert.equal(v.labels[0].split('|')[0],clock91fmt(v.target));assert.ok(v.line.includes(clock91fmt(v.start))&&v.line.includes(String(v.dur)))}
   if(v.kind==='time'){assert.equal(v.target%(a===6?60:a===7?30:5),0);assert.equal(v.tag,'clock:'+clock91fmt(v.target))}
   const [h,mi]=clock91handAngles(v.initial);assert.ok(h>=0&&h<360&&mi>=0&&mi<360);assert.equal(mi,(v.initial%60)*6);if(v.kind==='applied'){assert.ok(q.cue.includes('data-art="'+v.art+'"'))}
  }
  const first=ids.slice(0,Math.min(500,ids.length));keep20(m.id,first);const left=book19(m).bank16;assert.equal(left.length,bank.length-first.length);assert.ok(left.every(q=>!first.includes(identity17(m,q))));keep20(m.id,[]);
  const symbol=facts.slice().sort().join(';');if(lang==='ms'){ages[a]={total:bank.length,applied:actual.length,distinctTime:time.length,math:math.length};keysByLang[a]=symbol}else assert.equal(keysByLang[a],symbol);
 }
 state=defaults();p().age=9;sharedHistory36=true;state.lang='ms';const chosen=book19(m).bank16.slice(0,500).map(q=>identity17(m,q));keep20(m.id,chosen);state.lang='en';keep20(m.id,[]);assert.ok(book19(m).bank16.every(q=>!chosen.includes(identity17(m,q))));
 return {ages,applied:26,authoredPrompts:prompts.map(s=>s.size),crossLanguageHistory:chosen.length}
})()`,ctx);
const self={};vm.runInNewContext(fs.readFileSync('worker-media91.js','utf8'),{self});for(const [path,v] of Object.entries(self.lgaMedia91)){assert.deepEqual(Buffer.from(v,'base64'),fs.readFileSync(path),path)}
console.log('Clock91 semantic and arithmetic audit',JSON.stringify(r));
