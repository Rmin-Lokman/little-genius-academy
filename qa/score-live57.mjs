// External integration smoke test using a synthetic family only.
// No names, real family code, device identifier or other personal data.
import {randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
const url='https://lga-stars-sync.info399405.chatgpt.site/stars',token=()=>randomBytes(16).toString('hex');
const code=token(),a=token(),b=token();
async function send(id,counts,join=false){
 const response=await fetch(url,{method:'POST',headers:{'Content-Type':'text/plain'},credentials:'omit',body:JSON.stringify({id,code,counts,join}),signal:AbortSignal.timeout(15000)});
 if(!response.ok)throw Error('Score endpoint HTTP '+response.status);
 const body=await response.json();assert.ok(Array.isArray(body.ack)&&Array.isArray(body.total),'Invalid score response');return body
}
try{
 assert.deepEqual((await send(a,[1,0,0])).total,[1,0,0]);
 assert.deepEqual((await send(a,[1,0,0])).total,[1,0,0]);
 assert.deepEqual((await send(b,[0,2,0],true)).total,[1,2,0]);
 assert.deepEqual((await send(a,[3,0,0])).total,[3,2,0]);
 console.log('LIVE SCORE SYNC PASS: two synthetic devices, rejoin, idempotency and monotone totals');
}catch(e){console.error('LIVE SCORE SYNC UNVERIFIED:',e.message);process.exitCode=1}
