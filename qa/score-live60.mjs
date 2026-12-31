// Synthetic-only production smoke test. Explicit browser Origin matches the
// deployed cross-origin policy; previous Node test omitted Origin.
import {randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
const origin='https://rmin-lokman.github.io',base='https://lga-stars-sync.info399405.chatgpt.site';
const token=()=>randomBytes(16).toString('hex'),code=token(),a=token(),b=token();
async function post(path,payload){
 const r=await fetch(base+path,{method:'POST',headers:{Origin:origin,'Content-Type':'text/plain'},credentials:'omit',redirect:'manual',body:JSON.stringify(payload),signal:AbortSignal.timeout(18000)});
 console.log('SYNC60',path,r.status,'CORS',r.headers.get('access-control-allow-origin')||'absent');
 if(!r.ok)throw Error(path+' HTTP '+r.status);
 assert.ok([origin,'*'].includes(r.headers.get('access-control-allow-origin')),'CORS origin');
 return r.json();
}
const stars=(id,counts,join=false)=>post('/stars',{id,code,counts,join});
const history=(id,profile,marks={})=>post('/history',{id,code,profile,marks});
try{
 assert.deepEqual((await stars(a,[1,0,1])).total,[1,0,1]);
 assert.deepEqual((await stars(a,[1,0,1])).total,[1,0,1]);
 assert.deepEqual((await stars(b,[0,2,0],true)).total,[1,2,1]);
 assert.deepEqual((await stars(a,[3,0,1])).total,[3,2,1]);
 assert.deepEqual((await stars(b,[0,2,3])).total,[3,2,4]);
 console.log('LIVE STARS PASS: two synthetic devices, all three slots, repeat request, merge, exact CORS');
}catch(e){console.error('LIVE STARS UNVERIFIED:',e.message);process.exitCode=1;}
if(!process.exitCode)try{
 const t1=String.fromCharCode(257,258,256,259),t2=String.fromCharCode(260,261,256,262),k='ms.pack10';
 assert.equal((await history(a,0,{[k]:t1})).marks[k],t1);
 assert.equal((await history(b,0,{[k]:t2})).marks[k],t1+t2);
 assert.equal((await history(a,0,{[k]:t1})).marks[k],t1+t2);
 assert.deepEqual((await history(a,1)).marks,{});
 console.log('LIVE HISTORY PASS: two-device union, deduplication and isolated profile');
}catch(e){console.error('LIVE HISTORY UNVERIFIED:',e.message);process.exitCode=1;}
