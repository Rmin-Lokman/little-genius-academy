// Screening measurements, never a claim of semantic or human certification.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const rows={};let banks=0,small=0,total=0;
const shortByAge={},shortGames=new Set();
const clean=s=>String(s||'').normalize('NFKC').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim().toLocaleLowerCase();
for(const m of catalog16)rows[m.id]={id:m.id,title:m.ms,min:m.min,ages:{}};
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(x=>x.min<=a)){
  const bank=book19(m).bank16,ids=bank.map(q=>identity17(m,q));
  assert.equal(new Set(ids).size,ids.length,m.id+' duplicate id');
  const metrics=[bank.length,new Set(bank.map(q=>clean(prompt30(m,q)))).size,new Set(bank.map(q=>clean(prompt30(m,q))+'|'+(q.voice||[]).map(tx9).map(clean).join('/'))).size,new Set(bank.map(q=>String(q.cue||''))).size];
  const counts=rows[m.id].ages[a]||{};counts[lang]=metrics;rows[m.id].ages[a]=counts;
  banks++;total+=bank.length;if(bank.length<500){small++;shortGames.add(m.id);shortByAge[a]=(shortByAge[a]||0)+1}
 }
}
({columns:['records','distinct exact prompt text','distinct prompt and spoken text','distinct exact cue markup'],banks,small,total,shortByAge,shortGames:shortGames.size,rows:Object.values(rows)})
`,ctx);
fs.writeFileSync('semantic57-report.json',JSON.stringify(out,null,2));
console.log('AUDIT57_SUMMARY',JSON.stringify({...out,rows:undefined}));
for(const r of out.rows)console.log('AUDIT57_GAME',JSON.stringify(r));
