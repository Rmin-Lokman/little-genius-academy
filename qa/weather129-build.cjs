const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play\d+/)?.[0],release='lga-v11-play129';assert.ok(prior&&prior!==release);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const assets=JSON.parse(old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of assets){if(['./weather96.js','./weather96.css'].includes(p))continue;const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
write('assets9.js',old.replaceAll(prior,release));
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play129').replace(/\/\/ Kampung Bijak release \d+[^\n]*/,'// Kampung Bijak release 129 — equal visual framing for weather choices');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','weather96.js','weather96.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Weather129 pack',assets.length);
