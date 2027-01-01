const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof memory70English==="undefined"?[]:memory70English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof memory70English==='undefined'?[]:memory70English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.memory70){const r=q.memory70.row,items=memory70deck(r,q.memory70.i);check(m,q,'memory-pair-layout',m.id==='memory'&&r[0]<=a&&q.right===r[3]&&new Set(items.map(x=>x.p)).size===r[1]*r[2]/2,r[3])}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./memory70-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const memoryMatch=result.match(/Memory English (\\d+) \\/ (\\d+)/);assert.ok(memoryMatch&&+memoryMatch[1]===+memoryMatch[2]&&+memoryMatch[1]===await t.evaluate(()=>memory70English.size));assert.match(result,/vehicles 500/);');
