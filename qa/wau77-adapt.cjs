const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof wau77English==="undefined"?[]:wau77English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof wau77English==='undefined'?[]:wau77English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.wau77){const r=q.wau77;check(m,q,'unique-progression',wau77limited(m.id)&&r.min<=a&&option17(q,q.right)[0]===num9(r.answer)&&r.answer===r.sequence[r.gap]&&r.sequence.every((v,i)=>i===0||v-r.sequence[i-1]===(r.down?-r.step:r.step))&&new Set(q.opts.map(v=>option17(q,v).map(tx9).join(' '))).size===q.opts.length,wau77id(r))}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./wau77-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const wau77Match=result.match(/Wau77 English (\\d+) \\/ (\\d+)/);assert.ok(wau77Match&&+wau77Match[1]===+wau77Match[2]&&+wau77Match[1]===await t.evaluate(()=>wau77English.size));assert.match(result,/vehicles 500/);');

