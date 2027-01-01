const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof paint79English==="undefined"?[]:paint79English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof paint79English==='undefined'?[]:paint79English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.paint79){const r=q.paint79;check(m,q,'unique-paint-recipe',paint79limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===r.n*(r.target==='all'?r.blue+r.white:r.target==='blue'?r.blue:r.white)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,paint79id(r))}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./paint79-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const paint79Match=result.match(/Paint79 English (\\d+) \\/ (\\d+)/);assert.ok(paint79Match&&+paint79Match[1]===+paint79Match[2]&&+paint79Match[1]===await t.evaluate(()=>paint79English.size));assert.match(result,/vehicles 500/);');

