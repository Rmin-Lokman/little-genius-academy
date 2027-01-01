const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),taskKeys=new Set(),prompts={ms:new Set(),en:new Set()};
 for(const r of paint79tasks){const {blue,white,n,total,target,min,answer}=r;assert.ok(!taskKeys.has(paint79id(r)));taskKeys.add(paint79id(r));assert.equal(total,(blue+white)*n);assert.ok(total<=100);assert.equal(answer,n*(target==='all'?blue+white:target==='blue'?blue:white));assert.ok(min>=5&&min<=8);const v=paint79opts(r);assert.equal(v.length,3);assert.equal(v[0],answer);assert.equal(new Set(v).size,3);assert.ok(v.every(q=>q>=0&&q<=(min===5?10:min===6?20:min===7?50:100)))}
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='swap14');
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,prev=paint79oldPool(m);
  const rows=bank.filter(q=>q.paint79),expected=paint79tasks.filter(r=>r.min<=a).length;assert.equal(rows.length,expected);assert.equal(bank.length,prev.length+expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  const shown=new Set();for(const q of rows){const r=q.paint79;assert.ok(r.min<=a);assert.ok(!shown.has(paint79prompt(r)),paint79prompt(r));shown.add(paint79prompt(r));assert.ok(q.right.includes('data-paint="'+r.answer+'"'));assert.equal(option17(q,q.right)[0],num9(r.answer));assert.ok(q.cue.includes('paint79canvas'));assert.equal(new Set(q.opts).size,3);const key=paint79id(r),id=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),id);else ids.set(key,id)}
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);for(const q of remaining)assert.ok(!used.includes(identity17(m,q)));
  counts[a]={total:bank.length,distinctRecipes:expected,promptCount:shown.size};if(a===10)prompts[lang]=shown;
 }
 return {counts,uniqueTasks:taskKeys.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Paint79 audit',JSON.stringify(r));
