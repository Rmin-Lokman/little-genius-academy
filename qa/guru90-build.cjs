const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play(?:088|089)/)?.[0],release='lga-v11-play090';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./guru90-index.js','./guru90.js','./guru90.bin'],assets=[...add,...before];assert.equal(new Set(assets).size,assets.length);
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){
 const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);
 write(file,s.replace(last,last+'<script src="./guru90-index.js"></script><script src="./guru90.js"></script>'))
}
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play090').replace(/\/\/ Kampung Bijak release (?:88|89)[^\n]*/,'// Kampung Bijak release 90 — seven local recorded teacher cues');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const mediaMatch=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mediaMatch);
const media=JSON.parse(mediaMatch[1]);assert.ok(!media['guru90.bin']);media['guru90.bin']=fs.readFileSync('guru90.bin').toString('base64');
sw=sw.replace(mediaMatch[0],'const media81='+JSON.stringify(media)+',media81memo=new Map();');
const mime="'Content-Type':'image/webp','Content-Length'";assert.ok(sw.includes(mime));sw=sw.replace(mime,"'Content-Type':k.endsWith('.bin')?'application/octet-stream':'image/webp','Content-Length'");
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','guru90-index.js','guru90.js'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};
for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
console.log('Guru90 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
