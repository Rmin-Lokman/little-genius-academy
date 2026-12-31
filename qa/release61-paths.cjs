const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sw=fs.readFileSync('sw.js','utf8');assert.ok(sw.includes('lga-v11-play061')&&!sw.includes('const nativePut37='));
const assets=JSON.parse(sw.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),sizes=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes[p],p);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hashes[p],p)}
const reports=['compact61-build-report.json','colour61-build-report.json'],paths=[...new Set([...reports,...reports.flatMap(p=>JSON.parse(fs.readFileSync(p,'utf8')).changed)])].sort();
for(const p of paths){assert.ok(!p.includes('..')&&!p.startsWith('/')&&/^[A-Za-z0-9_./-]+$/.test(p));assert.ok(fs.statSync(p).isFile(),p)}
fs.writeFileSync(process.argv[2]||'release61-paths.txt',paths.join('\n')+'\n');
console.log('Release 61 verified',assets.length,'assets',paths.length,'materialized files',Object.values(sizes).reduce((a,b)=>a+b,0),'bytes');
