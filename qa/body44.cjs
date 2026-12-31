const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const memory=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
assert.equal(body44names.length,25);assert.equal(body44actions.length,24);
const expectedNames='forehead cheek chin eyebrow eyelash lips teeth tongue gums nostril palm fingers thumb nails wrist knuckles chest back waist hip thigh calf ankle heel toes'.split(' ');
const expectedActions='forehead cheek chin eyebrow eyelash lips teeth tongue palm fingers thumb nails wrist chest back waist hip thigh calf ankle heel toes elbow knee'.split(' ');
assert.deepEqual(body44names.map(r=>r[1]),expectedNames);assert.deepEqual(body44actions.map(r=>r[1]),expectedActions);
const counts={},byLang={},allQ=new Set();let checks=0,old=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const [id,rows] of [['badanKenal',body44names],['badanSentuh',body44actions]]){
  const m=catalog16.find(x=>x.id===id);if(a<m.min)continue;
  keep20(id,[]);store17('enrich36.'+active,false);
  const bank=book19(m).bank16,qs=bank.filter(q=>q.body44),wanted=rows.filter(r=>r[0]<=a);
  assert.equal(qs.length,wanted.length,id+' '+a+' '+lang);
  assert.ok(bank.slice(0,qs.length).every(q=>q.body44));
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  assert.equal(new Set(qs.map(q=>q.voice[0])).size,qs.length);
  for(const q of qs){
   const r=wanted.find(r=>r[1]===q.body44.k);assert.ok(r);
   assert.equal(q.body44.i,r[2]);assert.equal(prompt30(m,q),tx9(r[id==='badanKenal'?4:3]));
   assert.ok(q.cue.includes('body44-'+(id==='badanKenal'?'kenal':'aksi')+'.webp'));
   assert.equal(option17(q,q.right)[0],body44label(r[1]));
   assert.ok(q.opts.length>1&&new Set(q.opts).size===q.opts.length);
   for(const v of [q.voice[0],...q.opts.map(x=>option17(q,x)[0])])assert.ok(bundle23[v.split('|')[1]],v);
   if(q.hot44)assert.equal(q.hot44.target,r[1]);
   const k=q.fact20;if(lang==='ms')byLang[k]=identity17(m,q);else assert.equal(byLang[k],identity17(m,q));
   allQ.add(k);checks++
  }
  if(id==='badanSentuh')for(const q of bank.filter(q=>q.hot44)){
   const h=q.hot44;assert.ok(h.keys.length>=2,q.fact20);assert.equal(q.right,body44ring(h.target));
   for(const k of h.keys){
    const p=h.positions[k];assert.ok(p.every(v=>v>=9&&v<=92));
    for(const y of h.keys.filter(x=>x!==k))assert.ok(Math.hypot(p[0]-h.positions[y][0],p[1]-h.positions[y][1])>=28);
   }
   if(!q.body44){const lab=q.motor27!==undefined?nm9(BODY9[q.motor27]):q.voice[0];assert.equal(option17(q,q.right)[0],lab);old++}
  }
  if(lang==='ms'){counts[id]??={};counts[id][a]=[bank.length,qs.length,bank.filter(q=>q.hot44).length]}
  if(qs.length){
   keep20(id,[identity17(m,qs[0])]);
   assert.ok(!book19(m).bank16.some(q=>identity17(m,q)===identity17(m,qs[0])));
  }
  keep20(id,[])
 }
}
assert.equal(allQ.size,49);
({counts,checks,old,index:audioBody44})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const n=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&offset+size<=n&&size>100,line)}
console.log(JSON.stringify({counts:result.counts,contentChecks:result.checks,legacyHotspotChecks:result.old,englishClips:Object.keys(result.index).length}));
