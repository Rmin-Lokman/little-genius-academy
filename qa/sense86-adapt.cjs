const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof sense86English==="undefined"?[]:sense86English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof sense86English==='undefined'?[]:sense86English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.sense86){const r=q.sense86;check(m,q,'sense-applied-fact',sense86limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./sense86-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const sense86Match=result.match(/Sense86 English (\\d+) \\/ (\\d+)/);assert.ok(sense86Match&&+sense86Match[1]===+sense86Match[2]&&+sense86Match[1]===await t.evaluate(()=>sense86English.size));assert.match(result,/vehicles 500/);');
