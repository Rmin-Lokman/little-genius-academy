const fs=require('node:fs'), crypto=require('node:crypto'), assert=require('node:assert/strict');
const sw=fs.readFileSync('sw.js','utf8'),asset=fs.readFileSync('assets9.js','utf8'),release=process.argv[2];
assert.ok(release&&sw.includes(release)&&asset.includes(release)&&!sw.includes('const nativePut37='),'production worker/version');
const items=JSON.parse(sw.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),sizes=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]),app=JSON.parse(asset.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]);
assert.deepEqual(items,app);assert.equal(new Set(items).size,items.length);assert.equal(Object.keys(hashes).length,items.length);assert.equal(Object.keys(sizes).length,items.length);
for(const p of items){assert.ok(p.startsWith('./')&&!p.includes('..'));const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes[p],p);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hashes[p],p)}
console.log(release,'integrity PASS',items.length,'assets',Object.values(sizes).reduce((a,b)=>a+b,0),'bytes');