const assert=require('node:assert/strict'),crypto=require('node:crypto');
const origin='https://rmin-lokman.github.io',url='https://lga-stars-sync.info399405.chatgpt.site/stars',id=()=>crypto.randomBytes(16).toString('hex');
(async()=>{
 const headers={Origin:origin,'Content-Type':'text/plain'};
 const test=await fetch(url,{method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'},signal:AbortSignal.timeout(15000)});
 console.log('SCORE SERVICE CORS readiness HTTP',test.status,'origin permitted',test.headers.get('access-control-allow-origin')==='*'||test.headers.get('access-control-allow-origin')===origin);
 assert.ok(test.ok,'score service preflight unavailable');assert.ok(['*',origin].includes(test.headers.get('access-control-allow-origin')),'score service CORS not permitted');
 const code=id(),one=id(),two=id();
 const post=async (device,counts,join)=>{
  const r=await fetch(url,{method:'POST',headers,body:JSON.stringify({id:device,code,counts,join}),signal:AbortSignal.timeout(15000)});
  console.log('SYNTHETIC score sync HTTP',r.status);assert.ok(r.ok,'score POST inaccessible');assert.ok(['*',origin].includes(r.headers.get('access-control-allow-origin')),'cross-origin score response not permitted');return r.json()
 };
 const a=await post(one,[1,0,0],false);assert.deepEqual(a.ack,[1,0,0]);assert.deepEqual(a.total,[1,0,0]);
 const b=await post(two,[0,1,0],true);assert.deepEqual(b.ack,[0,1,0]);assert.deepEqual(b.total,[1,1,0]);
 const c=await post(one,[1,0,0],false);assert.deepEqual(c.ack,[1,0,0]);assert.deepEqual(c.total,[1,1,0]);
 console.log('SYNTHETIC separate random family: two devices sync and idempotent retry verified (no personal data)');
})().catch(e=>{console.error(e);process.exitCode=1});
