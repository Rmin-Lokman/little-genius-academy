const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof sense124English==="undefined"?[]:sense124English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof sense124English==='undefined'?[]:sense124English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.sense124){const r=q.sense124;check(m,q,'new-sensory-reviewed-rule',sense124limited(m.id)&&q.right===q.opts[0]&&option17(q,q.right)[0]===r.answer&&q.right.includes('data-art=\"'+r.i+'\"')&&new Set(q.opts).size===2&&new Set(q.opts.map(x=>option17(q,x).map(tx9).join(' '))).size===q.opts.length,r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const sense124Match=result.match(/Sense124 English (\\d+) \\/ (\\d+)/);assert.ok(sense124Match&&+sense124Match[1]===+sense124Match[2]&&+sense124Match[1]===await t.evaluate(()=>sense124English.size));assert.match(result,/vehicles 500/);');
for(const f of ['qa/sense74-check.cjs','qa/sense86-check.cjs']){
 let s=fs.readFileSync(f,'utf8');if(f.includes('sense74'))s=s.replaceAll('!q.sense86','!q.sense86&&!q.sense124');else s=s.replace('book19(m).bank16,previous','book19(m).bank16.filter(q=>!q.sense124),previous').replace('const remaining=book19(m).bank16;','const remaining=book19(m).bank16.filter(q=>!q.sense124);');fs.writeFileSync(f,s)
}

add('qa/body64-check.cjs','||(q.sense86&&q.sense86.min<=a&&sense86limited(m.id))','||(q.sense86&&q.sense86.min<=a&&sense86limited(m.id))||(q.sense124&&q.sense124.min<=a&&sense124limited(m.id))');
