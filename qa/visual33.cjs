const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const names=[...html.matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=names.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
let marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return {innerHTML:"",style:{}}},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
vm.runInContext(code+`
state=defaults();assert.equal(scenes33.size,98);
const ids=['kerjaKenal','kerjaCari','kerjaSiapa','kerjaTeka','shift14','world:doa','sos','badanKenal','badanSentuh','badanLabel','bodyPair12'];
const seen=new Set(),newWork=new Set();let total=0,banks=0;
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(x=>ids.includes(x.id)&&x.min<=a)){
  if(typeof work121limited==='function'&&work121limited(m.id)){
   const rows=pool20(m);assert.equal(rows.length,work121rows.filter(r=>r[0]<=a).length,m.id+' '+a);
   assert.equal(new Set(rows.map(q=>prompt30(m,q))).size,rows.length);
   assert.equal(new Set(rows.map(q=>q.work121.i)).size,rows.length);
   for(const q of rows){assert.equal(q.cue,work121art(q.work121.i));assert.equal(option17(q,q.right)[0],q.work121.answer);assert.equal(q.right,q.opts[0]);newWork.add(q.work121.tag)}
   total+=rows.length;banks++;continue
  }
  if(typeof kerja93limited==='function'&&kerja93limited(m.id)){
   const rows=pool20(m).filter(q=>q.kerja93);assert.equal(rows.length,kerja93rows.filter(r=>r[0]<=a).length,m.id+' '+a);
   assert.equal(new Set(rows.map(q=>prompt30(m,q))).size,rows.length);assert.equal(new Set(rows.map(q=>q.kerja93.i)).size,rows.length);
   for(const q of rows){assert.equal(q.cue,kerja93art(q.kerja93.i));assert.equal(option17(q,q.right)[0],q.kerja93.answer)}
   total+=rows.length;banks++;continue
  }
  const rows=pool20(m).filter(q=>q.art33&&scenes33.has(q.art33));
  const expected=body64games.has(m.id)?body64prior(m).filter(q=>q.art33&&scenes33.has(q.art33)&&body64allowed(m,q,a)).length:typeof young60limited==='function'&&young60limited(m.id,a)?young60prior(m).filter(q=>q.art33&&scenes33.has(q.art33)&&young60allowed(m,q,a)).length:m.id==='sos'?23:25;assert.equal(rows.length,expected,m.id+' '+a);
  assert.equal(new Set(rows.map(q=>q.art33)).size,rows.length);
  assert.equal(new Set(rows.map(q=>prompt30(m,q))).size,rows.length);
  for(const q of rows){
   seen.add(q.art33);assert.equal(q.art33,q.fact20);
   assert.ok(q.cue.includes(illustration33(q.fact20)));
   const audio=option17(q,q.right)[0];
   if(q.job23!==undefined)assert.equal(audio,nm9(JOBS9[q.job23]));
   if(q.motor27!==undefined)assert.equal(audio,nm9(BODY9[q.motor27]));
   if(q.positive23!==undefined){
    assert.equal(audio,m.id==='sos'?(q.positive23?'Selamat|Safe':'Bahaya|Unsafe'):(q.positive23?'Adab baik|Good manners':'Perlu ubah|Needs changing'));
   }
  }
  total+=rows.length;banks++;
 }
}
if(typeof work121limited==='function'){assert.deepEqual([...seen].sort(),[...scenes33.keys()].filter(k=>!k.startsWith('work:')).sort());assert.equal(newWork.size,25)}else assert.equal(seen.size,98);
console.log('Visual33',banks,'banks',total,'illustrated card appearances')
`,ctx);
