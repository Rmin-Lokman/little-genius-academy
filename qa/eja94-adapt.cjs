const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof eja94English==="undefined"?[]:eja94English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof eja94English==='undefined'?[]:eja94English)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const eja94Match=result.match(/Eja94 English (\\d+) \\/ (\\d+)/);assert.ok(eja94Match&&+eja94Match[1]===+eja94Match[2]&&+eja94Match[1]===await t.evaluate(()=>eja94English.size));assert.match(result,/vehicles 500/);');
