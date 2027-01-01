const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play06[7-9]/)?.[0],release='lga-v11-play070';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./memory70-data.js','./memory70.js','./memory70.css'],assets=[...add,...before];
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./memory70.css"></head>').replace(last,last+'<script src="./memory70-data.js"></script><script src="./memory70.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
// Pair matching needs up to sixteen actual flips; preserve other custom limits.
t=t.replace(/for\(let t=0;t<([^;]+)&&!game.testPass;t\+\+\)/,'for(let t=0;t<(m.id==="memory"?20:$1)&&!game.testPass;t++)');
t=t.replace(/for\(let i=0;i<([^;]+)&&!game.testPass;i\+\+\)/,'for(let i=0;i<(m.id==="memory"?20:$1)&&!game.testPass;i++)');
assert.equal((t.match(/m.id==="memory"\?20/g)||[]).length,2);
t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||memory70limited(m.id))');assert.equal((t.match(/memory70limited\(m.id\)/g)||[]).length,3);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.memory70){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!memory70English.has(t)');
t=edit(t,' engine.close();'," let memoryCount=0;for(const phrase of memory70English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent maze English '+phrase);memoryCount++}log('Memory English '+memoryCount+' / '+memory70English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...memory70texts()');write('test22.js',t);
sw=sw.replaceAll(prior,release).replace(/play06[7-9]/g,'play070').replace(/\/\/ Kampung Bijak release 6[7-9][^\n]*/,'// Kampung Bijak release 70');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','memory70-data.js','memory70.js','memory70.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Memory70 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
