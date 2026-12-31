const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const local=new Map();const ctx=vm.createContext({console,assert,localStorage:{getItem(k){return local.get(k)||null},setItem(k,v){local.set(k,v)}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;
const oracle={
 buah:['Durian/Epal','Rambutan/Tembikai','Manggis/Pisang','Betik/Kelapa','Pisang/Anggur','Mangga/Strawberi','Epal/Mangga','Oren/Betik','Nanas/Pir','Tembikai/Limau nipis','Kelapa/Plum','Pir/Oren','Anggur/Pic','Strawberi/Delima','Nangka/Kelapa','Jambu batu/Avokado','Belimbing/Epal','Buah naga/Pisang','Limau nipis/Tembikai','Avokado/Strawberi','Kiwi/Nanas','Delima/Oren','Laici/Epal','Kurma/Pir','Markisa/Anggur'],
 sayur:['Lobak merah/Kubis','Brokoli/Kentang','Timun/Lobak merah','Terung/Kubis bunga','Kentang/Timun','Bawang besar merah/Tomato','Sawi bunga/Lobak merah','Cili merah/Kentang','Cendawan butang/Lobak merah','Jagung/Timun','Labu/Brokoli','Kubis/Terung','Kubis bunga/Lobak merah','Kacang pis/Kubis','Daun salad/Jagung','Bendi/Bawang besar merah','Tomato/Brokoli','Peria/Timun','Kacang panjang/Labu','Lada benggala kuning/Cendawan butang','Lobak putih/Lada benggala hijau','Bawang putih/Timun','Halia/Kentang','Bayam hijau/Bit','Akar teratai/Kentang']
};
assert.equal(produce52rows.length,50);
assert.equal(new Set(produce52rows.map(r=>r[3])).size,50);
assert.equal(new Set(produce52rows.map(r=>r[4])).size,50);
const counts={},facts=new Map();let checks=0;
for(const [id,kind] of Object.entries(produce52games)){
 counts[id]={};
 for(const lang of ['ms','en'])for(let a=2;a<=10;a++){
  state.lang=lang;p().age=a;store17('enrich36.'+active,false);
  const m=catalog16.find(x=>x.id===id);assert.ok(m,id);keep20(m.id,[]);
  const bank=book19(m).bank16,qs=bank.filter(q=>q.produce52);
  assert.equal(qs.length,produce52rows.filter(r=>r[0]===kind&&r[1]<=a).length);
  assert.ok(bank.slice(0,qs.length).every(q=>q.produce52));
  assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
  for(const q of qs){
   const info=q.produce52,r=produce52rows.find(r=>r[0]===kind&&r[2]===info.i);
   const labels=q.opts.map(o=>option17(q,o)[0]);
   assert.deepEqual(labels.map(l=>l.split('|')[0]),oracle[kind][info.i].split('/'));
   assert.equal(info.kind,kind);assert.equal(info.tag,r[3]);assert.equal(info.min,r[1]);assert.ok(info.min<=a);
   assert.equal(q.right,q.opts[0]);assert.equal(info.why,r[7]);assert.equal(q.opts.length,2);
   assert.equal(prompt30(m,q),tx9(r[4]));
   for(let j=0;j<2;j++)assert.ok(q.opts[j].includes(kind+'52-'+'ab'[j]+'.webp'));
   for(const l of [q.voice[0],...labels,info.why,prompts16.produce52])assert.ok(bundle23[l.split('|')[1]],l);
   const key=identity17(m,q);if(lang==='ms')facts.set(info.tag,key);else assert.equal(key,facts.get(info.tag));
   checks++;
  }
  if(lang==='ms')counts[id][a]=[bank.length,qs.length];
  if(qs.length){const q=qs[0],key=identity17(m,q);saveCard17({id:m.id,meta16:m},q);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===key));keep20(m.id,[])}
 }
}
assert.equal(facts.size,50);
state.lang='ms';p().age=4;sharedHistory36=true;
for(const id of Object.keys(produce52games)){
 state.lang='ms';keep20(id,[]);const m=catalog16.find(x=>x.id===id),q=book19(m).bank16.find(q=>q.produce52);const key=identity17(m,q);saveCard17({id:m.id,meta16:m},q);
 state.lang='en';keep20(id,[]);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===key));
}
({counts,checks,index:audioProduce52})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(out.index)){const n=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=n,line)}
console.log(JSON.stringify({counts:out.counts,checks:out.checks,englishClips:Object.keys(out.index).length}));
