const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof jar76English==="undefined"?[]:jar76English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof jar76English==='undefined'?[]:jar76English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.jar76){const r=q.jar76;check(m,q,'unique-measurement',jar76limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===(r.op==='fill'?r.y-r.x:r.op==='remove'?r.x-r.y:r.x+r.y)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,jar76id(r))}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./jar76-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const jar76Match=result.match(/Jar76 English (\\d+) \\/ (\\d+)/);assert.ok(jar76Match&&+jar76Match[1]===+jar76Match[2]&&+jar76Match[1]===await t.evaluate(()=>jar76English.size));assert.match(result,/vehicles 500/);');

