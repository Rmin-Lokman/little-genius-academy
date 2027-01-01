const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]),code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='duitBayar'),expected=[300,200,50,400,500,150,300,400,250,120,450,1000,1300,2000,1200,750,1700,1140,750,1080,690,840,900,705,800],counts={},contextCounts={},identity=new Map();let checks=0,retained=0,newMath=0;
 assert.equal(pay101rows.length,25);assert.deepEqual(pay101rows.map(r=>pay101sum(r[3],r[4])),expected);assert.equal(new Set(pay101rows.map(r=>r[5])).size,25);
 const amount=s=>{let v=String(s).match(/RM\s*(\d+(?:\.\d+)?)/);return v?Math.round(+v[1]*100):+(String(s).match(/(\d+) sen/)?.[1]||NaN)};
 for(const lang of ['ms','en'])for(let a=6;a<=10;a++){
  state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(m.id,[]);
  const old=new Map(pay101oldPool(m).map(q=>[q.fact20,q])),bank=book19(m).bank16,pool=pool20(m),contexts=bank.filter(q=>q.pay101?.context);
  assert.equal(contexts.length,pay101rows.filter(r=>r[0]<=a).length,lang+a);assert.ok(bank.every(q=>q.pay101&&appropriate34(m,q,a)));assert.ok(contexts.every((q,i)=>bank[i]===q));
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.map(q=>pay101fact(q.pay101))).size,bank.length);
  assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,bank.length,lang+a+' prompts');
  for(const q of bank){
   const r=q.pay101;assert.ok(r.due>0&&r.due%5===0);assert.equal(r.due,pay101sum(r.kind,r.values));assert.equal(amount(q.right),r.due,JSON.stringify([q.fact20,q.right,r.due]));
   assert.ok(q.opts.includes(q.right)&&new Set(q.opts).size===q.opts.length);assert.ok(q.voice.length&&option17(q,q.right).length);assert.ok(q.voice.every(v=>v&&!v.includes('undefined')));
   if(r.context){const countsByArt=[1,2,1,1,1,1,3,2,1,2,2,1,1,1,1,6,1,1,2,4,2,3,1,3,4];assert.equal(pay106items(r).length,countsByArt[r.art]);if(r.art===10)assert.deepEqual(pay106items(r),[10,6]);if(r.art===4)assert.match(r.line,/Semangkuk.*A bowl/);assert.equal(r.due,expected[r.art]);assert.ok(r.min<=a);assert.ok(pay101art(r.art).includes('data-art="'+r.art+'"'))}
   else if(old.has(q.fact20)){assert.equal(identity17(m,q),identity17(m,old.get(q.fact20)));retained++}else newMath++;
   let remain=r.due,moves=0;const units=pay101units(r.due);assert.ok(units.every(v=>[5,10,20,50,100,500,1000,2000,5000].includes(v)));
   while(remain>0&&moves<24){const n=units.slice().reverse().find(x=>x<=remain);assert.ok(n);remain-=n;moves++}assert.equal(remain,0);
   const k=pay101fact(r),id=identity17(m,q);if(identity.has(q.fact20))assert.equal(identity.get(q.fact20),id);else identity.set(q.fact20,id);
   if(a===6&&!r.context)assert.ok(r.due<=2000);
   checks++
  }
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-5);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[lang+a]=bank.length;contextCounts[lang+a]=contexts.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;const used=book19(m).bank16.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));assert.equal(book19(m).bank16.length,counts.en10-5);
 return {counts,contextCounts,checks,retainedVisits:retained,newMathVisits:newMath,distinctContextArt:25,crossLanguageHistory:5};
})()`,ctx);console.log('Pay101 audit',JSON.stringify(r));
