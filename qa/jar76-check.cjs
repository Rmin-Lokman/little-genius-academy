const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});


const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),taskKeys=new Set(),prompts={ms:new Set(),en:new Set()};
 for(const r of jar76tasks){const {x,y,op,unit,min,answer}=r;assert.ok(!taskKeys.has(jar76id(r)));taskKeys.add(jar76id(r));assert.ok(Number.isInteger(x)&&Number.isInteger(y)&&min>=3&&min<=8&&answer>0);
  assert.equal(answer,op==='fill'?y-x:op==='remove'?x-y:x+y);assert.ok(unit==='cup'||unit==='ml');assert.ok(x<=jar76cap(r)&&y<=jar76cap(r));assert.ok(unit!=='ml'||(min>=8&&x%10===0&&y%10===0));if(op==='total')assert.ok(x<=y);
  const v=jar76opts(r);assert.equal(v.length,3);assert.equal(v[0],answer);assert.equal(new Set(v).size,3);assert.ok(v.every(n=>n>=0&&n<=jar76cap(r)));
 }
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='balang');
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,prev=jar76oldPool(m);
  const rows=bank.filter(q=>q.jar76),expected=jar76tasks.filter(r=>r.min<=a).length;assert.equal(rows.length,expected);assert.equal(bank.length,prev.length+expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  const shown=new Set();for(const q of rows){const r=q.jar76;assert.ok(r.min<=a);assert.ok(!shown.has(jar76prompt(r)),jar76prompt(r));shown.add(jar76prompt(r));assert.ok(q.right.includes('data-volume="'+r.answer+'"'));assert.equal(option17(q,q.right)[0],num9(r.answer));assert.ok(q.cue.includes('jar76measure'));assert.equal(new Set(q.opts).size,3);const key=jar76id(r),id=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),id);else ids.set(key,id)}
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);for(const q of remaining)assert.ok(!used.includes(identity17(m,q)));
  counts[a]={total:bank.length,distinctMeasurement:expected,promptCount:shown.size};
  if(a===10)prompts[lang]=shown;
 }
 return {counts,uniqueTasks:taskKeys.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Jar76 audit',JSON.stringify(r));
