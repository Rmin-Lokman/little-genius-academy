const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='jig'),counts={},ids=new Map();let checks=0,legacy=0;
 assert.equal(puzzle68life.length,25+puzzle103rows.length);assert.ok(puzzle103rows.length>=45);
 assert.equal(new Set(puzzle103rows.map(r=>r[4]+':'+r[5])).size,puzzle103rows.length);
 assert.ok(!puzzle103rows.some(r=>r[4]===0&&r[5]===1));
 assert.equal(new Set(puzzle68life.map(r=>r[1])).size,puzzle68life.length);
 assert.equal(new Set(puzzle68life.map(r=>r[3])).size,puzzle68life.length);
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const pool=pool20(m),bank=book19(m).bank16,eligible=puzzle103rows.filter(r=>r[0]<=a),newRows=pool.filter(q=>q.puzzle68.i>=25);
  assert.equal(newRows.length,eligible.length);assert.equal(pool.length,puzzle68life.filter(r=>r[0]<=a).length);
  assert.equal(bank.length,pool.length);assert.equal(new Set(pool.map(q=>identity17(m,q))).size,pool.length);
  for(const q of pool){
   const r=q.puzzle68,qr=puzzle68life[r.i];assert.deepEqual([r.min,r.tag,r.label,r.line],qr);
   assert.equal(prompt30(m,q),tx9(qr[3]));assert.equal(option17(q,q.right)[0],qr[2]);assert.ok(r.min<=a);
   const id=identity17(m,q);if(ids.has(r.tag))assert.equal(id,ids.get(r.tag));else ids.set(r.tag,id);
   if(r.i<25){assert.ok(q.cue.includes('puz68-life'));legacy++;continue}
   const record=puzzle103rows[r.i-25];assert.ok(q.cue.includes('puzzle103-'+(record[4]===0?'home':'routines')+'.webp'));
   assert.ok(q.cue.includes('data-atlas-cell="'+record[5]+'"'));
   for(const k of [2,3,4]){
    const coords=new Set();for(let i=0;i<k*k;i++){const v=puzzle68position(r.i,k,i),expected=puzzle103oldPosition(record[5],k,i);assert.deepEqual(v,expected);assert.equal(v.size,500*k);assert.ok(v.x>=0&&v.x<=100&&v.y>=0&&v.y<=100);coords.add(v.x+':'+v.y)}
    assert.equal(coords.size,k*k);
   }
   checks++;
  }
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(m.id,used);assert.equal(book19(m).bank16.length,bank.length-used.length);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
  counts[a]=[bank.length,newRows.length]
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;
 const used=book19(m).bank16.filter(q=>q.puzzle68.i>=25).slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {counts,checks,legacy,distinctNewScenes:puzzle103rows.length,distinctTotalScenes:puzzle68life.length,crossLanguageHistory:5}
})()`,ctx);console.log('Puzzle103 audit',JSON.stringify(r));