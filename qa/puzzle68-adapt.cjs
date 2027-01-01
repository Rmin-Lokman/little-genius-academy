const fs=require('node:fs'),assert=require('node:assert/strict');
const add=(f,a,b)=>{const s=fs.readFileSync(f,'utf8');assert.ok(s.includes(a),f+' missing hook '+a);fs.writeFileSync(f,s.replace(a,b))};
add('qa/voice56-inventory.cjs','...(typeof young60English==="undefined"?[]:young60English)','...(typeof young60English==="undefined"?[]:young60English),...(typeof puzzle68English==="undefined"?[]:puzzle68English)');
add('qa/answers35.cjs',"...(typeof young60English==='undefined'?[]:young60English)","...(typeof young60English==='undefined'?[]:young60English),...(typeof puzzle68English==='undefined'?[]:puzzle68English)");
add('qa/answers35.cjs','   if(q.young60)',"   if(q.puzzle68){const r=puzzle68rows(m.id)[q.puzzle68.i];check(m,q,'puzzle-reviewed-picture',r[0]<=a&&q.puzzle68.tag===r[1]&&q.voice[0]===r[3]&&option17(q,q.right)[0]===r[2],r[2])}\n   if(q.young60)");
add('qa/offline.cjs',"  await require('./young60-layout.cjs')(t);","  await require('./young60-layout.cjs')(t);\n  await require('./puzzle68-layout.cjs')(t);");
add('qa/offline.cjs','assert.match(result,/vehicles 500/);','const puzzleMatch=result.match(/Puzzle English (\\d+) \\/ (\\d+)/);assert.ok(puzzleMatch&&+puzzleMatch[1]===+puzzleMatch[2]&&+puzzleMatch[1]===await t.evaluate(()=>puzzle68English.size));assert.match(result,/vehicles 500/);');
