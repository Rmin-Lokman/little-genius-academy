const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof pop80English==="undefined"?[]:pop80English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof pop80English==='undefined'?[]:pop80English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.pop80){const r=q.pop80;check(m,q,'balloon-colour-fact',pop80limited(m.id)&&(r.replacement||r.min<=a)&&option17(q,q.right)[0]===pop80col[r.answer][0]&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./pop80-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const pop80Match=result.match(/Pop80 English (\\d+) \\/ (\\d+)/);assert.ok(pop80Match&&+pop80Match[1]===+pop80Match[2]&&+pop80Match[1]===await t.evaluate(()=>pop80English.size));assert.match(result,/vehicles 500/);');

