const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const write=(p,s)=>fs.writeFileSync(p,s);
const read=p=>fs.readFileSync(p,'utf8');
const old=read('assets9.js'),priorRelease=old.match(/lga-v11-play06[01234]/)?.[0],release='lga-v11-play065';
assert.ok(priorRelease);
let sw=read('sw.js');assert.ok(sw.includes(priorRelease));
const m=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),prior=JSON.parse(m[1]),oldSizes=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),oldHashes=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of prior){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,oldSizes[p],p);assert.equal(digest(b),oldHashes[p],p)}
execFileSync('python3',['qa/science65-crop.py'],{stdio:'inherit'});
const add=['./science65-data.js','./science65.js','./science65.css','./science65-scenes.webp','./science65-items.webp'],assets=[...add,...prior];
write('assets9.js',old.replace(m[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replaceAll(priorRelease,release));
for(const file of ['index.html','test22.html']){
 const s=read(file),insert=s.includes('<script src="./body64.js"></script>')?'<script src="./body64.js"></script>':s.includes('<script src="./draw63.js"></script>')?'<script src="./draw63.js"></script>':s.includes('<script src="./shape62.js"></script>')?'<script src="./shape62.js"></script>':s.includes('<script src="./colour61.js"></script>')?'<script src="./colour61.js"></script>':'<script src="./young60.js"></script>';
 assert.ok(s.includes(insert));write(file,s.replace('</head>','<link rel="stylesheet" href="./science65.css"></head>').replace(insert,insert+'<script src="./science65-data.js"></script><script src="./science65.js"></script>'));
}
let test=read('test22.js');
const replaceChecked=(s,a,b)=>{assert.ok(s.includes(a),a);return s.replace(a,b)};
test=test.replaceAll('young60limited(m.id,a)','(young60limited(m.id,a)||science65limited(m.id,a))');
assert.equal((test.match(/science65limited\(m.id,a\)/g)||[]).length,3);
test=replaceChecked(test,'!young60English.has(t)','!young60English.has(t)&&!science65English.has(t)');
test=replaceChecked(test,' engine.close();',` let scienceCount=0;for(const phrase of science65English){const r=await engine.speak(phrase),a=await A.decodeAudioData(r.data);if(!a.duration||!a.getChannelData(0).some(v=>Math.abs(v)>.001))throw Error('silent science English '+phrase);scienceCount++}log('Science English '+scienceCount+' / '+science65English.size);\n engine.close();`);
test=replaceChecked(test,'...young60texts()','...young60texts(),...science65texts()');
write('test22.js',test);
sw=sw.replaceAll(priorRelease,release).replace(/play06[01234]/g,'play065').replace(/\/\/ Kampung Bijak release 6[01234][^\n]*/,'// Kampung Bijak release 65');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const p of ['assets9.js','index.html','test22.html','test22.js','science65-data.js','science65.js','science65.css'])saved[p]=read(p);
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
write('sw.js',sw);
console.log('Science65 pack',JSON.stringify({release,assets:assets.length,total:Object.values(sizes).reduce((a,b)=>a+b,0)}));
