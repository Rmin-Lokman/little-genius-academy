const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
(async()=>{
 const created=[],calls=[],pending=[],events={},source=fs.readFileSync('warm92.js','utf8'),c=vm.createContext({quality15:false,document:{hidden:false,addEventListener:(name,fn)=>events[name]=fn},Image:class{constructor(){created.push(this)}decode(){return Promise.resolve()}},OFFLINE_ASSETS:['./pack84-scene.webp','./pack84-correct.webp','./pack84-wrong.webp','./shape85-scene.webp','./shape85-correct.webp','./shape85-wrong.webp','./sense86-scene.webp','./sense86-correct.webp','./sense86-wrong.webp'],warmMenu17:cat=>calls.push(['menu',cat]),begin17:(id,...arg)=>{calls.push(['start',id,...arg]);return id},catalog16:[{id:'pack10',cat:'daily',min:2},{id:'bentukCari',cat:'bentuk',min:2},{id:'sense14',cat:'badan',min:3}],screen:'hub',menu16:'daily',age:()=>2,requestIdleCallback:fn=>pending.push(fn),setTimeout:fn=>pending.push(fn)});
 vm.runInContext(source,c);
 vm.runInContext("warmMenu17('daily')",c);assert.equal(created.length,0);pending.shift()();assert.equal(created.length,3);assert.deepEqual(created.map(img=>img.src),c.OFFLINE_ASSETS.slice(0,3));
 vm.runInContext("warmMenu17('daily')",c);pending.shift()();assert.equal(created.length,3);
 assert.equal(vm.runInContext("begin17('bentukCari',false)",c),'bentukCari');assert.equal(created.length,6);assert.equal(vm.runInContext('warm92Images.length',c),3);
 assert.deepEqual(calls.at(-1),['start','bentukCari',false]);
 vm.runInContext("menu16='badan';warmMenu17('badan')",c);assert.equal(pending.length,0);
 c.age=()=>3;vm.runInContext("warmMenu17('badan')",c);assert.equal(pending.length,1);c.screen='game';pending.shift()();assert.equal(created.length,6);
 c.screen='hub';events.pointerdown({target:{closest:()=>({getAttribute:()=>"begin17('sense14')"})}});assert.equal(created.length,9);
 vm.runInContext("warm92Start('float')",c);assert.equal(created.length,9);
 c.document.hidden=true;vm.runInContext("warm92Start('pack10')",c);assert.equal(created.length,9);
 assert.equal(vm.runInContext('warm92Images.length',c),3);console.log('Warm92: local-only, bounded to three images, age gate, stale task cancellation, no navigation block PASS');
})().catch(e=>{console.error(e);process.exit(1)});
