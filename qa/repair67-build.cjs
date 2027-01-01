const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const read=f=>fs.readFileSync(f,'utf8'),write=(f,s)=>fs.writeFileSync(f,s),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const edit=(s,a,b)=>{assert.ok(s.includes(a),a.slice(0,100));return s.replace(a,b)};
const asset=read('assets9.js'),prior=asset.match(/lga-v11-play06[2456]/)?.[0],release='lga-v11-play067';assert.ok(prior);
let sw=read('sw.js');const items=JSON.parse(asset.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),oldSizes=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),oldHashes=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of items){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,oldSizes[p],p);assert.equal(sha(b),oldHashes[p],p)}
write('assets9.js',asset.replaceAll(prior,release));
let top=read('topik22.js');top=edit(top,"'ح':'ha'","'ح':'ha pedas'");top=edit(top,"'ه':'ha'","'ه':'ha simpul'");write('topik22.js',top);
let test=read('test22.js');test=edit(test,"'Alif','ba','Kemas beg ikut gambar.'","'Alif','ba','ha pedas','ha simpul','Kemas beg ikut gambar.'");write('test22.js',test);
// Current embedded code must be used, even on a browser with an old copy.
sw=sw.replaceAll(prior,release).replace(/play06[2456]/g,'play067').replace(/\/\/ Kampung Bijak release 6[2456][^\n]*/,'// Kampung Bijak release 67');
sw=edit(sw,"if(event.data.compact===true&&event.data.replaceCompact61===true)await pruneCovered61(event.source).catch(()=>null);","if(event.data.compact===true&&event.data.replaceCompact61===true){await pruneEmbedded67(event.source).catch(()=>null);await pruneCovered61(event.source).catch(()=>null);}");
sw+='\n'+read('qa/embedded67-source.js')+'\n';
let b=sw.match(/^const bundled20=(\{[^\n]+\});$/m),bundle=JSON.parse(b[1]);for(const p of ['assets9.js','topik22.js','test22.js'])bundle[p]=read(p);
sw=sw.replace(b[0],'const bundled20='+JSON.stringify(bundle)+';');
const sizes={},hashes={};for(const p of items){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=sha(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
