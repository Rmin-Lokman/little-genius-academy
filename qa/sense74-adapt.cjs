const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof sense74English==="undefined"?[]:sense74English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof sense74English==='undefined'?[]:sense74English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.sense74){const r=q.sense74;check(m,q,'sense-reviewed-fact',sense74limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./sense74-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const sense74Match=result.match(/Sense74 English (\\d+) \\/ (\\d+)/);assert.ok(sense74Match&&+sense74Match[1]===+sense74Match[2]&&+sense74Match[1]===await t.evaluate(()=>sense74English.size));assert.match(result,/vehicles 500/);');

