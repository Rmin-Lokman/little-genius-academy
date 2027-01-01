const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),taskKeys=new Set(),canonical=new Set(),prompts={ms:new Set(),en:new Set()};
 for(const r of wau77tasks){const {start,step,end,sequence,gap,down,min,answer}=r;assert.ok(!taskKeys.has(wau77id(r)));taskKeys.add(wau77id(r));
  const key=[...sequence].sort((a,b)=>a-b).join(',');assert.ok(!canonical.has(key));canonical.add(key);
  assert.equal(end,start+3*step);assert.ok(sequence.every((v,i)=>i===0||v-sequence[i-1]===(down?-step:step)));
  assert.equal(answer,sequence[gap]);assert.ok(gap>=1&&gap<=3&&min>=4&&min<=7);assert.ok(min>4||end<=10&&step===1);
  const v=wau77opts(r);assert.equal(v.length,3);assert.equal(v[0],answer);assert.equal(new Set(v).size,3);assert.ok(v.every(n=>n>=1&&n<=(min===4?10:min===5?20:min===6?50:100)));
 }
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='wau');
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,prev=wau77oldPool(m);
  const rows=bank.filter(q=>q.wau77),expected=wau77tasks.filter(r=>r.min<=a).length;assert.equal(rows.length,expected);assert.equal(bank.length,prev.length+expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  const shown=new Set();for(const q of rows){const r=q.wau77;assert.ok(r.min<=a);assert.ok(!shown.has(wau77prompt(r)),wau77prompt(r));shown.add(wau77prompt(r));assert.ok(q.right.includes('data-kite="'+r.answer+'"'));assert.equal(option17(q,q.right)[0],num9(r.answer));assert.ok(q.cue.includes('wau77gap'));assert.equal(new Set(q.opts).size,3);const key=wau77id(r),id=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),id);else ids.set(key,id)}
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);for(const q of remaining)assert.ok(!used.includes(identity17(m,q)));
  counts[a]={total:bank.length,distinctProgressions:expected,promptCount:shown.size};if(a===10)prompts[lang]=shown;
 }
 return {counts,uniqueTasks:taskKeys.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Wau77 audit',JSON.stringify(r));
