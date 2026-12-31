// Inventory of the BASIC age-filtered banks. Counts are not a semantic or
// human certification; report explicitly separates them.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const rows={},seen=new Set();let banks=0,small=0,total=0,appear=0;
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ').trim();
for(const m of catalog16)rows[m.id]={id:m.id,title:m.ms,ages:{},visuals:new Set(),total:0};
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(x=>x.min<=a)){
  const pool=pool20(m),bank=book19(m).bank16,ids=bank.map(q=>identity17(m,q));
  assert.equal(new Set(ids).size,ids.length,m.id+' duplicate id');
  const counts=rows[m.id].ages[a]||{};counts[lang]=bank.length;rows[m.id].ages[a]=counts;
  banks++;total+=bank.length;if(bank.length<500)small++;
  const source=new Map(adab23.map(x=>[x.slice(1).split('|')[0],x[0]==='+']));
  for(const q of bank){
   const key=q.fact20; if(scenes38.has(key)){
    assert.equal(q.art33,key);assert.ok(q.cue.includes('adab38.webp'));assert.equal(source.get(key.slice(7)),true,key);assert.equal(q.positive23,true);assert.equal(option17(q,q.right)[0],'Adab baik|Good manners');
    seen.add(key);appear++;
   }
  }
  if(lang==='ms'&&a===10){
   rows[m.id].total=pool.length;
   rows[m.id].wording=new Set(bank.map(q=>clean(prompt30(m,q))+'|'+q.voice.join('/'))).size;
  }
 }
}
const result={banks,small,total,art:seen.size,appear,unmapped:manners38.filter(x=>x&&!seen.has('action:'+x)),rows:Object.values(rows).map(({visuals,...r})=>r)};
result;
`,ctx);
fs.writeFileSync('qa/audit38.json',JSON.stringify(out,null,2));
console.log(JSON.stringify({banks:out.banks,small:out.small,total:out.total,art:out.art,appear:out.appear,unmapped:out.unmapped}));
