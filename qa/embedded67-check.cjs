const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const scope='https://qa.invalid/lga/',correct=new Uint8Array([2,3,4]),wrong=new Uint8Array([1,1,1]),p='./app.js',q='./bad.js',u=new URL(p,scope).href,v=new URL(q,scope).href,foreign=scope+'profile.json',current='lga-v11-play067';
async function trial(other){
 const data=new Map([[current,new Map([[u,new Response(correct)],[v,new Response(wrong)],[foreign,new Response(wrong)]])],['lga-v11-play064',new Map([[u,new Response(wrong)]])],['unrelated',new Map([[u,new Response(wrong)]])]]);
 const ids=new Map([[u,{bytes:wrong.buffer.slice(0)}],['profile-private','safe']]);
 const caches={keys:async()=>[...data.keys()],delete:async n=>data.delete(n),open:async n=>{const m=data.get(n);return {keys:async()=>[...m.keys()].map(url=>({url})),match:async k=>m.get(k.url||k)?.clone(),delete:async k=>m.delete(k.url||k)}}};
 const ctx=vm.createContext({URL,Response,Uint8Array,Promise,console,CACHE:current,ASSETS:[p,q],hashes:{[p]:'good',[q]:'bad'},caches,compactSerial61:f=>f(),compactClient61:async()=>!other,self:{registration:{scope}},builtIn20:url=>new Response(url===u?correct:wrong),integrity48:async(p,b)=>p==='./app.js'&&Buffer.from(b).equals(Buffer.from(correct)),isPack22:()=>false,mediaOp48:async(k,op)=>op==='get'?ids.get(k):ids.delete(k)});
 const r=await vm.runInContext(fs.readFileSync('qa/embedded67-source.js','utf8')+'\npruneEmbedded67({id:"p"})',ctx);
 assert.ok(data.get(current).has(foreign));assert.ok(data.get(current).has(v));assert.ok(data.get('unrelated').has(u));assert.equal(ids.get('profile-private'),'safe');
 if(other){assert.equal(r.removed,0);assert.ok(data.get(current).has(u));assert.ok(ids.has(u))}
 else{assert.equal(r.removed,3);assert.equal(r.freed,9);assert.ok(!data.get(current).has(u));assert.ok(!data.has('lga-v11-play064'));assert.ok(!ids.has(u))}
}
(async()=>{await trial(false);await trial(true);console.log('Embedded67 verified cache compaction and unrelated/profile/other-window isolation PASS')})().catch(e=>{console.error(e);process.exitCode=1});
