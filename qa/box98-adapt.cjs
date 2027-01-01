const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof box98English==="undefined"?[]:box98English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof box98English==='undefined'?[]:box98English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.box98){const r=q.box98;check(m,q,'lunch-reviewed-fact',box98limited(m.id)&&(+q.right===box98answer(r))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const box98Match=result.match(/Box98 English (\\d+) \\/ (\\d+)/);assert.ok(box98Match&&+box98Match[1]===+box98Match[2]&&+box98Match[1]===await t.evaluate(()=>box98English.size));assert.match(result,/vehicles 500/);');
