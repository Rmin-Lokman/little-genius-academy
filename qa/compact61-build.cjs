const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex'),release='lga-v11-play061';
let sw=fs.readFileSync('sw.js','utf8'),assetsJs=fs.readFileSync('assets9.js','utf8');
assert.ok(sw.includes('lga-v11-play059')&&assetsJs.includes('lga-v11-play059'));
const assets=JSON.parse(sw.match(/^const OFFLINE_ASSETS=(\[[^\n]+\]);$/m)[1]),old=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),oldHashes=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));assert.equal(b.length,old[p],p);assert.equal(digest(b),oldHashes[p],p)}
fs.mkdirSync('.compact61',{recursive:true});fs.writeFileSync('.compact61/manifest.json',JSON.stringify(old));
execFileSync('python3',['qa/compact61-media.py','--source','.','--out','.compact61/out','--manifest','.compact61/manifest.json'],{stdio:'inherit',env:{...process.env,OPENBLAS_NUM_THREADS:'1',OMP_NUM_THREADS:'1'}});
const report=JSON.parse(fs.readFileSync('.compact61/out/compact61-report.json','utf8')),changed=[];
for(const p of report.touched){assert.ok(assets.includes('./'+p),p);const b=fs.readFileSync(path.join('.compact61/out',p));if(digest(b)===oldHashes['./'+p])continue;fs.writeFileSync(p,b);changed.push(p)}
// Compress each unchanged licensed Malay model part losslessly; the same full ONNX SHA is verified on-device.
let modelBefore=0,modelAfter=0;
for(let i=0;i<22;i++){const p='yati/model22/'+String(i).padStart(2,'0')+'.bin',raw=fs.readFileSync(p),newBytes=zlib.gzipSync(raw,{level:9});assert.ok(zlib.gunzipSync(newBytes).equals(raw));modelBefore+=raw.length;modelAfter+=newBytes.length;fs.writeFileSync(p,newBytes);changed.push(p)}
let voice=fs.readFileSync('yati/yati.js','utf8');
assert.ok(voice.includes("const part=await bytes('./model22/'"));voice="import {gunzipSync} from './fflate56.mjs';\n"+voice.replace("const part=await bytes('./model22/'+String(n+i).padStart(2,'0')+'.bin');","const encoded=await bytes('./model22/'+String(n+i).padStart(2,'0')+'.bin');\n   const part=gunzipSync(new Uint8Array(encoded));");
fs.writeFileSync('yati/yati.js',voice);changed.push('yati/yati.js');
let cours=fs.readFileSync('cours23.js','utf8');const c=cours.match(/^Object\.assign\(bundled20,(\{[^\n]+\})\);\s*$/);assert.ok(c);const external=JSON.parse(c[1]);assert.ok(external['angkut23.js']);external['angkut23.js']=fs.readFileSync('angkut23.js','utf8');fs.writeFileSync('cours23.js','Object.assign(bundled20,'+JSON.stringify(external)+');\n');changed.push('cours23.js');
const priority=changed.filter(p=>/\.(bin|webp)$/.test(p)).map(p=>'./'+p);
fs.writeFileSync('assets9.js',assetsJs.replace(/lga-v11-play059/g,release)+'\nconst COMPACT_PRIORITY61='+JSON.stringify(priority)+';\n');changed.push('assets9.js');
let client=fs.readFileSync('topik22.js','utf8');
assert.ok(client.includes('let gaps=await unavailable21();')&&client.includes('repairOffline48:gaps.slice(i,i+3)'));
client=client.replace('let gaps=await unavailable21();','const priority61=new Set(COMPACT_PRIORITY61),order61=xs=>xs.sort((a,b)=>Number(priority61.has(b))-Number(priority61.has(a)));\n  let gaps=order61(await unavailable21());')
 .replaceAll('gaps=await unavailable21();','gaps=order61(await unavailable21());').replace('repairOffline48:[],compact:true','repairOffline48:[],compact:true,replaceCompact61:true').replace('repairOffline48:gaps.slice(i,i+3)','repairOffline48:gaps.slice(i,i+3),replaceCompact61:true');
fs.writeFileSync('topik22.js',client);changed.push('topik22.js');
let storage=fs.readFileSync('storage50.js','utf8');
storage=storage.replace('fail suara Inggeris versi lama yang tidak digunakan boleh dibuang.','fail suara atau media versi lama yang telah diganti dan disahkan boleh dibuang.').replace('obsolete English audio from earlier versions may be removed.','obsolete audio or media with verified replacements may be removed.');
fs.writeFileSync('storage50.js',storage);changed.push('storage50.js');
sw=sw.replace(/lga-v11-play059/g,release).replace(/play059/g,'play061').replace(/\/\/ Kampung Bijak release 59/,'// Kampung Bijak release 61 compact prototype');
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);
for(const p of ['assets9.js','local22.js','flock22.js','yati/yati.js','topik22.js','storage50.js']){assert.ok(saved[p]);saved[p]=fs.readFileSync(p,'utf8')}
sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
const sizes={},hashes={};
for(const p of assets){const b=fs.readFileSync(p==='./'?'index.html':p.slice(2));sizes[p]=b.length;hashes[p]=digest(b)}
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes)+';');
assert.ok(sw.includes('async function repairAsset48(path)')&&sw.includes("result=await storeAsset48(path,r);")&&sw.includes("await repairAsset48(p).catch"));
sw=sw.replace('async function repairAsset48(path){','async function repairAsset48(path,source){')
 .replace('result=await storeAsset48(path,r);','const candidate=source&&compactPaths61.has(path)?r.clone():null;\n   result=await storeAsset48(path,r);\n   if(candidate&&(result===\'full\'||result===\'storage\'))result=await replaceCompact61(path,candidate,source);')
 .replace("if(result==='saved'||result==='full'||result==='storage')return result","if(result==='saved'||result==='local'||result==='full'||result==='storage')return result")
 .replace("await repairAsset48(p).catch","await repairAsset48(p,event.data.replaceCompact61===true?event.source:null).catch")
 .replace("const compacted=event.data.compact===true?await compact48().catch(()=>null):null;","const compacted=event.data.compact===true?await compact48().catch(()=>null):null;\n  if(event.data.compact===true&&event.data.replaceCompact61===true)await pruneCovered61(event.source).catch(()=>null);");
sw+='\nconst compactPaths61=new Set('+JSON.stringify(priority)+');\n'+fs.readFileSync('compact61-worker-source.js','utf8');
fs.writeFileSync('sw.js',sw);changed.push('sw.js');
const before=Object.values(old).reduce((a,b)=>a+b,0),after=Object.values(sizes).reduce((a,b)=>a+b,0);
fs.writeFileSync('compact61-build-report.json',JSON.stringify({release,before,after,saved:before-after,assetCount:assets.length,modelBefore,modelAfter,counts:report.counts,bytes:report.bytes,changed},null,2));
console.log('Compact media summary',JSON.stringify({before,after,saved:before-after,assetCount:assets.length,modelBefore,modelAfter,counts:report.counts,bytes:report.bytes}));
