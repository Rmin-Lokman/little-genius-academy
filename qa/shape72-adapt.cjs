const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof shape72English==="undefined"?[]:shape72English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof shape72English==='undefined'?[]:shape72English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.shape72){const r=q.shape72;check(m,q,'shape-reviewed-fact',shape72limited(m.id)&&r.min<=a&&q.right.includes('data-shape=\"'+r.answer+'\"')&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./shape72-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const geo72Match=result.match(/Geometry72 English (\\d+) \\/ (\\d+)/);assert.ok(geo72Match&&+geo72Match[1]===+geo72Match[2]&&+geo72Match[1]===await t.evaluate(()=>shape72English.size));assert.match(result,/vehicles 500/);');


// Both old geometry games intentionally replaced by reviewed shape72 banks. Their
// 190 retired layouts are not playable. Verify no obsolete questions remain;
// the replacement has its own complete five-viewport test suite above.
add('qa/offline.cjs','assert.deepEqual(shapesRendered,[190,[]]);',"assert.deepEqual(shapesRendered,[0,[]]);");
add('qa/offline.cjs','Offline 190 new shape question layouts, large targets and audio controls verified','Offline: retired geometry prompts absent; shape72 replacement tested in complete layout suite');
