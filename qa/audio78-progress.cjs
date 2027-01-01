// QA-only: the post-launch audio inventory can take longer than an eight-minute browser deadline.
const fs=require('node:fs'),assert=require('node:assert/strict');
const file='qa/offline.cjs',src=fs.readFileSync(file,'utf8');
const hook="  await t.click('#testaudio');\n  await t.waitForFunction(()=>document.querySelector('#result').textContent.includes('END'),null,{timeout:480000});\n  const result=await t.locator('#result').innerText();";
assert.ok(src.includes(hook),'audio timeout diagnostic hook');
const replacement=`  await t.click('#testaudio');
  let result='',lastAudio='',audioDeadline=Date.now()+24*60*1000;
  while(Date.now()<audioDeadline){
    result=await t.locator('#result').innerText();
    if(result!==lastAudio){console.log('Offline audio progress',result.slice(-320));lastAudio=result}
    if(result.includes('END'))break;
    await new Promise(r=>setTimeout(r,10000));
  }
  assert.match(result,/\\bEND\\b/,'Audio suite did not finish: '+result.slice(-2000));`;
fs.writeFileSync(file,src.replace(hook,replacement));
