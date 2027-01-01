const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof science83English==="undefined"?[]:science83English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof science83English==='undefined'?[]:science83English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.science83){const r=q.science83;check(m,q,'science-reviewed-fact',science83limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./science83-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const science83Match=result.match(/Science83 English (\\d+) \\/ (\\d+)/);assert.ok(science83Match&&+science83Match[1]===+science83Match[2]&&+science83Match[1]===await t.evaluate(()=>science83English.size));assert.match(result,/vehicles 500/);');


add('qa/science65-check.cjs','bank.every(q=>q.science65)','bank.every(q=>q.science65||q.science83)');
