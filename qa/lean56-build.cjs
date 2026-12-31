// EXPERIMENT ONLY: build a lean install from the fully checked-out repository.
// Never erase original source audio files; only the staged offline manifest changes.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const inventory=JSON.parse(fs.readFileSync('qa/voice56-inventory.json')),selected=JSON.parse(fs.readFileSync('qa/retained56-list.json'));
const root='english56/recordings';fs.mkdirSync(root,{recursive:true});
const books=Buffer.concat(Array.from({length:32},(_,i)=>fs.readFileSync(i>=30?'voice18-'+(i-30)+'.bin':i>=25?'voice17-'+(i-25)+'.bin':i>=23?'voice16-'+(i-23)+'.bin':i>=21?'voice15-'+(i-21)+'.bin':i<18?'read'+i+'.bin':'play'+(i-18)+'.bin')));
const core=fs.readFileSync('voice9-en.bin');let part=0,buffers=[],bytes=0;
const index={},parts=[];
function flush(){if(!bytes)return;const f=root+'/'+part+'.bin';fs.writeFileSync(f,Buffer.concat(buffers));parts.push('./'+f);part++;buffers=[];bytes=0}
for(const [text,origin,...a] of selected){
 let buf,offset,n,d;
 if(origin==='bundle23'){buf=fs.readFileSync('bekal23/'+a[0]+'.bin');[,offset,n]=a;d=Math.round(n/4)}
 else{buf=origin==='core'?core:books;[offset,n,d]=a}
 assert.ok(offset>=0&&n>100&&offset+n<=buf.length,text);assert.ok(!index[text],text);
 if(bytes+n>380000)flush();
 const clip=buf.subarray(offset,offset+n);assert.equal(clip.length,n);
 index[text]=[part,bytes,n,d];buffers.push(clip);bytes+=n;
}
flush();fs.writeFileSync('audioRetained56.js','const retained56='+JSON.stringify(index)+';\n');
const get=p=>fs.readFileSync(p==='./'?'index.html':p.slice(2));
const assetFile=fs.readFileSync('assets9.js','utf8'),match=assetFile.match(/^const OFFLINE_ASSETS=(\[[^\n]+?\]);/m),old=JSON.parse(match[1]);
const retired=new Set(['./voice9-en.bin',...old.filter(x=>/^\.\/(?:read\d+|play\d+|voice1[5-8]-\d+)\.bin$/.test(x)),...Object.values(inventory.bundle23).map(r=>'./bekal23/'+r[0]+'.bin')]);
assert.equal(retired.size,188); // explicitly checked voice-only legacy parts and original core.
for(const p of retired)assert.ok(old.includes(p),p);
const remaining=old.filter(p=>!retired.has(p));
const vehicle=remaining.filter(p=>/^\.\/bekal23\/\d+\.bin$/.test(p));
assert.equal(vehicle.length,19);assert.ok(remaining.some(x=>x.startsWith('./nature22/')));assert.ok(remaining.includes('./guru18.bin'));
const engine=['packed-worker.js','voice54.mjs','adapter.mjs','worker.mjs','model-info.mjs','FLITE-COPYING.txt','PROVENANCE.txt',...fs.readdirSync('english56/model').map(f=>'model/'+f)].map(x=>'./english56/'+x);
const add=['./english56-client.js','./audioRetained56.js',...engine,...parts];
const assets=[...add,...remaining];const release='lga-v11-play056test';
fs.writeFileSync('assets9.js',assetFile.replace(match[0],'const OFFLINE_ASSETS='+JSON.stringify(assets)+';').replace(/lga-v11-play055/g,release));
for(const f of ['index.html','test22.html']){
 let s=fs.readFileSync(f,'utf8');const needle='<script src="./kenderaan55.js"></script>';assert.ok(s.includes(needle));s=s.replace(needle,needle+'<script src="./audioRetained56.js"></script><script src="./english56-client.js"></script>'+(f==='test22.html'?'<script>window.realSay56=say9;</script>':''));fs.writeFileSync(f,s)
}
let sw=fs.readFileSync('sw.js','utf8').replace(/lga-v11-play055/g,release).replace(/play055/g,'play056test').replace(/\/\/ Kampung Bijak release 55/,'// Kampung Bijak release 56 staging');
sw=sw.replace(/^const OFFLINE_ASSETS=\[[^\n]+?\];/m,'const OFFLINE_ASSETS='+JSON.stringify(assets)+';');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const f of ['assets9.js','index.html','test22.html','english56-client.js','audioRetained56.js','kenderaan55.js','kenderaan55.css'])saved[f]=fs.readFileSync(f,'utf8');
for(const f of engine.filter(p=>p.endsWith('.mjs')||p.endsWith('packed-worker.js')))saved[f.slice(2)]=get(f).toString();
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};for(const p of assets){const b=get(p);sizes[p]=b.length;hashes[p]=crypto.createHash('sha256').update(b).digest('hex')}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
fs.writeFileSync('sw.js',sw);
const original=old.reduce((n,p)=>n+get(p).length,0),lean=assets.reduce((n,p)=>n+sizes[p],0);
const report={original,lean,saved:original-lean,retired:retired.size,assets:assets.length,retained:Object.keys(index).length,parts:parts.length,vehicle:vehicle.length};
fs.writeFileSync('lean56-build-report.json',JSON.stringify(report,null,2));console.log(report);assert.ok(lean<84*1024*1024,'package still exceeds budget');
fs.writeFileSync('english56-retired.json',JSON.stringify([...retired],null,2));
