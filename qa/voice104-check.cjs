const assert=require('node:assert/strict'),{voice104session,voice104recoverable,voice104stats}=require('../voice104.js');
(async()=>{
 let opened=0,closed=0,cleared=0,calls=[];
 const create=async()=>{const n=++opened;return {closed:false,close(){closed++;this.closed=true},async speak(s){calls.push([n,s]);if(n===1)throw Error('28750488');return {text:s}}}};
 const voice=await voice104session(create,{release:()=>cleared++,pause:async()=>{}});
 const results=await Promise.all([voice.speak('Tahniah!'),voice.speak('Good job!')]);assert.deepEqual(results,[{text:'Tahniah!'},{text:'Good job!'}]);assert.deepEqual(calls,[[1,'Tahniah!'],[2,'Tahniah!'],[2,'Good job!']]);assert.equal(closed,1);assert.equal(cleared,1);voice.close();assert.equal(closed,2);await assert.rejects(voice.speak('no'),/closed/);
 let deterministic=0;const wrong=await voice104session(async()=>({close(){},async speak(){deterministic++;throw Error('Unsupported phoneme')}}),{pause:async()=>{}});
 await assert.rejects(wrong.speak('x'),/phoneme/);assert.equal(deterministic,1);wrong.close();
 let init=0;const a=await voice104session(async()=>{if(++init<2)throw Error('memory allocation');return {close(){},async speak(){return 'ok'}}},{pause:async()=>{}});assert.equal(await a.speak('x'),'ok');a.close();assert.equal(init,2);
 let abortRelease,abortStarted;const started=new Promise(r=>abortStarted=r);const paused=new Promise(r=>abortRelease=r);let attempts=0;
 const b=await voice104session(async()=>{attempts++;return {close(){},async speak(){throw Error('28750488')}}},{pause:()=>{abortStarted();return paused}});
 const pending=b.speak('cancel');await started;b.close();abortRelease();await assert.rejects(pending,/closed/);assert.equal(attempts,1);
 assert.ok(voice104recoverable(Error('28750488')));assert.ok(!voice104recoverable(Error('wrong text')));
 console.log('Voice104 deterministic numeric failure, retry exact phrase, serialized requests, content errors, initialization recovery, cancellation PASS',voice104stats);
})().catch(e=>{console.error(e);process.exitCode=1});
