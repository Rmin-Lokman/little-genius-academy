const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play(?:081|083)/)?.[0],release='lga-v11-play084';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./pack84-data.js','./pack84.js','./pack84.css','./pack84-scene.webp','./pack84-correct.webp','./pack84-wrong.webp'],assets=[...add,...before];
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./pack84.css"></head>').replace(last,last+'<script src="./pack84-data.js"></script><script src="./pack84.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||pack84limited(m.id))');assert.equal((t.match(/pack84limited\(m.id\)/g)||[]).length,3);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.pack84){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!pack84English.has(t)');
t=edit(t,' engine.close();'," let pack84Count=0;for(const phrase of pack84English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent shape English '+phrase);pack84Count++}log('Pack84 English '+pack84Count+' / '+pack84English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...pack84texts()');write('test22.js',t);
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play084').replace(/\/\/ Kampung Bijak release (?:81|83)[^\n]*/,'// Kampung Bijak release 84 — original daily-life packing tasks');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
// Diagnostic script is served under its exact embedded key after the origin is gone.
const fixture=read('test22.html');write('test22.html',fixture.replace(/src="\.\/test22\.js\?[^"\s]+"/,'src="./test22.js"'));
const mediaMatch=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mediaMatch,'binary fallback missing');const media=JSON.parse(mediaMatch[1]);for(const p of ['pack84-scene.webp','pack84-correct.webp','pack84-wrong.webp']){assert.ok(!media[p]);media[p]=fs.readFileSync(p).toString('base64')}sw=sw.replace(mediaMatch[0],'const media81='+JSON.stringify(media)+',media81memo=new Map();');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','pack84-data.js','pack84.js','pack84.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Pack84 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));

