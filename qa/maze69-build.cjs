const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play06[5-8]/)?.[0],release='lga-v11-play069';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./maze69-data.js','./maze69.js','./maze69.css'],assets=[...add,...before];
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./maze69.css"></head>').replace(last,last+'<script src="./maze69-data.js"></script><script src="./maze69.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
// The shortest maze route can require up to 22 real moves; do not count a half-complete maze as correct.
t=t.replace(/for\(let t=0;t<(?:\(puzzle68limited\(m.id\)\?20:12\)|12)&&!game.testPass;t\+\+\)/,'for(let t=0;t<(m.id==="maze"?26:'+ (t.includes('puzzle68limited(m.id)?20:12')?'(puzzle68limited(m.id)?20:12)':'12')+')&&!game.testPass;t++)');
t=t.replace(/for\(let i=0;i<(?:\(puzzle68limited\(m.id\)\?20:12\)|12)&&!game.testPass;i\+\+\)/,'for(let i=0;i<(m.id==="maze"?26:'+ (t.includes('puzzle68limited(m.id)?20:12')?'(puzzle68limited(m.id)?20:12)':'12')+')&&!game.testPass;i++)');
assert.equal((t.match(/m.id==="maze"\?26/g)||[]).length,2);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.maze69){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!maze69English.has(t)');
t=edit(t,' engine.close();'," let mazeCount=0;for(const phrase of maze69English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent maze English '+phrase);mazeCount++}log('Maze English '+mazeCount+' / '+maze69English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...maze69texts()');write('test22.js',t);
sw=sw.replaceAll(prior,release).replace(/play06[5-8]/g,'play069').replace(/\/\/ Kampung Bijak release 6[5-8][^\n]*/,'// Kampung Bijak release 69');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','maze69-data.js','maze69.js','maze69.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Maze69 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
