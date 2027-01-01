const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook');fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof animal95English==="undefined"?[]:animal95English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof animal95English==='undefined'?[]:animal95English)");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const animal95Match=result.match(/Animal95 English (\\d+) \\/ (\\d+)/);assert.ok(animal95Match&&+animal95Match[1]===+animal95Match[2]&&+animal95Match[1]===await t.evaluate(()=>animal95English.size));assert.match(result,/vehicles 500/);');
