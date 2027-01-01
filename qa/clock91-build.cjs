const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=read('assets9.js'),prior=old.match(/lga-v11-play(?:088|089|090)/)?.[0],release='lga-v11-play091';assert.ok(prior);
let sw=read('sw.js');assert.ok(sw.includes(prior));
const cur=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m),before=JSON.parse(cur[1]),sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of before){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,sizes0[p],p);assert.equal(digest(b),hashes0[p],p)}
const add=['./clock91-data.js','./clock91.js','./clock91.css','./clock91-scenes-a.webp','./clock91-scenes-b.webp','./worker-media91.js'],assets=[...add,...before];assert.equal(new Set(assets).size,assets.length);
write('assets9.js',old.replace(cur[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(prior,release));
for(const file of ['index.html','test22.html']){const s=read(file),last=[...s.matchAll(/<script src="\.\/([^"?]+)\.js"><\/script>/g)].at(-1)?.[0];assert.ok(last);write(file,s.replace('</head>','<link rel="stylesheet" href="./clock91.css"></head>').replace(last,last+'<script src="./clock91-data.js"></script><script src="./clock91.js"></script>'))}
const edit=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};let t=read('test22.js');
t=t.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||clock91limited(m.id))');assert.equal((t.match(/clock91limited\(m.id\)/g)||[]).length,3);
const match=t.match(/if\(at>=0[^)\n]*\)\{/);assert.ok(match);t=t.replace(match[0],match[0].replace('){','&&!game.bank16[at]?.clock91){'));
t=edit(t,'!young60English.has(t)','!young60English.has(t)&&!clock91English.has(t)');
t=edit(t,' engine.close();'," let clock91Count=0;for(const phrase of clock91English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent clock English '+phrase);clock91Count++}log('Clock91 English '+clock91Count+' / '+clock91English.size);\n engine.close();");
t=edit(t,'...young60texts()','...young60texts(),...clock91texts()');
const multi="function clock91TestDemo(){let q=game.current17;for(let i=0;i<18&&!game.testPass&&game.current17===q;i++){const el=ctx9.demo()[0];if(!el||!el.isConnected)throw Error('clock demo');el.click()}}\n";
t=edit(t,"function solve(id){",multi+"function solve(id){");
t=edit(t,"if(game.current17?.share47){for(const e of ctx9.demo())","if(game.current17?.clock91?.mode==='set'){clock91TestDemo()}else if(game.current17?.share47){for(const e of ctx9.demo())");
t=edit(t,"if(game.current17?.share47){for(const e of pair)","if(game.current17?.clock91?.mode==='set'){clock91TestDemo()}else if(game.current17?.share47){for(const e of pair)");
write('test22.js',t);
sw=sw.replaceAll(prior,release).replaceAll(prior.slice(8),'play091').replace(/\/\/ Kampung Bijak release (?:88|89|90)[^\n]*/,'// Kampung Bijak release 91 — practical interactive clock');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+\];$/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const mediaMatch=sw.match(/^const media81=(\{[^\n]+\}),media81memo=new Map\(\);$/m);assert.ok(mediaMatch);
const part={};for(const p of ['clock91-scenes-a.webp','clock91-scenes-b.webp'])part[p]=fs.readFileSync(p).toString('base64');
write('worker-media91.js','self.lgaMedia91='+JSON.stringify(part)+';\n');
sw=sw.replace(mediaMatch[0],mediaMatch[0]+'\nif(typeof self.importScripts==="function")self.importScripts("./worker-media91.js");\nif(self.lgaMedia91)Object.assign(media81,self.lgaMedia91);');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);for(const p of ['assets9.js','index.html','test22.html','test22.js','clock91-data.js','clock91.js','clock91.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');write('sw.js',sw);
console.log('Clock91 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0),worker:fs.statSync('sw.js').size,media:fs.statSync('worker-media91.js').size}));
