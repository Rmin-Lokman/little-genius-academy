const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]),code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='sos'),expected=[0,1,2,3,4,5,6,7,8,9,8,13,11,1,4,13,15,16,17,18,19,20,21,22,23],counts={},legacy={},idms=new Map();let checks=0;
 assert.equal(help105rows.length,25);assert.equal(help105roles.length,25);assert.deepEqual(help105rows.map(x=>x[2]),expected);
 for(const n of [1,4,5,6])assert.equal(new Set(help105rows.map(x=>x[n])).size,25);
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const pool=pool20(m),bank=book19(m).bank16,rows=bank.filter(q=>q.help105),older=bank.filter(q=>!q.help105),eligible=help105rows.filter(x=>x[0]<=a).length;
  assert.equal(rows.length,eligible,lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.ok(rows.every(q=>appropriate34(m,q,a)));
  assert.ok(rows.every((q,i)=>bank[i]===q));assert.equal(new Set(rows.map(q=>prompt30(m,q))).size,rows.length);assert.equal(new Set(rows.map(q=>q.help105.i)).size,rows.length);
  for(const q of rows){
   const r=q.help105,[min,tag,correct,wrong,line,why,display]=help105rows[r.i],id=identity17(m,q);
   assert.equal(r.tag,tag);assert.equal(r.min,min);assert.ok(min<=a);assert.equal(q.right,help105choice(expected[r.i]));assert.equal(q.voice[0],line);assert.equal(r.why,why);assert.equal(r.display,display);assert.equal(prompt30(m,q),tx9(display));assert.equal(option17(q,q.right)[0],help105roles[correct]);
   assert.equal(q.opts.length,a===4?2:3);assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,q.opts.length);
   assert.equal(wrong.length,2);assert.ok(wrong.every(d=>d!==correct&&d>=0&&d<25));
   for(const v of q.opts){const opt=r.ids.find(j=>v===help105choice(j));assert.notEqual(opt,undefined);assert.equal(option17(q,v)[0],help105roles[opt]);assert.match(v,new RegExp('data-art="'+opt+'"'))}
   if(idms.has(tag))assert.equal(idms.get(tag),id);else idms.set(tag,id);
   checks++
  }
  const used=rows.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);const rest=book19(m).bank16;assert.equal(rest.length,bank.length-used.length);assert.ok(rest.every(q=>!used.includes(identity17(m,q))));
  counts[lang+a]=rows.length;legacy[lang+a]=older.length;
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const used=book19(m).bank16.filter(q=>q.help105).slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';
 assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));assert.equal(book19(m).bank16.filter(q=>q.help105).length,20);
 return {counts,legacy,checks,contextTasks:25,sceneCells:25,roleCells:25,crossLanguageHistory:5,legacyNotCertified:true}
})()`,ctx);console.log('Help105 original context audit',JSON.stringify(r));