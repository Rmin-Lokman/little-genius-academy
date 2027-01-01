const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(x=>x[1]);
const src=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(src+String.raw`;(()=>{
let questions=jawiSet22(),keys=new Set(),count=0;
for(const q of questions){if(keys.has(q.key))throw Error(q.key);keys.add(q.key);
if(q.right!==q.jawi22[0]||!q.opts.includes(q.right))throw Error('first letter '+q.key);
const labels=q.opts.map(o=>option17(q,o).join(' '));
if(labels.some(x=>!x||x==='undefined|')||new Set(labels).size!==labels.length)throw Error('ambiguous '+q.key);
if(q.opts.includes('ح')&&q.opts.includes('ه')&&option17(q,'ح')[0]==='ha pedas|'&&option17(q,'ه')[0]==='ha simpul|')count++
}return {questions:questions.length,labels:questions[0].opts.length,distinguished:count}
})()`,ctx);
assert.equal(r.questions,603);assert.equal(r.distinguished,603);console.log('Jawi initial-letter exact dataset/choice-label checks',r);
