const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof float89English==="undefined"?[]:float89English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof float89English==='undefined'?[]:float89English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.float89){const r=q.float89;check(m,q,'density-applied-fact',float89limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./float89-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const float89Match=result.match(/Float89 English (\\d+) \\/ (\\d+)/);assert.ok(float89Match&&+float89Match[1]===+float89Match[2]&&+float89Match[1]===await t.evaluate(()=>float89English.size));assert.match(result,/vehicles 500/);');
