const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(file,old,next)=>{const s=fs.readFileSync(file,'utf8');assert.ok(s.includes(old),file+' missing hook');fs.writeFileSync(file,s.replace(old,next))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof draw63English==="undefined"?[]:draw63English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof draw63English==='undefined'?[]:draw63English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.draw63){const row=draw63rows.find(r=>r.tag===q.draw63.tag);check(m,q,'draw-reviewed-answer',!!row&&m.id==='bentukLukis'&&a>=row.min&&q.voice[0]===row.prompt&&option17(q,q.right)[0]===row.label&&q.draw63.path===row.path,row?.label)}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./draw63-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const dr=result.match(/Draw English (\\d+) \\/ (\\d+)/);assert.ok(dr&&+dr[1]===+dr[2]&&+dr[1]===await t.evaluate(()=>draw63English.size));assert.match(result,/vehicles 500/);');
