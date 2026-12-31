const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
assert.equal(share47rows.length,25);assert.equal(new Set(share47rows.map(r=>r[2])).size,25);assert.equal(new Set(share47rows.map(r=>r[6])).size,25);
const expected=[1,1,2,2,2,2,2,3,3,3,2,2,3,3,3,2,1,1,2,2,2,3,3,3,3],countsByAge={},facts=new Map();let checks=0,movesChecked=0;
for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
 state.lang=lang;p().age=a;const m=catalog16.find(m=>m.id==='share10');
 keep20(m.id,[]);store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);
 const b=book19(m).bank16,newRows=b.filter(q=>q.share47),want=share47rows.filter(r=>r[0]<=a);
 assert.equal(newRows.length,want.length,a+' '+lang);assert.ok(b.slice(0,newRows.length).every(q=>q.share47));
 assert.equal(new Set(b.map(q=>identity17(m,q))).size,b.length);
 for(const q of newRows){
  const r=want.find(v=>v[2]===q.share47.key),[min,i,key,initial,spare,item,prompt]=r;
  const n=initial.slice(),total=initial.reduce((x,y)=>x+y,0)+spare,goal=expected[i];
  assert.equal(total,goal*n.length);assert.equal(q.share47.size,goal);assert.equal(+q.right,goal);
  assert.equal(q.share47.min,min);assert.equal(q.share47.i,i);assert.equal(prompt30(m,q),tx9(prompt));
  assert.equal(key,'repair:'+initial.slice().sort((x,y)=>x-y).join(',')+'+'+spare);
  assert.equal(new Set(q.opts).size,3);assert.ok(!/^[/:]/.test(q.fact20));
  assert.ok(bundle23[prompt.split('|')[1]]);assert.ok(bundle23[item.split('|')[1]]);
  const missing=n.reduce((x,y)=>x+Math.max(0,goal-y),0),excess=n.reduce((x,y)=>x+Math.max(0,y-goal),0);
  assert.equal(missing,spare+excess);assert.ok(missing>0);
  let rsv=spare,step=0;
  while(rsv||n.some(x=>x!==goal)){
   const d=n.findIndex(x=>x<goal);assert.ok(d>=0);
   if(rsv)rsv--;else {const src=n.findIndex(x=>x>goal);assert.ok(src>=0);n[src]--}
   n[d]++;step++;assert.equal(n.reduce((x,y)=>x+y,0)+rsv,total);assert.ok(step<=missing);
  }
  assert.equal(step,missing);movesChecked+=step;checks++;
  const id=identity17(m,q);if(lang==='ms')facts.set(key,id);else assert.equal(facts.get(key),id);
 }
 if(lang==='ms')countsByAge[a]=[b.length,newRows.length];
 if(newRows.length){keep20(m.id,[identity17(m,newRows[0])]);assert.ok(!book19(m).bank16.some(q=>identity17(m,q)===identity17(m,newRows[0])));keep20(m.id,[])}
}
assert.equal(facts.size,25);
({countsByAge,checks,movesChecked,index:audioShare47})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const n=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=n,line)}
console.log(JSON.stringify({counts:result.countsByAge,checks:result.checks,moves:result.movesChecked,englishClips:Object.keys(result.index).length}));
