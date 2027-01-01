const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof pay101English==="undefined"?[]:pay101English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof pay101English==='undefined'?[]:pay101English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.pay101){const r=q.pay101;check(m,q,'payment-reviewed-fact',pay101limited(m.id)&&(r.due===pay101sum(r.kind,r.values))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const pay101Match=result.match(/Pay101 English (\\d+) \\/ (\\d+)/);assert.ok(pay101Match&&+pay101Match[1]===+pay101Match[2]&&+pay101Match[1]===await t.evaluate(()=>pay101English.size));assert.match(result,/vehicles 500/);');
