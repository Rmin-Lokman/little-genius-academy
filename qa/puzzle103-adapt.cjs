const fs=require('node:fs'),assert=require('node:assert/strict');
const edit=(p,a,b)=>{let s=fs.readFileSync(p,'utf8');assert.ok(s.includes(a),p+' missing '+a);fs.writeFileSync(p,s.replace(a,b))};
edit('qa/puzzle68-check.cjs','assert.equal(rows.length,25);assert.equal(new Set(rows.map(r=>r[1])).size,25);assert.equal(new Set(rows.map(r=>r[3])).size,25);','const expectedLength=id==="jig"?25+puzzle103rows.length:25;assert.equal(rows.length,expectedLength);assert.equal(new Set(rows.map(r=>r[1])).size,expectedLength);assert.equal(new Set(rows.map(r=>r[3])).size,expectedLength);');
