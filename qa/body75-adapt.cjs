const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof body75English==="undefined"?[]:body75English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof body75English==='undefined'?[]:body75English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.body75){const r=q.body75;check(m,q,'body-reviewed-fact',body75limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./body75-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const body75Match=result.match(/Body75 English (\\d+) \\/ (\\d+)/);assert.ok(body75Match&&+body75Match[1]===+body75Match[2]&&+body75Match[1]===await t.evaluate(()=>body75English.size));assert.match(result,/vehicles 500/);');

