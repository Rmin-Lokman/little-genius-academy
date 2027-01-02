const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const names=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]).filter(f=>f!=='satu126.js');
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
vm.runInContext(code+`
state=defaults();sharedHistory36=false;
let banks=0,limited=0,least=Infinity,baseTotal=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;store17('mathEnrich34.'+active,false);store17('enrich36.'+active,false);
 for(const m of catalog16.filter(x=>x.min<=a)){
  keep20(m.id,[]);const base=book19(m),pool=pool20(m);
  const eligible=pool.filter(q=>basic36(m,q,a)&&(!mathGames34.has(m.id)||appropriate34(m,q,a)));
  assert.equal(base.total17,eligible.length,m.id+' '+a);
  if(!eligible.length)console.error('EMPTY',lang,a,m.id);
  assert.ok(eligible.length>0,m.id+' '+a+' empty');
  assert.equal(base.bank16.length,eligible.length);
  banks++;baseTotal+=base.total17;least=Math.min(least,base.total17);
  if(eligible.length<pool.length){
   limited++;const q=base.bank16[0],key=identity17(m,q);keep20(m.id,[key]);
   assert.equal(book19(m).bank16.length,eligible.length-1);
   store17('enrich36.'+active,true);store17('mathEnrich34.'+active,true);
   let expanded=book19(m);
   assert.equal(expanded.bank16.length,pool.length-1,m.id+' '+a+' expansion');
   assert.ok(!expanded.bank16.some(q=>identity17(m,q)===key));
   store17('enrich36.'+active,false);store17('mathEnrich34.'+active,false);keep20(m.id,[])
  }
 }
}
console.log('Basic banks',banks,'limited',limited,'cards',baseTotal,'min',least);
const seen36=new Set();let appearances36=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(m=>m.min<=a&&(work23.has(m.id)||m.id==='world:doa'||m.id==='sos'))){
  for(const q of pool20(m).filter(q=>scenes36.has(q.fact20))){
   if(q.kerja93){
    assert.equal(q.kerja93.stable,q.fact20);assert.equal(q.kerja93.stable,kerja93Legacy[q.kerja93.tag]);assert.equal(q.cue,kerja93art(q.kerja93.i));assert.equal(option17(q,q.right)[0],q.kerja93.answer);
   }else{assert.equal(q.art33,q.fact20);assert.ok(q.cue.includes(illustration33(q.fact20)));}
   assert.ok(prompt30(m,q).length>0);
   if(q.job23!==undefined)assert.equal(option17(q,q.right)[0],nm9(JOBS9[q.job23]));
   if(q.positive23!==undefined)assert.equal(option17(q,q.right)[0],'Selamat|Safe');
   seen36.add(q.fact20);appearances36++
  }
 }
}
assert.equal(seen36.size,scenes36.size);
console.log('Verified 3D sheet',seen36.size,'distinct tasks,',appearances36,'appearances');
// Use actual persistent store, verify age and language switches, then another profile.
sharedHistory36=true;state=defaults();p().age=10;
store17('enrich36.'+active,true);store17('mathEnrich34.'+active,true);
let common=0,languageIndependent=0,languageSpecific=0;
for(const m of catalog16){
 state.lang='ms';keep20(m.id,[]);const bm=book19(m),first=bm.bank16.slice(0,500).map(q=>identity17(m,q));keep20(m.id,first);
 state.lang='en';keep20(m.id,[]);const en=book19(m);
 if(language36(m)&&m.cat!=='suku'){languageSpecific++;assert.equal(en.total17,en.bank16.length)}
 else{
  languageIndependent++;const overlap=pool20(m).filter(q=>first.includes(identity17(m,q))).length;
  common+=overlap;assert.equal(en.total17-en.bank16.length,overlap,m.id);
  assert.ok(en.bank16.every(q=>!first.includes(identity17(m,q))))
 }
 state.lang='ms';keep20(m.id,[])
}
console.log('Language sharing',languageIndependent,'games,',common,'matching completed facts,',languageSpecific,'language-specific games');
const sample=catalog16.find(m=>m.id==='numKenal');
state.lang='ms';active=0;let q=book19(sample).bank16[0];keep20(sample.id,[identity17(sample,q)]);
state.lang='en';assert.ok(!book19(sample).bank16.some(z=>identity17(sample,z)===identity17(sample,q)));
active=1;p().age=10;assert.ok(book19(sample).bank16.some(z=>identity17(sample,z)===identity17(sample,q)));
active=0;keep20(sample.id,[]);console.log('Profile isolation OK');
`,ctx);
