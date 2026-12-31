// Staging-only reproducible build. The illustration's 25 cell boundaries were
// checked visually; three inaccurate scenes are deliberately excluded from data.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
execFileSync('cwebp',['-q','83','-m','6','-mt','-metadata','none','spatial57-atlas-source.png','-o','spatial57-atlas.webp'],{stdio:'inherit'});
const assetsFile=fs.readFileSync('assets9.js','utf8'),match=assetsFile.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),old=JSON.parse(match[1]);
const add=['./spatial57-data.js','./spatial57.js','./spatial57.css','./spatial57-atlas.webp'];
assert.ok(add.every(p=>!old.includes(p)));
const assets=[...add,...old],release='lga-v11-play057';
fs.writeFileSync('assets9.js',assetsFile.replace(match[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replace(/lga-v11-play056/g,release));
for(const f of ['index.html','test22.html']){
 let s=fs.readFileSync(f,'utf8'),needle='<script src="./english56-client.js"></script>';
 assert.ok(s.includes(needle)&&s.includes('</head>'));
 s=s.replace('</head>','<link rel="stylesheet" href="./spatial57.css"></head>').replace(needle,needle+'<script src="./spatial57-data.js"></script><script src="./spatial57.js"></script>');
 fs.writeFileSync(f,s)
}
let sw=fs.readFileSync('sw.js','utf8').replace(/lga-v11-play056/g,release).replace(/play056/g,'play057').replace(/\/\/ Kampung Bijak release 56/,'// Kampung Bijak release 57');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const f of ['assets9.js','index.html','test22.html','test22.js','spatial57-data.js','spatial57.js','spatial57.css'])saved[f]=fs.readFileSync(f,'utf8');
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};
for(const p of assets){const data=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=data.length;hashes[p]=crypto.createHash('sha256').update(data).digest('hex')}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
fs.writeFileSync('sw.js',sw);
const n=assets.reduce((s,p)=>s+sizes[p],0);
assert.ok(n<79*1024*1024,'offline budget');
fs.writeFileSync('spatial57-build-report.json',JSON.stringify({release,assets:assets.length,bytes:n,atlasBytes:sizes['./spatial57-atlas.webp']},null,2));
console.log('New spatial pack',n,'bytes',assets.length,'files');
