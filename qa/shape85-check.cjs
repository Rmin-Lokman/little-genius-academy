const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const ctx=vm.createContext({console,assert,localStorage:{getItem(){return null},setItem(){}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});

const r=vm.runInContext(code+String.raw`
(()=>{
 const counts={},ids=new Map(),pictures=new Set(),prompts={ms:new Set(),en:new Set()};
 const lengths=i=>shape85proof[i].map(([x,y],j)=>Math.hypot(x-shape85proof[i][(j+1)%shape85proof[i].length][0],y-shape85proof[i][(j+1)%shape85proof[i].length][1]));const classes=i=>new Set(lengths(i).map(v=>Math.round(v*100))).size;assert.equal(classes(44),2);assert.equal(classes(69),3);assert.equal(classes(45),3);assert.equal(classes(70),1);assert.equal(classes(46),1);assert.ok(classes(71)>1);assert.equal(classes(34),1);const [a,b,c]=shape85proof[43];assert.equal((a[0]-b[0])*(c[0]-b[0])+(a[1]-b[1])*(c[1]-b[1]),0);
 for(const r of shape85rows){const [id,min,i,tag,prompt,answer,wrong,why,rightArt,wrongArt]=r;assert.ok(shape85limited(id)&&min>=2&&min<=10);assert.ok(!pictures.has(i)&&i>=0&&i<25);pictures.add(i);assert.notEqual(answer,wrong);assert.ok(rightArt===null||rightArt>=0&&rightArt<75);assert.ok(wrongArt===null||wrongArt>=0&&wrongArt<75);assert.equal(rightArt===null,wrongArt===null);assert.equal(rightArt,i+25);assert.equal(wrongArt,i+50);for(const [j,lang] of ['ms','en'].entries()){const text=prompt.split('|')[j];assert.ok(text&&!prompts[lang].has(text),text);prompts[lang].add(text);for(const v of [answer,wrong,why])assert.ok(v.split('|')[j]);}}
 state=defaults();sharedHistory36=false;
 for(const id of ['bentukCari'])for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  const m=catalog16.find(x=>x.id===id);if(m.min>a)continue;state.lang=lang;p().age=a;keep20(id,[]);const bank=book19(m).bank16,previous=shape85oldPool(m);
  const next=bank.filter(q=>q.shape85),expected=shape85rows.filter(r=>r[0]===id&&r[1]<=a).length;
  assert.equal(next.length,expected,id+lang+a);assert.equal(bank.length,expected+previous.length);assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of next){const r=q.shape85;assert.ok(r.min<=a);assert.equal(option17(q,q.right)[0],r.answer);assert.equal(q.opts.length,2);assert.equal(new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size,2);assert.ok(q.cue.includes('data-art="'+r.i+'"'));const key=id+'/'+r.tag,identity=identity17(m,q);if(ids.has(key))assert.equal(ids.get(key),identity);else ids.set(key,identity)}
  const used=bank.slice(0,Math.min(5,bank.length)).map(q=>identity17(m,q));keep20(id,used);const remaining=book19(m).bank16;assert.equal(remaining.length,bank.length-used.length);assert.ok(remaining.every(q=>!used.includes(identity17(m,q))));counts[id+'/'+a]={total:bank.length,new:expected};
 }
 return {counts,originalArt:pictures.size,uniquePrompts:{ms:prompts.ms.size,en:prompts.en.size},stableIdentity:ids.size};
})()`,ctx);console.log('Shape85 audit',JSON.stringify(r));
