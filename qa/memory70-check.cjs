const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const seen=new Set(),tiers={};
 const signature=(d,h,w)=>{const variants=[];for(const flipY of [0,1])for(const flipX of [0,1])for(const transpose of h===w?[0,1]:[0]){
  const labels=new Map(),next=[];for(let i=0;i<d.length;i++){let y=Math.floor(i/w),x=i%w;if(flipY)y=h-1-y;if(flipX)x=w-1-x;if(transpose)[y,x]=[x,y];const v=d[y*w+x];if(!labels.has(v))labels.set(v,labels.size);next.push(labels.get(v))}variants.push(next.join(''))
 }return variants.sort()[0]};
 for(const r of memory70rows){const [a,h,w,d]=r;assert.equal(d.length,h*w);assert.equal(new Set(d).size,h*w/2);for(const p of new Set(d))assert.equal([...d].filter(x=>x===p).length,2);const key=h+'x'+w+':'+signature(d,h,w);assert.ok(!seen.has(key));seen.add(key);tiers[a]=(tiers[a]||0)+1}
 assert.equal(seen.size,1055);assert.equal(tiers[4],10);assert.equal(tiers[5],45);assert.equal(tiers[6],500);assert.equal(tiers[8],500);
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='memory'),counts={},identity=new Map();
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){state.lang=lang;p().age=a;keep20(m.id,[]);const bank=book19(m).bank16,expected=a===4?10:a===5?55:a<8?555:1055;assert.equal(bank.length,expected);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,expected);
  for(const q of bank){const r=q.memory70.row,items=memory70deck(r,q.memory70.i);assert.equal(q.right,r[3]);assert.equal(new Set(items.map(x=>x.p)).size,r[1]*r[2]/2);assert.notEqual(q.opts[1],q.right);assert.ok(r[0]<=a);if(identity.has(q.fact20))assert.equal(identity.get(q.fact20),identity17(m,q));else identity.set(q.fact20,identity17(m,q))}
  const keys=bank.slice(0,Math.min(500,expected)).map(q=>identity17(m,q));keep20(m.id,keys);const after=book19(m).bank16;assert.equal(after.length,expected-keys.length);assert.ok(after.every(q=>!keys.includes(identity17(m,q))));counts[lang+a]=expected;
 }
 return {canonicalBoards:seen.size,tiers,counts}
})()`,ctx);console.log('Memory70 independent layouts, age and history',JSON.stringify(r));