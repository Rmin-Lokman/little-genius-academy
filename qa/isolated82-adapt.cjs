// Keep the same layout assertions, but run the four large suites in fresh
// separate browser processes after installation and origin disconnection.
const fs=require('node:fs'),assert=require('node:assert/strict');
const file='qa/offline.cjs';let s=fs.readFileSync(file,'utf8');
for(const suite of ['jar76','wau77','paint79','pop80','science83','pack84']){
 const line="  await require('./"+suite+"-layout.cjs')(t);\n";
 assert.equal(s.split(line).length,2,suite);
 s=s.replace(line,'');
}
fs.writeFileSync(file,s);
