// Screening measurements, never a claim of semantic or human certification.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+';\n'+String.raw`
(()=>{state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='duitBayar'),out={};
 for(const lang of ['ms','en'])for(let a of [6,7,8,9,10]){
  state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(m.id,[]);
  const bank=book19(m).bank16,types={};for(const q of bank)types[q.type]=(types[q.type]||0)+1;
  const rows=bank.map(q=>({fact:q.fact20,type:q.type,voice:q.voice,answer:option17(q,q.right).map(tx9),right:String(q.right).slice(0,160),word:q.whole21||null,visual:String(q.right).includes('<'),cue:String(q.cue).slice(0,160),opts:q.opts.map(v=>String(v).slice(0,160))}));
  out[lang+a]={total:bank.length,types,rows};
 }
 return out})()
`,ctx);
fs.writeFileSync('clone/pay-inventory-v98.json',JSON.stringify(out,null,2));
console.log('Pay98 inventory',JSON.stringify(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{total:v.total,types:v.types,samples:v.rows.slice(0,5)}]))));
