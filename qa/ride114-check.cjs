const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='rideAsing'),counts={},ids=new Map(),art=new Set();
 assert.equal(m.min,3);assert.equal(ride114rows.length,25);
 for(const k of ['tag','name','prompt','display','why'])assert.equal(new Set(ride114rows.map(r=>r[k])).size,25,'unique metadata '+k);
 const authority={car:0,bicycle:0,motorcycle:0,'school-bus':0,'commuter-train':0,aeroplane:2,helicopter:2,ferry:1,sampan:1,'fishing-boat':1,ambulance:0,'fire-engine':0,'mixer-truck':0,tractor:0,'dump-truck':0,'cargo-ship':1,sailboat:1,kayak:1,submarine:1,paddleboard:1,glider:2,balloon:2,airship:2,drone:2,'rescue-boat':1};
 assert.equal(Object.keys(authority).length,25);for(const r of ride114rows){assert.ok([r.name,r.prompt,r.display,r.why].every(v=>v.split('|').length===2&&v.split('|').every(Boolean)));assert.equal(r.medium,authority[r.tag]);assert.ok(r.variant>=0&&r.variant<=3)}
 for(let i=0;i<25;i++)art.add(ride114vehicle(i));assert.equal(art.size,25);let checks=0;
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const all=pool20(m),bank=book19(m).bank16,expected=ride114rows.filter(r=>r.min<=a);
  assert.equal(all.length,expected.length);assert.equal(bank.length,expected.length);assert.ok(bank.every(q=>q.ride114&&!q.play28));assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,bank.length);
  for(const q of bank){const d=q.ride114,row=ride114rows[d.i];assert.equal(d.tag,row.tag);assert.equal(d.min,row.min);assert.ok(d.min<=a);assert.equal(q.voice[0],row.prompt);assert.equal(d.why,row.why);assert.equal(d.display,row.display);
   assert.equal(prompt30(m,q),tx9(row.display));assert.equal(q.cue,ride114vehicle(d.i));assert.equal(q.opts.length,a<5?2:3);assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(q.right,q.opts[0]);assert.equal(d.ids[0],row.medium);assert.equal(new Set(d.ids).size,d.ids.length);assert.deepEqual(q.opts.map(v=>option17(q,v)[0]),d.ids.map(k=>ride114labels[k]));assert.ok(q.opts[0].includes(ride114dest(row.medium,d.i)));
   const key=identity17(m,q);assert.equal(key,factCode20(q.fact20));if(ids.has(d.tag))assert.equal(ids.get(d.tag),key);else ids.set(d.tag,key);checks++
  }
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,expected.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));counts[a]=expected.length
 }
 state.lang='ms';p().age=7;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;const used=book19(m).bank16.map(q=>identity17(m,q));assert.equal(used.length,25);keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,0);
 return {counts,checks,distinctVehicleConcepts:25,artCells:25,destinationVariants:10,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Ride114 audit',JSON.stringify(r));