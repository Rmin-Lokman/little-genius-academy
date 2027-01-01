const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof count97English==="undefined"?[]:count97English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof count97English==='undefined'?[]:count97English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.count97){const r=q.count97;check(m,q,'counting-reviewed-fact',count97limited(m.id)&&(+q.right===r.n)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.n)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const count97Match=result.match(/Count97 English (\\d+) \\/ (\\d+)/);assert.ok(count97Match&&+count97Match[1]===+count97Match[2]&&+count97Match[1]===await t.evaluate(()=>count97English.size));assert.match(result,/vehicles 500/);');
