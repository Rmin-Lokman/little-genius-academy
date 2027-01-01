const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof help105English==="undefined"?[]:help105English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof help105English==='undefined'?[]:help105English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.help105){const r=q.help105;check(m,q,'help-reviewed-context',help105limited(m.id)&&(q.right===help105choice(r.correct))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const help105Match=result.match(/Help105 English (\\d+) \\/ (\\d+)/);assert.ok(help105Match&&+help105Match[1]===+help105Match[2]&&+help105Match[1]===await t.evaluate(()=>help105English.size));assert.match(result,/vehicles 500/);');
