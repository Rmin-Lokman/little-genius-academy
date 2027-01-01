const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const r=vm.runInContext(code+String.raw`
(()=>{
 const graphs=new Set(),decisions=new Set(),keys=new Set(),tiers={};
 const transform=(n,i,rot,flip)=>{let y=Math.floor(i/n),x=i%n;if(flip)x=n-1-x;for(let j=0;j<rot;j++)[y,x]=[x,n-1-y];return y*n+x};
 const dir=(d,rot,flip)=>(rot+(flip?(4-d)%4:d))%4;
 const mask=(m,rot,flip)=>{let a=0;for(let d=0;d<4;d++)if(m>>d&1)a|=1<<dir(d,rot,flip);return a};
 for(const row of maze69rows){
  const [age,n,s,g,hex,len,fingerprint]=row,m=[...hex].map(v=>parseInt(v,16));assert.equal(m.length,n*n);
  assert.equal(n,age===4?4:age===6?5:6);assert.ok(s!==g&&s>=0&&g>=0&&s<n*n&&g<n*n);
  let edges=0;
  for(let i=0;i<n*n;i++)for(let d=0;d<4;d++)if(m[i]>>d&1){const j=maze69neighbour(n,i,d);assert.ok(j>=0);assert.ok(m[j]>>((d+2)%4)&1);edges++}
  assert.equal(edges,2*(n*n-1));
  const visit=new Set([s]),queue=[s];for(let i=0;i<queue.length;i++)for(let d=0;d<4;d++)if(m[queue[i]]>>d&1){const j=maze69neighbour(n,queue[i],d);if(!visit.has(j)){visit.add(j);queue.push(j)}}assert.equal(visit.size,n*n);
  const route=maze69route(row),steps=maze69steps(n,route);assert.equal(route.length,len+1);assert.equal(route[0],s);assert.equal(route.at(-1),g);assert.ok(len>=({4:4,6:7,8:9}[age])&&len<=({4:9,6:15,8:22}[age]));
  let gkeys=[],dkeys=[];for(let flip=0;flip<2;flip++)for(let rot=0;rot<4;rot++){const mm=[];for(let i=0;i<n*n;i++)mm[transform(n,i,rot,flip)]=mask(m[i],rot,flip);gkeys.push(n+':'+mm.map(x=>x.toString(16)).join('')+':'+transform(n,s,rot,flip)+':'+transform(n,g,rot,flip));
   dkeys.push(route.map((i,j)=>mask(m[i],rot,flip).toString(16)+String(j===steps.length?4:dir(steps[j],rot,flip))).join(''))}
  const k=gkeys.sort()[0],d=dkeys.sort()[0];assert.equal(d,fingerprint);assert.ok(!graphs.has(k));assert.ok(!decisions.has(d));graphs.add(k);decisions.add(d);tiers[age]=(tiers[age]||0)+1
 }
 assert.equal(graphs.size,1500);assert.equal(decisions.size,1500);assert.deepEqual(Object.values(tiers),[500,500,500]);
 state=defaults();sharedHistory36=false;const game=catalog16.find(x=>x.id==='maze'),bankIds=new Map(),counts={};
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){state.lang=lang;p().age=a;keep20(game.id,[]);const bank=book19(game).bank16,expected=a<6?500:a<8?1000:1500;assert.equal(bank.length,expected);assert.equal(new Set(bank.map(q=>identity17(game,q))).size,expected);
  for(const q of bank){const r=q.maze69.row,tag=q.fact20,key=identity17(game,q);assert.equal(q.right,maze69steps(r[1],maze69route(r)).map(d=>maze69arrows[d]).join(''));assert.notEqual(q.opts[1],q.right);assert.ok(r[0]<=a);
   if(bankIds.has(tag))assert.equal(bankIds.get(tag),key);else bankIds.set(tag,key)
  }
  const first=identity17(game,bank[0]);keep20(game.id,[first]);assert.ok(!book19(game).bank16.some(q=>identity17(game,q)===first));counts[lang+a]=expected
 }
 return {graph:graphs.size,distinctDecision:decisions.size,counts,tiers}
})()`,ctx);console.log('Maze69 independent topology, solution, D4 decision, age, bilingual history checks',JSON.stringify(r));
