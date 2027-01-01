const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),prompts={ms:new Set(),en:new Set()},tags=new Set(),replaced=new Set();
 for(const [i,r] of pop80rows.entries()){
  const [min,tag,line,answer,w1,w2,why,replacement]=r;
  assert.ok(!tags.has(tag));tags.add(tag);assert.ok(min>=2&&min<=10);assert.ok([answer,w1,w2].every(x=>pop80col[x]));assert.equal(new Set([answer,w1,w2]).size,3);
  for(const [j,lang] of ['ms','en'].entries()){const text=line.split('|')[j];assert.ok(text&&!prompts[lang].has(text),text);prompts[lang].add(text);assert.ok(why.split('|')[j])}
 }
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='pop14');
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,prev=pop80oldPool(m);
  const next=bank.filter(q=>q.pop80),expected=pop80rows.filter(r=>!r[7]&&r[0]<=a).length,upgraded=next.filter(q=>q.pop80.replacement);
  assert.equal(bank.length,prev.length+expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of next){const r=q.pop80;assert.ok(r.replacement||r.min<=a);assert.equal(option17(q,q.right)[0],pop80col[r.answer][0]);assert.equal(q.opts.length,a>=5?3:2);assert.equal(new Set(q.opts).size,q.opts.length);assert.ok(q.cue.includes('data-art="'+r.i+'"'));const id=identity17(m,q);if(ids.has(r.tag))assert.equal(ids.get(r.tag),id);else ids.set(r.tag,id);
  if(r.replacement){const old=prev.find(v=>v.fact20===q.fact20);assert.ok(old);assert.equal(identity17(m,old),id);replaced.add(r.tag)}}
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));
  counts[a]={total:bank.length,originalVisuals:next.length,replacedExisting:upgraded.length,addedConcepts:expected};
 }
 return {counts,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size,preservedOldIdentity:replaced.size}
})()`,ctx);console.log('Pop80 audit',JSON.stringify(r));
