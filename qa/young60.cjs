// Audit only: synthetic profiles; no edits to children's scores or content.
// Counts and source keys are screening evidence, not curriculum certification.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(m=>m[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const data=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const records=[],summary=[];
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();
for(const lang of ['ms','en'])for(const a of [2,3]){
 state.lang=lang;p().age=a;store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
 for(const m of catalog16.filter(x=>x.min<=a)){
  keep20(m.id,[]);const b=book19(m).bank16;
  assert.ok(b.length>0,m.id+' age '+a);
  const rows=b.map(q=>{
   const voice=q.voice||[],answer=option17(q,q.right),cue=String(q.cue??'');
   const visual=/atlas|body44|art33|art32|pack45|colour58|spatial57|ride55|market53|produce52|pic9|webp|background-image/.test(cue)?'asset':/<svg|<i/.test(cue)?'drawn':(/\\p{Extended_Pictographic}/u.test(cue)?'emoji':'text-or-unknown');
   return {id:identity17(m,q),fact:q.fact20||q.key,type:q.type,prompt:plain(prompt30(m,q)),voice:voice.map(tx9),answer:answer.map(tx9),source:q.real27?.[1]??q.observation30??null,whole:q.whole21??q.word20??null,visual,length:voice.map(tx9).join(' ').length};
  });
  records.push({id:m.id,title:lang==='ms'?m.ms:m.en,lang,age:a,rows});
  const types={};for(const row of rows){const t=types[row.type]??={count:0,visual:{},samples:[],longest:null};t.count++;t.visual[row.visual]=(t.visual[row.visual]||0)+1;if(t.samples.length<2)t.samples.push([row.fact,row.prompt,row.voice,row.answer]);if(!t.longest||row.length>t.longest.length)t.longest=row}
  summary.push({id:m.id,age:a,lang,total:b.length,types});
 }
}
({records,summary})
`,ctx);
fs.writeFileSync('young60-full.json',JSON.stringify(out.records,null,2));fs.writeFileSync('young60-summary.json',JSON.stringify(out.summary,null,2));
for(const row of out.summary){const types=Object.fromEntries(Object.entries(row.types).map(([k,v])=>[k,{count:v.count,visual:v.visual,samples:v.samples,longest:v.longest?.voice}]));console.log('YOUNG60_GAME',JSON.stringify({...row,types}))}
for(const g of out.records.filter(x=>x.age===2&&x.lang==='ms'&&['warnaKenal','warnaCari','badanKenal','abcKenal','listen15'].includes(x.id)))for(const r of g.rows)console.log('YOUNG60_ITEM',JSON.stringify([g.id,r.type,r.fact,r.source,r.voice,r.answer,r.visual]));
console.log('Young age audit:',out.summary.length,'age-language game banks',out.records.reduce((n,x)=>n+x.rows.length,0),'records; no semantic certification');
