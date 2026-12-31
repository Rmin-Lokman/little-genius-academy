const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const result=vm.runInContext(code+`
state=defaults();sharedHistory36=false;const out={},idsByLang={};let care=0,sounds=0;
assert.equal(care42rows.length,25);assert.equal(bird42.size,16);
for(const i of [1,2,3])assert.equal(new Set(care42rows.map(r=>r[i])).size,25);
for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
 state.lang=lang;p().age=a;
 for(const m of catalog16.filter(m=>(birdGames42.has(m.id)||m.id==='animal14')&&m.min<=a)){
  const arr=book19(m).bank16,base=pool20(m),qnew=arr.filter(q=>q.care42);
  assert.equal(new Set(arr.map(q=>identity17(m,q))).size,arr.length,m.id+' '+a);
  if(m.id==='animal14'){
   const expected=care42rows.filter(r=>r[0]<=a);assert.equal(qnew.length,expected.length);
   for(const q of qnew){
    const row=expected.find(r=>r[1]===q.care42.tag);assert.ok(row);
    assert.equal(q.care42.art,row[2]);assert.equal(q.care42.min,row[0]);
    assert.equal(prompt30(m,q),tx9(row[3]));assert.equal(q.voice[0],row[3]);
    assert.equal(option17(q,q.right)[0],row[4]);assert.equal(new Set(q.opts).size,3);
    assert.ok(q.cue.includes('care42art'));
    for(const line of [q.voice[0],...q.opts.map(s=>option17(q,s)[0])])assert.ok(bundle23[line.split('|')[1]],line);
    const key=m.id+':'+q.care42.tag;if(lang==='ms')idsByLang[key]=identity17(m,q);else assert.equal(idsByLang[key],identity17(m,q));
    care++
   }
  }else{
   const expected=bird42rows.filter(r=>r[1]<=a||a>=8);
   for(const [id,min] of bird42rows){
    const q=arr.find(q=>q.species22===id||q.fact20==='field:'+id);assert.equal(!!q,a>=min,m.id+' '+id+' '+a);
    if(q)assert.ok(q.fact20==='species:'+id||q.fact20==='field:'+id)
   }
   if(m.id==='faunaBunyi'){
    assert.equal(arr.length,24+(a<8?expected.length:500));
    for(const q of arr){
     assert.ok(q.voice[0].startsWith('♪'));
     const info=hearing42.get(q.right);assert.equal(info.k,q.voice[0].slice(1));
     assert.ok(q.opts.includes(q.right)&&q.opts.length>=2);
     for(const s of q.opts.filter(s=>s!==q.right)){
      const x=hearing42.get(s);assert.ok(x);assert.ok(compatible42(info.k,x.k));
      if(a<8&&wild22.get(x.k)?.img===-2)assert.ok(bird42.get(x.k)?.min<=a,x.k)
     }
     sounds++
    }
   }
  }
  if(lang==='ms'){out[m.id]??={};out[m.id][a]=arr.length}
 }
}
({out,care,sounds,index:audioCare42,ranges:bird42rows.map(([id])=>[id,wild22.get(id).range])})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(result.index)){const bytes=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&offset+size<=bytes&&size>100,line)}
for(const [id,[part,offset,audio,photo]] of result.ranges){
 const buf=fs.readFileSync('nature22/'+String(part).padStart(3,'0')+'.bin');
 assert.ok(offset>=0&&audio>100&&photo>100&&offset+audio+photo<=buf.length,id);
 assert.ok(buf[offset]===255||buf.subarray(offset,offset+3).toString()==='ID3',id+' MP3');
 assert.equal(buf.subarray(offset+audio,offset+audio+4).toString(),'RIFF');
 assert.equal(buf.subarray(offset+audio+8,offset+audio+12).toString(),'WEBP')
}
console.log(JSON.stringify({counts:result.out,careChecks:result.care,soundChecks:result.sounds,actualSpeciesPacks:result.ranges.length,englishClips:Object.keys(result.index).length}));
