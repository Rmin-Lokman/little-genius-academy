const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const names=[...html.matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]).filter(f=>f!=='satu126.js');
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
let marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return {innerHTML:"",style:{}}},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
vm.runInContext(code+`
state=defaults();assert.equal(subjects32.size,150);
assert.equal(new Set(atlas32.flatMap(([name,ids])=>ids.map((_,i)=>name+':'+i))).size,150);
const list=catalog16.filter(m=>modes26[m.id]?.startsWith('colour'));
const results=[];let combinations=0,visuals=0;
for(const l of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=l;p().age=a;
 for(const m of list.filter(m=>m.min<=a)){
  const rows=pool20(m),illustrated=rows.filter(q=>q.art32!==undefined);
  if(typeof colour61limited==='function'&&colour61limited(m.id))assert.equal(illustrated.length,0);else if(typeof young60limited==='function'&&young60limited(m.id,a))assert.equal(illustrated.length,young60prior(m).filter(q=>q.art32!==undefined&&young60allowed(m,q,a)).length);else assert.ok(illustrated.length>=145,m.id+' '+a+' '+illustrated.length);
  assert.equal(new Set(illustrated.map(q=>q.art32)).size,illustrated.length);
  assert.equal(new Set(illustrated.map(q=>prompt30(m,q))).size,illustrated.length);
  for(const q of illustrated){
   assert.ok(q.cue.includes(illustration32(q.art32)));
   assert.equal(q.type,a<=5?'sample27':'hue27');
   assert.ok(q.cue.includes('swatch32')===(a<=5));
   assert.equal(option17(q,q.right)[0],nm9(COLOURS9[q.real27[0]]));
  }
  const target=list.find(x=>x.id!==m.id&&x.min<=a);
  if(target){
   const sibling=pool20(target);
   const shared=rows.filter(q=>sibling.some(v=>identity17(target,v)===identity17(m,q)));
   if(shared.length){
    const first=shared.slice(0,35).map(q=>identity17(m,q));
    keep20(target.id,first);keep20(m.id,[]);
    const deck=book19(m).bank16;
    const firstUsed=deck.findIndex(q=>first.includes(identity17(m,q)));
    const sharedCount=deck.filter(q=>first.includes(identity17(m,q))).length;
    assert.equal(firstUsed,deck.length-sharedCount,m.id+' '+a+' '+l+' sister history order');
    assert.equal(sharedCount,first.length,m.id+' '+a+' '+l+' sister history retained');
    assert.ok(deck.slice(firstUsed).every(q=>first.includes(identity17(m,q))));
    keep20(target.id,[]);
   }
  }
  combinations++;visuals+=illustrated.length;
  if(a===2||a===10)results.push([l,a,m.id,illustrated.length,rows.length]);
 }
}
console.log('Visual32',combinations,'banks',visuals,'illustrated card appearances',JSON.stringify(results))
`,ctx);
