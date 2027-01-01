const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof maze69English==="undefined"?[]:maze69English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof maze69English==='undefined'?[]:maze69English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.maze69){const r=q.maze69.row,p=maze69route(r);check(m,q,'maze-unique-solution',m.id==='maze'&&r[0]<=a&&p.length===r[5]+1&&q.right===maze69steps(r[1],p).map(d=>maze69arrows[d]).join(''),p)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./maze69-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const mazeMatch=result.match(/Maze English (\\d+) \\/ (\\d+)/);assert.ok(mazeMatch&&+mazeMatch[1]===+mazeMatch[2]&&+mazeMatch[1]===await t.evaluate(()=>maze69English.size));assert.match(result,/vehicles 500/);');
