// Inventory of the BASIC age-filtered banks. Counts are not a semantic or
// human certification; report explicitly separates them.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`;(()=>{
state=defaults();sharedHistory36=false;
const rows=new Map();
const normalize=s=>String(s||'').replace(/<[^>]*>/g,' ').toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu,' ').trim();
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(x=>x.min<=a)){
  const bank=book19(m).bank16,questionMap=new Map(),voiceMap=new Map(),curated=new Set();
  for(const q of bank){
   const visible=normalize(prompt30(m,q));
   const spoken=normalize((q.voice||[]).map(tx9).join(' '));
   questionMap.set(visible,(questionMap.get(visible)||0)+1);
   voiceMap.set(spoken,(voiceMap.get(spoken)||0)+1);
   if(q.ride55||q.produce52||q.market53||q.mission51||q.odd49||q.share47||q.quiz46||q.pack45||q.body44||q.plant43||q.care42||q.shape41||q.weather40||q.space39)curated.add(identity17(m,q));
  }
  const r=rows.get(m.id)||{id:m.id,title:m.ms,cat:m.cat,ages:{}};
  (r.ages[a]||={})[lang]={records:bank.length,distinctVisiblePrompts:[...questionMap.keys()].filter(Boolean).length,blankVisiblePrompts:questionMap.get('')||0,distinctSpokenPrompts:[...voiceMap.keys()].filter(Boolean).length,blankSpokenPrompts:voiceMap.get('')||0,explicitCurated:curated.size,mostRepeatedVisible:[...questionMap].sort((x,y)=>y[1]-x[1]).slice(0,3)};
  rows.set(m.id,r)
 }
}
const all=[...rows.values()];
return {count:all.length,rows:all}})()
`,ctx);
const destination=process.argv[2]||'qa-wording-report.json';
fs.mkdirSync(require('node:path').dirname(destination),{recursive:true});
fs.writeFileSync(destination,JSON.stringify(out,null,2));
const nonMath=out.rows.filter(r=>r.cat!=='num');
const shortages=nonMath.filter(r=>Object.values(r.ages).some(x=>x.ms.distinctVisiblePrompts<500));
console.log(JSON.stringify({games:out.count,nonMath:nonMath.length,nonMathWithVisibleWordingShortage:shortages.length,lowestAges:shortages.map(r=>({id:r.id,title:r.title,...r.ages[Math.min(...Object.keys(r.ages).map(Number))].ms})).sort((a,b)=>a.distinctVisiblePrompts-b.distinctVisiblePrompts).slice(0,20)},null,2));
