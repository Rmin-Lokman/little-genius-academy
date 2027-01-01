const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const counts={},cross=new Map();let checked=0;
for(const id of ['jig','faunaCantum']){
 const m=catalog16.find(x=>x.id===id),rows=puzzle68rows(id);
 const expectedLength=id==="jig"?25+puzzle103rows.length:25;assert.equal(rows.length,expectedLength);assert.equal(new Set(rows.map(r=>r[1])).size,expectedLength);assert.equal(new Set(rows.map(r=>r[3])).size,expectedLength);
 for(const lang of ['ms','en'])for(let a=m.min;a<=10;a++){
  state.lang=lang;p().age=a;keep20(id,[]);const bank=book19(m).bank16,expected=rows.filter(r=>r[0]<=a);
  assert.equal(bank.length,expected.length,id+lang+a);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of bank){const r=q.puzzle68,key=identity17(m,q),tag=id+':'+r.tag;assert.equal(r.line,rows[r.i][3]);assert.equal(r.label,rows[r.i][2]);assert.equal(q.voice[0],r.line);assert.equal(prompt30(m,q),tx9(r.line));assert.equal(option17(q,q.right)[0],r.label);assert.ok(r.min<=a);if(cross.has(tag))assert.equal(cross.get(tag),key);else cross.set(tag,key);
   for(const k of [2,3,4]){const coords=new Set();for(let i=0;i<k*k;i++){let v=puzzle68position(r.i,k,i);assert.equal(v.size,500*k);assert.ok(v.x>=0&&v.x<=100&&v.y>=0&&v.y<=100);coords.add(v.x+':'+v.y)}assert.equal(coords.size,k*k)}
   checked++
  }
  counts[id+' '+lang+a]=bank.length;
  const used=bank[0];keep20(id,[identity17(m,used)]);assert.ok(!book19(m).bank16.some(q=>identity17(m,q)===identity17(m,used)))
 }
}
({checked,counts,uniquePictures:cross.size,english:puzzle68English.size})`,ctx);
console.log('Puzzle68',JSON.stringify(result));
