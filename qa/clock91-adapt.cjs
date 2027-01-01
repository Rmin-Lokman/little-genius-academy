const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook '+a);fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof clock91English==="undefined"?[]:clock91English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof clock91English==='undefined'?[]:clock91English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.clock91){const r=q.clock91;check(m,q,'clock-applied',m.id==='jam'&&r.min<=a&&q.opts.length===2&&new Set(q.opts).size===2&&(r.kind!=='addition'||r.target===(r.start+r.dur)%720),r.tag)}\n   if(q.young60)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const clock91Match=result.match(/Clock91 English (\\d+) \\/ (\\d+)/);assert.ok(clock91Match&&+clock91Match[1]===+clock91Match[2]&&+clock91Match[1]===await t.evaluate(()=>clock91English.size));assert.match(result,/vehicles 500/);');
