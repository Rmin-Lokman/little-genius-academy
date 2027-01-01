const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});

const r=vm.runInContext(code+String.raw`
(()=>{
 const oracle=['Ais','Akar','Ke bawah','Bayang-bayang','Cermin','Anak pokok','Insang','Kumbang kura-kura','Bulu','Mengikut bekas','Takal','Satah condong','Roda dan gandar','Wayar kuprum','Saling menarik','Tali penyambung','Tali lebih tegang','Garam','Hujan','Bumi berputar','Pantulan cahaya Matahari','Panel solar','Kekal kering','Saiz sama','Seimbang'];
 assert.equal(science83rows.length,25);assert.deepEqual(science83rows.map(r=>r[5].split('|')[0]),oracle);
 const originalTags=new Set(science65rows.map(r=>r[3]));assert.ok(science83rows.every(r=>!originalTags.has(r[3])));
 const counts={},ids=new Map(),pictures=new Set(),prompts={ms:new Set(),en:new Set()};
 for(const r of science83rows){const [id,min,i,tag,prompt,answer,wrong,why,rightArt,wrongArt]=r;assert.ok(science83limited(id)&&min>=2&&min<=10);assert.ok(!pictures.has(i)&&i>=0&&i<25);pictures.add(i);assert.notEqual(answer,wrong);assert.ok(rightArt===null||rightArt>=0&&rightArt<75);assert.ok(wrongArt===null||wrongArt>=0&&wrongArt<75);assert.equal(rightArt===null,wrongArt===null);assert.equal(rightArt,i+25);assert.equal(wrongArt,i+50);for(const [j,lang] of ['ms','en'].entries()){const text=prompt.split('|')[j];assert.ok(text&&!prompts[lang].has(text),text);prompts[lang].add(text);for(const v of [answer,wrong,why])assert.ok(v.split('|')[j]);}}
 state=defaults();sharedHistory36=false;
 for(const id of ['science'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  const m=catalog16.find(x=>x.id===id);if(m.min>a)continue;state.lang=lang;p().age=a;keep20(id,[]);const bank=book19(m).bank16,previous=science83oldPool(m);
  const next=bank.filter(q=>q.science83),expected=science83rows.filter(r=>r[0]===id&&r[1]<=a).length;
  assert.equal(next.length,expected,id+lang+a);assert.equal(bank.length,expected+previous.length);if(a===10)assert.equal(previous.length,26);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of next){const r=q.science83;assert.ok(r.min<=a);assert.equal(option17(q,q.right)[0],r.answer);assert.equal(q.opts.length,2);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,2);assert.ok(q.cue.includes('data-art="'+r.i+'"'));const key=id+'/'+r.tag,identity=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),identity);else ids.set(key,identity)}
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));counts[id+'/'+a]={total:bank.length,new:expected};
 }
 return {counts,originalArt:pictures.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Science83 audit',JSON.stringify(r));
