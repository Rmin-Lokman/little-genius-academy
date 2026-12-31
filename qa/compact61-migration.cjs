const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const code=fs.readFileSync('compact61-worker-source.js','utf8'),scope='https://qa.invalid/lga/',path='./nature22/010.bin',url=new URL(path,scope).href,otherURL=scope+'profile.json';
async function run(mode){
 const correct=new Uint8Array([9,8,7,6]),stale=new Uint8Array([1,2,3,4,5,6,7,8]),profile=new Uint8Array([99]),current='lga-v11-play061',prior='lga-v11-play059';
 const data=new Map([[prior,new Map([[url,new Response(stale)],[otherURL,new Response(profile)]])],[current,new Map()]]);
 const ids=new Map([[url,stale.buffer.slice(0)],['profile-private','safe']]);let fail=mode==='rollback',other=mode==='other',foreign=mode==='foreign';
 const caches={keys:async()=>[...data.keys()],open:async n=>({match:async k=>data.get(n).get(k)?.clone(),delete:async k=>data.get(n).delete(k),put:async(k,v)=>data.get(n).set(k,v.clone())})};
 const ctx=vm.createContext({URL,Response,Uint8Array,Promise,console,CACHE:current,ASSETS:[path],hashes:{[path]:'checked'},compactPaths61:new Set([path]),caches,trusted48:new Set(),
 self:{registration:{scope},clients:{matchAll:async()=>other?[{id:'q',url:scope+'index.html'}]:[]}},
 isPack22:()=>true,mediaOp48:async(k,op,v)=>op==='get'?ids.get(k):op==='delete'?ids.delete(k):(ids.set(k,v),true),
 integrity48:async(p,v)=>p===path&&Buffer.from(v).equals(Buffer.from(correct)),
 local48:async p=>data.get(current).get(url)?.clone(),
 storeAsset48:async(p,r)=>{if(fail||data.get(prior).has(url)||ids.has(url))return 'full';data.get(current).set(url,r.clone());return 'saved'}
 });
 if(mode==='covered')data.get(current).set(url,new Response(correct));
 ctx.source={id:'p',url:foreign?'https://other.invalid/':scope+'index.html'};
 ctx.input=new Response(mode==='invalid'?stale:correct);
 ctx.requestPath=mode==='unknown'?'./profile.json':path;
 const result=await vm.runInContext(code+'\n'+(mode==='covered'?'pruneCovered61(source)':'replaceCompact61(requestPath,input,source)'),ctx);
 assert.ok(data.get(prior).has(otherURL));assert.equal(ids.get('profile-private'),'safe');
 if(mode==='success'){assert.equal(result,'saved');assert.ok(!data.get(prior).has(url));assert.ok(!ids.has(url));assert.deepEqual(Buffer.from(await data.get(current).get(url).arrayBuffer()),Buffer.from(correct))}
 else if(mode==='covered'){assert.equal(result.removed,2);assert.ok(data.get(current).has(url));assert.ok(!data.get(prior).has(url));assert.ok(!ids.has(url))}
 else{assert.equal(result,mode==='invalid'?'invalid':'full');assert.ok(data.get(prior).has(url));assert.ok(ids.has(url));assert.ok(!data.get(current).has(url))}
 return mode
}
(async()=>{for(const mode of ['success','covered','invalid','foreign','other','unknown','rollback'])await run(mode);console.log('Compact migration: verified replacement, safe covered pruning, invalid/foreign/other-window guards, unknown-path refusal, rollback and profile isolation PASS')})().catch(e=>{console.error(e);process.exitCode=1});
