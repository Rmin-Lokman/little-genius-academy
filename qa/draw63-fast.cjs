const pw=require('playwright'), assert=require('node:assert/strict');
(async()=>{const engine=process.argv[2],browser=await pw[engine].launch({headless:true});
 try{const ctx=await browser.newContext({viewport:engine==='webkit'?{width:390,height:844}:{width:820,height:1080},hasTouch:true,isMobile:true});
 await ctx.route('https://**/*',r=>r.abort('internetdisconnected'));const t=await ctx.newPage();
 const errs=[];t.on('pageerror',e=>errs.push(e.message));
 await t.goto('http://127.0.0.1:8124/test22.html');await t.waitForFunction(()=>typeof draw63rows!=='undefined'&&typeof ctx9!=='undefined');
 await require('./draw63-layout.cjs')(t);assert.deepEqual(errs,[]);
 console.log('Draw63 focused pointer and responsive checks PASS');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});