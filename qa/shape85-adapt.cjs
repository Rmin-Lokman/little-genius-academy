const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof shape85English==="undefined"?[]:shape85English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof shape85English==='undefined'?[]:shape85English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.shape85){const r=q.shape85;check(m,q,'shape-applied-fact',shape85limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./shape85-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const shape85Match=result.match(/Shape85 English (\\d+) \\/ (\\d+)/);assert.ok(shape85Match&&+shape85Match[1]===+shape85Match[2]&&+shape85Match[1]===await t.evaluate(()=>shape85English.size));assert.match(result,/vehicles 500/);');
