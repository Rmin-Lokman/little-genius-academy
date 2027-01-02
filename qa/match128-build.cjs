const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play(?:109|115|116|117|118|119|120|121|122|123|124|125|127)/)?.[0],release='lga-v11-play128';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./match128-data.js','./match128.js','./match128.css','./match128-cue.webp','./match128-right.webp','./match128-wrong.webp','./match128-correction.webp','./worker-media128.js'],assets=[...add,...before];
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./match128.css"></head>').replace(last,last+'<script src="./match128-data.js"></script><script src="./match128.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||match128limited(m.id))');assert.equal((t.match(/match128limited\(m.id\)/g)||[]).length,3);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.match128){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!match128English.has(t)');
t=edit(t,' engine.close();'," let match128Count=0;for(const phrase of match128English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent matching English '+phrase);match128Count++}log('Match128 English '+match128Count+' / '+match128English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...match128texts()');write('test22.js',t);
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play128').replace(/\/\/ Kampung Bijak release (?:109|115|116|117|118|119|120|121|122|123|124|125|127)[^\n]*/,'// Kampung Bijak release 128 — reviewed colour workshop with new palette and pattern reasoning');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
// Diagnostic script is served under its exact embedded key after the origin is gone.
const fixture=read('test22.html');write('test22.html',fixture.replace(/src="\.\/test22\.js\?[^"\s]+"/,'src="./test22.js"'));
const mediaMatch=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mediaMatch);
const part={};for(const p of ['match128-cue.webp','match128-right.webp','match128-wrong.webp','match128-correction.webp'])part[p]=fs.readFileSync(p).toString('base64');
write('worker-media128.js','self.lgaMedia128='+JSON.stringify(part)+';\n');
sw=sw.replace(mediaMatch[0],mediaMatch[0]+'\nif(typeof self.importScripts==="function")self.importScripts("./worker-media128.js");\nif(self.lgaMedia128)Object.assign(media81,self.lgaMedia128);');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','match128-data.js','match128.js','match128.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Match128 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
