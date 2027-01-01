const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
let assets=read('assets9.js'),sw=read('sw.js'),prior=assets.match(/lga-v11-play(?:084|085|086)/)?.[0],release='lga-v11-play087';assert.ok(prior);
const paths=JSON.parse(assets.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of paths){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const before=read('tumbuh36.js'),needle='if(!sharedHistory36||language36(m))return [];';assert.equal(before.split(needle).length,2);
write('tumbuh36.js',before.replace(needle,"// Suku kata is a Malay target even with English-language navigation.\n if(!sharedHistory36||(language36(m)&&m.cat!=='suku'))return [];"));
write('assets9.js',assets.replaceAll(prior,release));
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play087').replace(/\/\/ Kampung Bijak release (?:84|85|86)[^\n]*/,'// Kampung Bijak release 87 — shared Malay syllable history');
const packed=sw.match(/^const bundled20=(\{[^\n]+\});$/m);assert.ok(packed);const bundle=JSON.parse(packed[1]);for(const p of ['assets9.js','tumbuh36.js'])bundle[p]=read(p);
sw=sw.replace(packed[0],'const bundled20='+JSON.stringify(bundle)+';');const sizes={},hashes={};for(const p of paths){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
console.log('v87 history change',release,paths.length);