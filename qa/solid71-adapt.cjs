const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof solid71English==="undefined"?[]:solid71English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof solid71English==='undefined'?[]:solid71English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.solid71){const r=q.solid71;check(m,q,'solid-3d-structure',m.id==='solid'&&r.min<=a&&q.right===solid71shape(r.s)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.s)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./solid71-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const solidMatch=result.match(/Solid English (\\d+) \\/ (\\d+)/);assert.ok(solidMatch&&+solidMatch[1]===+solidMatch[2]&&+solidMatch[1]===await t.evaluate(()=>solid71English.size));assert.match(result,/vehicles 500/);');
