const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof blocks73English==="undefined"?[]:blocks73English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof blocks73English==='undefined'?[]:blocks73English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.blocks73){const r=q.blocks73;check(m,q,'connected-shape-fit',blocks73limited(m.id)&&r.min<=a&&q.right.includes('data-model=\"'+r.s+'\"')&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.s)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./blocks73-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const block73Match=result.match(/Blocks73 English (\\d+) \\/ (\\d+)/);assert.ok(block73Match&&+block73Match[1]===+block73Match[2]&&+block73Match[1]===await t.evaluate(()=>blocks73English.size));assert.match(result,/vehicles 500/);');


