const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]),code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const marks=new Map(),ctx=vm.createContext({console,assert,localStorage:{getItem:k=>marks.get(k)||null,setItem:(k,v)=>marks.set(k,v)},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{play(){return Promise.resolve()}pause(){}}});
const r=vm.runInContext(code+String.raw`
(()=>{
 state=defaults();sharedHistory36=false;const m=catalog16.find(x=>x.id==='listen15'),expected=['cup','spoon','fork','towel','toothbrush','soap','comb','shoe','umbrella','cap','storybook','pencil','eraser','ruler','scissors','bag','bottle','clock','flashlight','key','basket','bowl','plate','broom','bin','ladle','whisk','colander','oven-mitt','rice-cooker','kettle','mop','dustpan','peg','hanger','hamper','fan','net','seat-belt','helmet','signals','crossing','recycling','watering-can','trowel','magnifier','tape','scale','thermometer','first-aid'],newCounts={},oldCounts={},idms=new Map();let checks=0;
 assert.equal(listen100rows.length,50);assert.deepEqual(listen100rows.map(x=>x[1]),expected);assert.equal(new Set(listen100rows.map(x=>x[2])).size,50);assert.equal(new Set(listen100rows.map(x=>x[3])).size,50);
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;keep20(m.id,[]);const pool=pool20(m),bank=book19(m).bank16,rows=bank.filter(q=>q.listen100),older=bank.filter(q=>!q.listen100),eligible=listen100rows.filter(x=>x[0]<=a).length;
  assert.equal(rows.length,eligible,lang+a);const poolIDs=new Set(pool.map(q=>identity17(m,q)));assert.ok(bank.every(q=>poolIDs.has(identity17(m,q))),lang+a);
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);assert.ok(bank.every(q=>appropriate34(m,q,a)));
  assert.ok(rows.every((q,i)=>bank[i]===q),'Contextual instructions must be first');
  assert.equal(new Set(rows.map(q=>prompt30(m,q))).size,rows.length);assert.equal(new Set(rows.map(q=>q.voice.map(tx9).join(' '))).size,rows.length);
  assert.equal(new Set(rows.map(q=>q.listen100.i)).size,rows.length);
  assert.ok(a>4||older.every(q=>q.type!=='hear21'&&String(q.right).includes('<')));
  for(const q of rows){
   const r=q.listen100,[min,tag,name,line,distractors]=listen100rows[r.i],id=identity17(m,q);
   assert.equal(r.tag,expected[r.i]);assert.equal(r.min,min);assert.ok(min<=a);assert.equal(q.right,listen100choice(r.i));assert.equal(q.voice[0],line);assert.equal(option17(q,q.right)[0],name);
   assert.equal(q.opts.length,a<=3?2:3);assert.equal(new Set(q.opts).size,q.opts.length);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,q.opts.length);
   assert.equal(distractors.length,2);assert.ok(distractors.every(d=>d!==r.i&&d>=0&&d<50));
   for(const v of q.opts){const opt=r.ids.find(j=>v===listen100choice(j));assert.notEqual(opt,undefined);assert.equal(option17(q,v)[0],listen100rows[opt][2]);assert.match(v,new RegExp('data-art="'+opt+'"'))}
   if(idms.has(tag))assert.equal(idms.get(tag),id);else idms.set(tag,id);
   checks++
  }
  const consumed=rows.slice(0,Math.min(5,rows.length)).map(q=>identity17(m,q));keep20(m.id,consumed);const remain=book19(m).bank16;
  assert.equal(remain.length,bank.length-consumed.length);assert.ok(remain.every(q=>!consumed.includes(identity17(m,q))));
  newCounts[lang+a]=rows.length;oldCounts[lang+a]=older.length
 }
 state.lang='ms';p().age=10;keep20(m.id,[]);state.lang='en';keep20(m.id,[]);state.lang='ms';sharedHistory36=true;let used=book19(m).bank16.filter(q=>q.listen100).slice(0,5).map(q=>identity17(m,q));keep20(m.id,used);state.lang='en';assert.equal(book19(m).bank16.filter(q=>q.listen100).length,50,'language learning progress must remain independently tracked');state.lang='ms';assert.equal(book19(m).bank16.filter(q=>q.listen100).length,45);assert.ok(book19(m).bank16.every(q=>!used.includes(identity17(m,q))));
 return {newCounts,oldCounts,checks,distinctContextTasks:50,distinctTargetArt:50,languageHistoryIsolation:5,oldVocabularyNotCertifiedSemantic:true};
})()`,ctx);console.log('Listen100 audit',JSON.stringify(r));
