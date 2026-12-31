
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
execFileSync('cwebp',['-q','83','-m','6','-mt','-metadata','none','colour58-atlas-source.png','-o','colour58-atlas.webp'],{stdio:'inherit'});
const old=fs.readFileSync('assets9.js','utf8'),match=old.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),prior=JSON.parse(match[1]),add=['./colour58-data.js','./colour58.js','./colour58.css','./colour58-atlas.webp'],release='lga-v11-play058',assets=[...add,...prior];
assert.ok(add.every(p=>!prior.includes(p)));assert.ok(old.includes('lga-v11-play057'));
fs.writeFileSync('assets9.js',old.replace(match[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replace(/lga-v11-play057/g,release));
for(const f of ['index.html','test22.html']){
 let s=fs.readFileSync(f,'utf8'),needle='<script src="./spatial57.js"></script>';assert.ok(s.includes(needle)&&s.includes('</head>'));
 fs.writeFileSync(f,s.replace('</head>','<link rel="stylesheet" href="./colour58.css"></head>').replace(needle,needle+'<script src="./colour58-data.js"></script><script src="./colour58.js"></script>'))
}
let sw=fs.readFileSync('sw.js','utf8').replace(/lga-v11-play057/g,release).replace(/play057/g,'play058').replace(/\/\/ Kampung Bijak release 57/,'// Kampung Bijak release 58');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const f of ['assets9.js','index.html','test22.html','test22.js','topik22.js','storage50.js','colour58-data.js','colour58.js','colour58.css'])saved[f]=fs.readFileSync(f,'utf8');
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};
for(const p of assets){const data=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=data.length;hashes[p]=crypto.createHash('sha256').update(data).digest('hex')}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
sw+='\n'+fs.readFileSync('rescue58-worker-source.js','utf8');
fs.writeFileSync('sw.js',sw);const n=assets.reduce((s,p)=>s+sizes[p],0);assert.ok(n<79*1024*1024,'offline budget');
fs.writeFileSync('colour58-build-report.json',JSON.stringify({release,assets:assets.length,bytes:n,atlasBytes:sizes['./colour58-atlas.webp']},null,2));
console.log('Colour and recovery pack',n,'bytes',assets.length,'files');
