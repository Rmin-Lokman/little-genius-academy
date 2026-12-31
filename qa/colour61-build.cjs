const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
execFileSync('python3',['qa/colour61-crop.py'],{stdio:'inherit'});
const old=fs.readFileSync('assets9.js','utf8'),match=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),prior=JSON.parse(match[1]),add=['./colour61-data.js','./colour61.js','./colour61.css','./colour61-scenes.webp','./colour61-items.webp'],release='lga-v11-play061',assets=[...add,...prior];
assert.ok(add.every(p=>!prior.includes(p)));assert.ok(old.includes(release)&&old.includes('COMPACT_PRIORITY61'));
fs.writeFileSync('assets9.js',old.replace(match[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';'));
for(const file of ['index.html','test22.html']){
 const s=fs.readFileSync(file,'utf8'),needle='<script src="./young60.js"></script>';assert.ok(s.includes(needle)&&s.includes('</head>'));
 fs.writeFileSync(file,s.replace('</head>','<link rel="stylesheet" href="./colour61.css"></head>').replace(needle,needle+'<script src="./colour61-data.js"></script><script src="./colour61.js"></script>'));
}
fs.copyFileSync('qa/colour61-test22.next.js','test22.js');
let sw=fs.readFileSync('sw.js','utf8');assert.ok(sw.includes(release)&&sw.includes('replaceCompact61'));
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const p of ['assets9.js','index.html','test22.html','test22.js','colour61-data.js','colour61.js','colour61.css'])saved[p]=fs.readFileSync(p,'utf8');
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};
for(const p of assets){const data=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=data.length;hashes[p]=digest(data)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
fs.writeFileSync('sw.js',sw);
const total=assets.reduce((n,p)=>n+sizes[p],0);
assert.ok(total<61*1024*1024,'compact package budget'); // byte count, not physical-device quota certification
const changed=['colour61-scenes.webp','colour61-items.webp','assets9.js','index.html','test22.html','test22.js','sw.js'];
fs.writeFileSync('colour61-build-report.json',JSON.stringify({release,total,assets:assets.length,atlasBytes:sizes['./colour61-scenes.webp']+sizes['./colour61-items.webp'],changed},null,2));
console.log('Combined release 61',JSON.stringify({release,total,assets:assets.length,atlasBytes:sizes['./colour61-scenes.webp']+sizes['./colour61-items.webp']}));
