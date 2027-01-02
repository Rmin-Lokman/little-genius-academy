const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play(?:109|115|116|117|118|119|120|121)/)?.[0],release='lga-v11-play122';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./kitchen122-data.js','./kitchen122.js','./kitchen122.css','./kitchen122-cue.webp','./kitchen122-right.webp','./kitchen122-wrong.webp','./kitchen122-extra.webp','./kitchen122-plate.webp','./worker-media122.js'],assets=[...add,...before];
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./kitchen122.css"></head>').replace(last,last+'<script src="./kitchen122-data.js"></script><script src="./kitchen122.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||kitchen122limited(m.id))');assert.equal((t.match(/kitchen122limited\(m.id\)/g)||[]).length,3);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.kitchen122){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!kitchen122English.has(t)');
t=edit(t,' engine.close();'," let kitchen122Count=0;for(const phrase of kitchen122English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent kitchen English '+phrase);kitchen122Count++}log('Kitchen122 English '+kitchen122Count+' / '+kitchen122English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...kitchen122texts()');
t=t.replace('}else ctx9.demo()[0].click();',"}else if(game.current17?.kitchen122){for(let move=0;move<5&&!game.testPass;move++)ctx9.demo()[0].click();if(!game.testPass)throw Error('kitchen order incomplete')}else ctx9.demo()[0].click();");
write('test22.js',t);
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play122').replace(/\/\/ Kampung Bijak release (?:109|115|116|117|118|119|120|121)[^\n]*/,'// Kampung Bijak release 122 — Malaysian pretend kitchen service and original 3D illustrated orders');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
// Diagnostic script is served under its exact embedded key after the origin is gone.
const fixture=read('test22.html');write('test22.html',fixture.replace(/src="\.\/test22\.js\?[^"\s]+"/,'src="./test22.js"'));
const mediaMatch=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mediaMatch);
const part={};for(const p of ['kitchen122-cue.webp','kitchen122-right.webp','kitchen122-wrong.webp','kitchen122-extra.webp','kitchen122-plate.webp'])part[p]=fs.readFileSync(p).toString('base64');
write('worker-media122.js','self.lgaMedia122='+JSON.stringify(part)+';\n');
sw=sw.replace(mediaMatch[0],mediaMatch[0]+'\nif(typeof self.importScripts==="function")self.importScripts("./worker-media122.js");\nif(self.lgaMedia122)Object.assign(media81,self.lgaMedia122);');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','kitchen122-data.js','kitchen122.js','kitchen122.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);console.log('Kitchen122 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
