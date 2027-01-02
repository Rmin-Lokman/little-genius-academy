const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof label133English==="undefined"?[]:label133English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof label133English==='undefined'?[]:label133English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.label133){const r=q.label133;check(m,q,'new-body-location-reviewed-rule',label133limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-part=\"right\"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const label133Match=result.match(/Label133 English (\\d+) \\/ (\\d+)/);assert.ok(label133Match&&+label133Match[1]===+label133Match[2]&&+label133Match[1]===await t.evaluate(()=>label133English.size));assert.match(result,/vehicles 500/);');

add('qa/body64-check.cjs','||(q.body131&&q.body131.min<=a&&body131limited(m.id))','||(q.body131&&q.body131.min<=a&&body131limited(m.id))||(q.label133&&q.label133.min<=a&&label133limited(m.id))');
add('qa/body75-check.cjs','filter(q=>!q.body131),previous=body75oldPool(m)','filter(q=>!q.body131&&!q.label133),previous=body75oldPool(m)');
add('qa/body75-check.cjs','filter(q=>!q.body131);assert.equal(remaining.length','filter(q=>!q.body131&&!q.label133);assert.equal(remaining.length');
add('qa/body131-check.cjs','assert.equal(pool20(other).length,body131oldPool(other).length)','assert.equal(pool20(other).filter(q=>!q.label133).length,body131oldPool(other).length)');
