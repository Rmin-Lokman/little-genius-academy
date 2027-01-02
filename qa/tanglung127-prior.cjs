// Screening measurements, never a claim of semantic or human certification.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const result={};
for(let age0=2;age0<=10;age0++){
 state.lang='ms';p().age=age0;const m=catalog16.find(x=>x.id==='tanglung');store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);keep20(m.id,[]);
 result[age0]=book19(m).bank16.map(q=>({id:identity17(m,q),type:q.type,fact:q.fact20,prompt:prompt30(m,q),voice:q.voice,answer:option17(q,q.right),opts:q.opts.map(x=>option17(q,x)),cue:String(q.cue||'').slice(0,180)}))
}
result;`,ctx);
for(const [a,bank] of Object.entries(out))console.log('TANGLUNG127_PRIOR',a,JSON.stringify(bank));
