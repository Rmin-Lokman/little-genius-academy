const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const report=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;
 const m=catalog16.find(x=>x.id==='float');assert.ok(m);assert.equal(m.min,5);
 const ids=new Map(),prompts=[new Set(),new Set()],counts={},pics=new Set(),modes=new Set();
 assert.equal(float89rows.length,25);assert.equal(new Set(float89rows.map(r=>r[3])).size,25);
 for(const [id,min,i,tag,prompt,answer,wrong,why,rightArt,wrongArt,outcome] of float89rows){
  assert.equal(id,m.id);assert.ok(min>=5&&min<=10);assert.equal(rightArt,i+25);assert.equal(wrongArt,i+50);
  assert.ok(i>=0&&i<25&&!pics.has(i));pics.add(i);assert.notEqual(answer,wrong);
  modes.add(outcome);for(const [idx,lang] of ['ms','en'].entries()){const text=prompt.split('|')[idx];assert.ok(text&&!prompts[idx].has(text),text);prompts[idx].add(text);for(const s of [answer,wrong,why])assert.ok(s.split('|')[idx])}
 }
 assert.equal(Object.keys(float89previews).length,7);
 for(const enrich of [false,true])for(const lang of ['ms','en'])for(let a=5;a<=10;a++){
  state.lang=lang;p().age=a;store17('enrich36.'+active,enrich);keep20(m.id,[]);
  const bank=book19(m).bank16,newRows=bank.filter(q=>q.float89),expected=float89rows.filter(r=>r[1]<=a);
  assert.equal(newRows.length,expected.length,lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  if(!enrich||a<9)assert.equal(bank.length,expected.length);
  else assert.ok(bank.every(q=>q.float89||q.type==='tank22'));
  // In the enrichment bank only verified equal-volume mass comparison problems are kept.
  for(const q of bank.filter(q=>!q.float89)){
    assert.match(q.fact20,/^float:\d+\/\d+$/);const [mass,vol]=q.fact20.split(':')[1].split('/').map(Number);
    const correct=option17(q,q.right)[0];assert.equal(correct,mass<vol?'Terapung|Float':'Tenggelam|Sink')
  }
  for(const q of newRows){
   const r=expected.find(x=>x[3]===q.float89.tag);assert.ok(r);assert.equal(q.voice[0],r[4]);assert.equal(prompt30(m,q),tx9(r[4]));assert.equal(option17(q,q.right)[0],r[5]);assert.equal(q.opts.length,2);assert.equal(new Set(q.opts).size,2);assert.ok(q.cue.includes('data-art="'+r[2]+'"'));const key=identity17(m,q);if(ids.has(r[3]))assert.equal(ids.get(r[3]),key);else ids.set(r[3],key)
  }
  const used=bank.slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);const remaining=book19(m).bank16;
  assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));if(lang==='ms')counts[enrich+'/'+a]={original:newRows.length,total:bank.length}
 }
 return {counts,concepts:ids.size,distinctPrompts:prompts.map(s=>s.size),sceneIndices:pics.size,outcomes:[...modes],previewTests:Object.keys(float89previews).length}
})()`,ctx);
console.log('Float89 static audit',JSON.stringify(report));
