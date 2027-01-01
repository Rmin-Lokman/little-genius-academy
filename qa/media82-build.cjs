// Resilience release: embed the four original WebP atlases in the service worker.
// The public URLs remain unchanged; the embedded bytes are an exact fallback for
// browsers or networks that prevent a separate image download.
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),write=(p,s)=>fs.writeFileSync(p,s),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const old='lga-v11-play080',next='lga-v11-play082';
let sw=read('sw.js'),assets=read('assets9.js');assert.ok(sw.includes(old)&&assets.includes(old));
const media={};
const sizes0=JSON.parse(sw.match(/^    const sizes=(\{[^\n]+\});$/m)[1]),hashes0=JSON.parse(sw.match(/^    const hashes=(\{[^\n]+\});$/m)[1]);
for(const path of ['foot78-scene.webp','foot78-correct.webp','foot78-wrong.webp','pop80-scene.webp']){
 const bytes=fs.readFileSync(path);assert.equal(bytes.length,sizes0['./'+path]);assert.equal(hash(bytes),hashes0['./'+path]);media[path]=bytes.toString('base64')
}
assets=assets.replaceAll(old,next);write('assets9.js',assets);
sw=sw.replaceAll(old,next).replaceAll('play080','play082').replace(/\/\/ Kampung Bijak release 80[^\n]*/,'// Kampung Bijak release 82 — exact embedded footwear and balloon illustrations');
const hook="function builtIn20(url){";
assert.ok(sw.includes(hook));
sw=sw.replace(hook,`// Exact binary data from release 80, verified against SHA-256 in the build.
const media81=${JSON.stringify(media)},media81memo=new Map();
function media81bytes(k){
 if(media81memo.has(k))return media81memo.get(k);
 const b=media81[k],n=(b.length>>2)*3-(b.endsWith('==')?2:b.endsWith('=')?1:0),out=new Uint8Array(n),alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',codes=new Int16Array(128);codes.fill(-1);for(let i=0;i<64;i++)codes[alphabet.charCodeAt(i)]=i;
 let j=0;for(let i=0;i<b.length;i+=4){const v=(codes[b.charCodeAt(i)]<<18)|(codes[b.charCodeAt(i+1)]<<12)|(Math.max(0,codes[b.charCodeAt(i+2)])<<6)|Math.max(0,codes[b.charCodeAt(i+3)]);out[j++]=(v>>16)&255;if(j<n)out[j++]=(v>>8)&255;if(j<n)out[j++]=v&255}
 media81memo.set(k,out);return out
}
function builtIn20(url){`);
const pathHook=" const k=url.slice(root.length)||'index.html';";
assert.ok(sw.includes(pathHook));
sw=sw.replace(pathHook,pathHook+"\n if(Object.prototype.hasOwnProperty.call(media81,k))return new Response(media81bytes(k),{headers:{'Content-Type':'image/webp','Content-Length':String(media81bytes(k).byteLength)}});");
// Recalculate only the modified assets9.js bytes. All other asset hashes stay exact.
const embedded=sw.match(/^const bundled20=(\{[^\n]+\});$/m),saved=JSON.parse(embedded[1]);saved['assets9.js']=assets;sw=sw.replace(embedded[0],'const bundled20='+JSON.stringify(saved)+';');
sizes0['./assets9.js']=Buffer.byteLength(assets);hashes0['./assets9.js']=hash(Buffer.from(assets));
sw=sw.replace(/^    const sizes=\{[^\n]+\};$/m,'    const sizes='+JSON.stringify(sizes0)+';').replace(/^    const hashes=\{[^\n]+\};$/m,'    const hashes='+JSON.stringify(hashes0)+';');
write('sw.js',sw);console.log('Media82 embedded',Object.entries(media).map(([k,v])=>[k,Buffer.from(v,'base64').length,hash(Buffer.from(v,'base64'))]));
