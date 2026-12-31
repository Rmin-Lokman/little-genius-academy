const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(file,old,next)=>{const s=fs.readFileSync(file,'utf8');assert.ok(s.includes(old),file+' missing hook');fs.writeFileSync(file,s.replace(old,next))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof body64English==="undefined"?[]:body64English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof body64English==='undefined'?[]:body64English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.body64){const row=body64rows.find(r=>r[0]===m.id&&r[3]===q.body64.tag);check(m,q,'body-reviewed-answer',!!row&&q.body64.source===row[2]&&a>=row[1]&&q.voice[0]===row[4]&&option17(q,q.right)[0]===row[5]&&q.body64.why===row[8]&&q.body64.side===row[7],row?.[5])}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./body64-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const sh=result.match(/Body English (\\d+) \\/ (\\d+)/);assert.ok(sh&&+sh[1]===+sh[2]&&+sh[1]===await t.evaluate(()=>body64English.size));assert.match(result,/vehicles 500/);');

add('qa/visual33.cjs',"assert.equal(rows.length,m.id==='sos'?23:25,m.id+' '+a);","const expected=body64games.has(m.id)?body64prior(m).filter(q=>q.art33&&scenes33.has(q.art33)&&body64allowed(m,q,a)).length:m.id==='sos'?23:25;assert.equal(rows.length,expected,m.id+' '+a);");
