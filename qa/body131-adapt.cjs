const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof body131English==="undefined"?[]:body131English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof body131English==='undefined'?[]:body131English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.body131){const r=q.body131;check(m,q,'new-body-coordination-reviewed-rule',body131limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art=\"'+r.i+'\"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const body131Match=result.match(/Body131 English (\\d+) \\/ (\\d+)/);assert.ok(body131Match&&+body131Match[1]===+body131Match[2]&&+body131Match[1]===await t.evaluate(()=>body131English.size));assert.match(result,/vehicles 500/);');

add('qa/body64-check.cjs','||(q.body75&&q.body75.min<=a&&body75limited(m.id))','||(q.body75&&q.body75.min<=a&&body75limited(m.id))||(q.body131&&q.body131.min<=a&&body131limited(m.id))');
add('qa/body75-check.cjs','const bank=book19(m).bank16,previous=body75oldPool(m);','const bank=book19(m).bank16.filter(q=>!q.body131),previous=body75oldPool(m);');
add('qa/body75-check.cjs','const remaining=book19(m).bank16;','const remaining=book19(m).bank16.filter(q=>!q.body131);');
