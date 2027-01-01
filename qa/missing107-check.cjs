const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='number15'),counts={},ids=new Map(),expected={5:8,6:44,7:364,8:1084,9:1804,10:2524};
 assert.equal(m.min,5);assert.equal(missing107rows.length,2524);assert.equal(new Set(missing107rows.map(r=>r.key)).size,2524);let checks=0;
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);keep20(m.id,[]);
  const pool=pool20(m),bank=book19(m).bank16;assert.equal(pool.length,expected[a],lang+a);assert.equal(bank.length,expected[a]);
  assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,pool.length);
  assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,pool.length);
  for(const q of pool){
   const r=q.missing107,limits={5:10,6:20,7:100,8:1000,9:10000,10:100000};
   assert.ok(r.min<=a&&Array.from(r.full).every(n=>n>=1&&n<=limits[r.min]));assert.equal(+q.right,r.mid);
   assert.equal(r.shown.filter(n=>n===null).length,1);assert.equal(r.shown[r.at],null);assert.equal(r.full[r.at],r.mid);
   assert.ok(r.full.every((n,i)=>!i||n-r.full[i-1]===(r.desc?-r.step:r.step)));assert.equal((r.full[r.at-1]+r.full[r.at+1])/2,r.mid);assert.equal(r.key,r.step+':'+r.mid);
   assert.equal(new Set(q.opts).size,3);assert.equal(q.opts.filter(v=>+v===r.mid).length,1);
   assert.ok(q.opts.every(v=>+v>=1&&+v<=r.cap&&option17(q,v).every(t=>t&&!t.includes('undefined'))));
   assert.ok(q.voice.every(t=>t&&tx9(t)&&!t.includes('undefined')));
   assert.equal(identity17(m,q),factCode20(q.fact20));const id=identity17(m,q);
   if(ids.has(r.key))assert.equal(id,ids.get(r.key));else ids.set(r.key,id);
   checks++
  }
  assert.ok(bank.every(q=>appropriate34(m,q,a)));
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);
  assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length;
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const used=book19(m).bank16.slice(0,500).map(q=>identity17(m,q));keep20(m.id,used);
 state.lang='en';assert.equal(book19(m).bank16.length,2024);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,distinctMissingNumberFacts:2524,crossLanguageHistory:500}
})()`,ctx);console.log('Missing107 audit',JSON.stringify(r));
