const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/([^"]+)"><\/script>/g)].map(v=>v[1]);
const code=files.map(f=>fs.readFileSync(f,'utf8').replace(/if.*currentScript.*init\(\);\s*$/,'')).join('\n;');
const local=new Map();const ctx=vm.createContext({console,assert,localStorage:{getItem(k){return local.get(k)||null},setItem(k,v){local.set(k,v)}},document:{createElement(){return {querySelector(){}}},getElementById(){return null},documentElement:{},addEventListener(){}},setTimeout(){},clearTimeout(){},navigator:{onLine:false},window:{addEventListener(){}},Audio:class{}});
const out=vm.runInContext(code+`
state=defaults();sharedHistory36=false;

const oracle=['Beras/Mi kuning','Roti keping/Biskut kraker','Telur ayam/Tomato','Tauge/Kacang panjang','Daun pandan/Daun salad','Daun pisang/Daun kari','Ikan bilis/Udang kering','Santan/Susu lembu','Kacang hijau/Kacang merah','Kacang tanah/Kacang pis','Tempe/Tauhu','Tauhu/Keju','Ubi kayu/Kentang','Cendol/Mi kuning','Biji sagu/Beras','Udang/Ikan','Keropok lekor/Popia','Kuih ketayap/Kek pandan','Karipap/Donat','Kuih lapis/Seri muka','Gula Melaka/Garam','Kelapa parut/Lobak merah parut','Madu/Minyak masak','Air kosong/Air oren','Tepung beras/Tepung gandum'];
assert.equal(market53rows.length,25);
assert.equal(new Set(market53rows.map(r=>r[2])).size,25);
assert.equal(new Set(market53rows.map(r=>r[3])).size,25);
const counts={},facts=new Map();let checks=0;
const m=catalog16.find(x=>x.id==='makanCari');
for(const lang of ['ms','en'])for(let a=3;a<=10;a++){
 state.lang=lang;p().age=a;store17('enrich36.'+active,false);keep20(m.id,[]);
 const bank=book19(m).bank16,qs=bank.filter(q=>q.market53);
 assert.equal(qs.length,market53rows.filter(r=>r[0]<=a).length);
 assert.ok(bank.slice(0,qs.length).every(q=>q.market53));
 assert.equal(new Set(bank.map(q=>identity17(m,q))).size,bank.length);
 for(const q of qs){
  const info=q.market53,r=market53rows[info.i],labels=q.opts.map(o=>option17(q,o)[0]);
  assert.deepEqual(labels.map(l=>l.split('|')[0]),oracle[info.i].split('/'));
  assert.equal(info.tag,r[2]);assert.equal(info.min,r[0]);assert.ok(info.min<=a);
  assert.equal(q.right,q.opts[0]);assert.equal(info.why,r[6]);assert.equal(q.opts.length,2);
  assert.equal(prompt30(m,q),tx9(r[3]));
  for(let j=0;j<2;j++)assert.ok(q.opts[j].includes('market53-'+'ab'[j]+'.webp'));
  for(const l of [q.voice[0],...labels,info.why,prompts16.market53])assert.ok(bundle23[l.split('|')[1]],l);
  const key=identity17(m,q);if(lang==='ms')facts.set(info.tag,key);else assert.equal(key,facts.get(info.tag));
  checks++;
 }
 if(lang==='ms')counts[a]=[bank.length,qs.length];
 if(qs.length){const q=qs[0],key=identity17(m,q);saveCard17({id:m.id,meta16:m},q);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===key));keep20(m.id,[])}
}
assert.equal(facts.size,25);
state.lang='ms';p().age=4;sharedHistory36=true;
keep20(m.id,[]);const q=book19(m).bank16.find(q=>q.market53);const key=identity17(m,q);saveCard17({id:m.id,meta16:m},q);
state.lang='en';keep20(m.id,[]);assert.ok(!book19(m).bank16.some(x=>identity17(m,x)===key));
({counts,checks,index:audioMarket53})
`,ctx);
for(const [line,[part,offset,size]] of Object.entries(out.index)){const n=fs.statSync('bekal23/'+part+'.bin').size;assert.ok(offset>=0&&size>100&&offset+size<=n,line)}
console.log(JSON.stringify({counts:out.counts,checks:out.checks,englishClips:Object.keys(out.index).length}));
