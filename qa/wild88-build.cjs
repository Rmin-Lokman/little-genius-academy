const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
let assets=read('assets9.js'),sw=read('sw.js'),prior=assets.match(/lga-v11-play(?:084|085|086|087)/)?.[0],release='lga-v11-play088';assert.ok(prior);
const paths=JSON.parse(assets.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of paths){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const priorFlock=read('flock22.js'),rows=JSON.parse(priorFlock.match(/^const flock22=(\[[^\n]+\]);$/m)[1]);
const corrections=new Map([['Q26537',['Burung Kelicap Kunyit','Kunyit Kacat']],['Q795545',['Burung Kelicap Kunyit','Mata Putih Timur']],['Q25402',['Swan putih','Angsa Putih']],['Q27075597',['Jalak suren','Gracupica contra']]]);
assert.equal(rows.length,500);for(const [id,[oldName,nextName]] of corrections){const row=rows.find(x=>x[0]===id);assert.ok(row);assert.equal(row[1],oldName);row[1]=nextName;}
for(const i of [0,1,2])assert.equal(new Set(rows.map(x=>x[i].normalize('NFC').toLowerCase())).size,500);
write('flock22.js','const flock22='+JSON.stringify(rows)+';\n');
write('assets9.js',assets.replaceAll(prior,release));
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play088').replace(/\/\/ Kampung Bijak release (?:84|85|86|87)[^\n]*/,'// Kampung Bijak release 88 — verified animal names and sound packs');
const packed=sw.match(/^const bundled20=(\{[^\n]+\});$/m);assert.ok(packed);const bundle=JSON.parse(packed[1]);for(const p of ['assets9.js','flock22.js'])bundle[p]=read(p);
sw=sw.replace(packed[0],'const bundled20='+JSON.stringify(bundle)+';');const sizes={},hashes={};for(const p of paths){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
console.log('v88 wildlife name change',release,paths.length);