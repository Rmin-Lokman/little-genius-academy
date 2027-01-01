const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof foot78English==="undefined"?[]:foot78English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof foot78English==='undefined'?[]:foot78English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.foot78){const r=q.foot78;check(m,q,'footwear-reviewed-fact',foot78limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===r.answer&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./foot78-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const foot78Match=result.match(/Foot78 English (\\d+) \\/ (\\d+)/);assert.ok(foot78Match&&+foot78Match[1]===+foot78Match[2]&&+foot78Match[1]===await t.evaluate(()=>foot78English.size));assert.match(result,/vehicles 500/);');

