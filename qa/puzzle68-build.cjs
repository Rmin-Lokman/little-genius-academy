const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play06[4-7]/)?.[0],release='lga-v11-play068';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const m=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(m[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
execFileSync('python3',['qa/puzzle68-crop.py'],{stdio:'inherit'});
const add=['./puzzle68-data.js','./puzzle68.js','./puzzle68.css','./puzzle68-animals.webp','./puzzle68-life.webp'],assets=[...add,...before];
write('assets9.js',old.replace(m[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){
 const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);
 write(file,s.replace('</head>','<link rel="stylesheet" href="./puzzle68.css"></head>').replace(last,last+'<script src="./puzzle68-data.js"></script><script src="./puzzle68.js"></script>'))
}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};
let t=read('test22.js');t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||puzzle68limited(m.id))');assert.equal((t.match(/puzzle68limited\(m.id\)/g)||[]).length,3);
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!puzzle68English.has(t)');
t=edit(t,' engine.close();',` let puzCount=0;for(const phrase of puzzle68English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent puzzle English '+phrase);puzCount++}log('Puzzle English '+puzCount+' / '+puzzle68English.size);\n engine.close();`);
t=edit(t,'...young60texts()','...young60texts(),...puzzle68texts()');
const found=t.match(/if\(at>=0(?:&&!game\.bank16\[at\]\?\.draw63)?\)\{/);assert.ok(found);t=t.replace(found[0],found[0].replace('){','&&!game.bank16[at]?.puzzle68){'));
t=edit(t,'for(let t=0;t<12&&!game.testPass;t++)','for(let t=0;t<(puzzle68limited(m.id)?20:12)&&!game.testPass;t++)');
t=edit(t,'for(let i=0;i<12&&!game.testPass;i++)','for(let i=0;i<(puzzle68limited(m.id)?20:12)&&!game.testPass;i++)');write('test22.js',t);
sw=sw.replaceAll(prior,release).replace(/play06[4-7]/g,'play068').replace(/\/\/ Kampung Bijak release 6[4-7][^\n]*/,'// Kampung Bijak release 68');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','puzzle68-data.js','puzzle68.js','puzzle68.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Puzzle68 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
