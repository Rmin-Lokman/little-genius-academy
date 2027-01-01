const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof pack84English==="undefined"?[]:pack84English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof pack84English==='undefined'?[]:pack84English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.pack84){const r=q.pack84;check(m,q,'packing-reviewed-fact',pack84limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./pack84-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const pack84Match=result.match(/Pack84 English (\\d+) \\/ (\\d+)/);assert.ok(pack84Match&&+pack84Match[1]===+pack84Match[2]&&+pack84Match[1]===await t.evaluate(()=>pack84English.size));assert.match(result,/vehicles 500/);');

