const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof pair99English==="undefined"?[]:pair99English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof pair99English==='undefined'?[]:pair99English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.pair99){const r=q.pair99;check(m,q,'matching-reviewed-fact',pair99limited(m.id)&&(+q.right===r.n)&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,r.n)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const pair99Match=result.match(/Pair99 English (\\d+) \\/ (\\d+)/);assert.ok(pair99Match&&+pair99Match[1]===+pair99Match[2]&&+pair99Match[1]===await t.evaluate(()=>pair99English.size));assert.match(result,/vehicles 500/);');
