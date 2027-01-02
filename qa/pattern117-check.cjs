const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='pattern'),counts={},ids=new Map(),art=new Set();assert.equal(m.min,4);assert.equal(pattern117rows.length,25);
 // Work out the missing value independently. The first listed option is not used as the oracle.
 function expected(r){
  const a=r.seq,g=a.indexOf(null),s=a.slice(0,g),last=s.at(-1),periods={'alternating-blocks':2,'two-round-one-star':3,'three-fruits':3,'pairs-books':4,'one-layer-two-green':3,'return-ribbon':4,'four-stones':4};
  if(periods[r.tag]){const p=periods[r.tag];for(let i=p;i<s.length;i++)assert.equal(s[i],s[i-p]);return s[g%p]}
  switch(r.tag){
   case 'cups-growing':case 'bowls-shrinking':return last+(s[1]-s[0]);
   case 'clockwise-quarter':return (last+90)%360;
   case 'alternating-turn':for(let i=1;i<s.length;i++)assert.equal((s[i]-s[i-1]+360)%360,i%2?90:180);return (last+(g%2?90:180))%360;
   case 'mirror-craft':return a[a.length-1-g];
   case 'one-more':case 'two-more':case 'one-less':case 'count-by-three':case 'count-by-ten-offset':return last+(s[1]-s[0]);
   case 'interleaved-count':return s[g-2]+1;
   case 'paired-increase':return s[g-1];
   case 'doubling':return last*2;
   case 'halving':return last/2;
   case 'increasing-gaps':return last+(last-s.at(-2))+1;
   case 'square-numbers':return (g+1)**2;
   case 'triangle-numbers':return (g+1)*(g+2)/2;
   case 'sum-prior-two':return last+s.at(-2);
  }throw Error(r.tag)
 }
 for(const key of ['tag','prompt','display','why','i'])assert.equal(new Set(pattern117rows.map(r=>r[key])).size,25,key);
 const last=new Set();for(const r of pattern117rows){
  assert.equal(r.seq.filter(v=>v===null).length,1);assert.equal(expected(r),r.choices[0],r.tag);assert.equal(new Set(r.choices).size,3);assert.equal(r.choices.filter(v=>v===expected(r)).length,1);
  assert.ok([r.prompt,r.display,r.why].every(v=>v.split('|').length===2&&v.split('|').every(Boolean)));
  const pic=pattern117scene(r.i);assert.ok(pic.includes('data-scene="'+r.i+'"'));art.add(pic);last.add(r.tag)
 }assert.equal(art.size,25);
 let checks=0;
 for(const lang of ['ms','en'])for(let a=4;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const pool=pool20(m),bank=book19(m).bank16,rows=pattern117rows.filter(r=>r.min<=a);
  assert.equal(pool.length,rows.length);assert.equal(bank.length,rows.length);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,rows.length);assert.equal(new Set(bank.map(q=>prompt30(m,q))).size,rows.length);
  for(const q of pool){const d=q.pattern117;assert.equal(q.voice[0],d.prompt);assert.equal(q.right,q.opts[0]);assert.ok(q.right.includes('data-value="'+expected(d)+'"'));assert.equal(q.opts.length,3);assert.equal(new Set(q.opts.map(v=>option17(q,v)[0])).size,3);assert.equal(prompt30(m,q),tx9(d.prompt));const key=identity17(m,q);assert.equal(key,factCode20(q.fact20));if(ids.has(d.tag))assert.equal(key,ids.get(d.tag));else ids.set(d.tag,key);checks++}
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));counts[a]=bank.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const bank=book19(m).bank16,used=bank.map(q=>identity17(m,q));assert.equal(used.length,25);keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.length,0);
 return {counts,checks,distinctRuleTasks:25,uniqueScenes:25,crossLanguageHistory:25,goal500:false}
})()`,ctx);console.log('Pattern117 audit',JSON.stringify(r));
