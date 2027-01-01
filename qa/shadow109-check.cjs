const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='bayang'),counts={},ids=new Map(),seenArt=new Set();
 assert.equal(m.min,3);assert.equal(shadow109rows.length,50);
 for(let i=0;i<50;i++){const r=shadow109rows[i];assert.equal(r[8],Math.floor(i/25));assert.ok(r.every(v=>v!==''));assert.ok(shadow109art(i).includes('data-object="'+i+'"'));seenArt.add(shadow109art(i))}
 assert.equal(seenArt.size,50);for(const k of [0,2,3,4,5,6,7])assert.equal(new Set(shadow109rows.map(r=>r[k])).size,50,'distinct metadata '+k);let checks=0;
 for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);
  const all=pool20(m),fullBank=book19(m).bank16,pool=all.filter(q=>q.shadow109),bank=fullBank.filter(q=>q.shadow109),prior=shape62rows.filter(r=>r[0]===m.id&&r[1]<=a).length;assert.equal(all.filter(q=>q.shape62).length,prior);assert.equal(fullBank.filter(q=>q.shape62).length,prior);assert.equal(all.length,50+prior);assert.equal(pool.length,50,lang+a);assert.equal(bank.length,50,lang+a);
  assert.equal(new Set(pool.map(q=>identity17(m,q))).size,50);assert.equal(new Set(pool.map(q=>prompt30(m,q))).size,50);assert.equal(new Set(pool.map(q=>q.voice.map(tx9).join(' '))).size,50);
  for(const q of pool){
   const r=q.shadow109,n=a===3?2:a===4?3:4;
   assert.equal(q.right,shadow109art(r.i));assert.equal(q.cue,shadow109art(r.i,true));assert.equal(r.ids[0],r.i);assert.equal(q.opts.length,n);assert.equal(new Set(q.opts).size,n);assert.equal(q.opts.filter(v=>v===q.right).length,1);
   assert.deepEqual(q.opts,r.ids.map(i=>shadow109art(i)));assert.ok(r.ids.every(i=>i>=0&&i<50));assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,n);
   assert.equal(r.tag,shadow109rows[r.i][0]);assert.equal(identity17(m,q),factCode20(q.fact20));const id=identity17(m,q);
   if(ids.has(r.tag))assert.equal(id,ids.get(r.tag));else ids.set(r.tag,id);
   assert.ok(q.voice.every(v=>v&&tx9(v)&&!v.includes('undefined')));checks++
  }
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.filter(q=>q.shadow109).length,45);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=bank.length;
 }
 state.lang='ms';p().age=3;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const used=book19(m).bank16.filter(q=>q.shadow109).slice(0,25).map(q=>identity17(m,q));keep20(m.id,used);
 state.lang='en';assert.equal(book19(m).bank16.filter(q=>q.shadow109).length,25);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,distinctSilhouetteConcepts:50,distinctArtworkCells:50,retainedShadowScience:14,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Shadow109 audit',JSON.stringify(r));
