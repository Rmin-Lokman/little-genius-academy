const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(file,old,next)=>{const s=fs.readFileSync(file,'utf8');assert.ok(s.includes(old),file+' missing hook');fs.writeFileSync(file,s.replace(old,next))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof shape62English==="undefined"?[]:shape62English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof shape62English==='undefined'?[]:shape62English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.shape62){const row=shape62rows.find(r=>r[0]===m.id&&r[3]===q.shape62.tag);check(m,q,'shape-reviewed-answer',!!row&&q.shape62.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.shape62.why===row[8]&&q.shape62.side===row[7],row?.[5])}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./shape62-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const sh=result.match(/Shape English (\\d+) \\/ (\\d+)/);assert.ok(sh&&+sh[1]===+sh[2]&&+sh[1]===await t.evaluate(()=>shape62English.size));assert.match(result,/vehicles 500/);');
