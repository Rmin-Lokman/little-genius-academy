// Integration test of the real client code and score worker, in a private
// in-memory bucket. Does not create external family codes or touch user data.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import api from './score-worker38.mjs';
if(!globalThis.crypto)globalThis.crypto=webcrypto;
const db=new Map();
const env={BUCKET:{
 async get(k){let v=db.get(k);return v==null?null:{etag:v,json:()=>JSON.parse(v)}},
 async put(k,v,{onlyIf:c}){let current=db.get(k);if(c.etagDoesNotMatch==='*'?current!==undefined:c.etagMatches!==current)return null;db.set(k,v);return true}
}};
const raw=fs.readFileSync('adventure9.js','utf8');
const history=fs.readFileSync('history38.js','utf8');
const idSource=fs.readFileSync('sesi19.js','utf8').split('function packId19')[1].split('const marks19=')[0];
const source=raw.slice(raw.indexOf('const scoreURL8='),raw.indexOf('function pair8()'));
function make(storage=new Map(),stars=[0,0,0]){
 let calls=0,lost=false,network=true;
 const ctx=vm.createContext({
  console,crypto:webcrypto,Uint8Array,AbortController,fetch:async(url,opt)=>{
   calls++;if(!network)throw Error('offline');
   const res=await api.fetch(new Request('https://example.invalid'+new URL(url).pathname,{method:opt.method,body:opt.body,headers:{...opt.headers,Origin:'https://rmin-lokman.github.io'}}),env);
   if(lost){lost=false;throw Error('connection dropped after server commit')}return res
  },
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),get length(){return storage.size},key:i=>Array.from(storage.keys())[i]},
  document:{querySelectorAll:()=>[],addEventListener(){},hidden:false},
  navigator:{onLine:true},window:{addEventListener(){}},
  setTimeout:()=>0,clearTimeout(){},setInterval(){},T:(ms,en)=>en,
  state:{profiles:stars.map(stars=>({stars}))},screen:'hub',active:0,
  award(){},notice(){},parentsPage(){return ''},home(){},render(){},save(){},cheer7(){},toast(){},
  quality15:false,parentOK:true,cache17:new Map(),get17:(k,d)=>storage.has(k)?JSON.parse(storage.get(k)):d,
  store17:(k,v)=>storage.set(k,JSON.stringify(v)),confirm:()=>true
 });
 vm.runInContext(source+'\nboot8();\nfunction packId19'+idSource+"\nfunction keep20(id,h){const k='facts20.'+active+'.'+state.lang+'.'+id;cache17.set(k,h);localStorage.setItem(k,h.map(packId19).join(''))}\n"+history,ctx);
 const run=s=>vm.runInContext(s,ctx),read=s=>JSON.parse(JSON.stringify(run(s)));
 return {run,read,storage,enable:()=>run('store17(optKey38,true)'),sync:()=>run('syncHistory38()'),mark:(profile,lang,id,facts)=>run('active='+profile+';state.lang='+JSON.stringify(lang)+';keep20('+JSON.stringify(id)+','+JSON.stringify(facts)+')'),facts:(profile,lang,id)=>read('readMarks19(localPacked38('+JSON.stringify('facts20.'+profile+'.'+lang+'.'+id)+'))'),calls:()=>calls,drop:()=>{lost=true},online:b=>{network=b;ctx.navigator.onLine=b},award:(i,n)=>run('active='+i+';award('+n+')'),send:(code)=>run('send8('+JSON.stringify(code)+')')};
}
const A=make();
A.online(false);A.award(0,7);A.award(1,3);A.award(2,5);
assert.deepEqual(A.read('state.profiles.map(p=>p.stars)'),[7,3,5]);
await A.send();assert.equal(A.calls(),0);assert.equal(A.read('phase8'),'offline');
const restored=make(A.storage);assert.deepEqual(restored.read('state.profiles.map(p=>p.stars)'),[7,3,5]);
await restored.send();assert.equal(restored.read('phase8'),'done');
const code=restored.read('sync8.code'),B=make();
B.award(0,2);B.award(2,1);await B.send(code);
assert.deepEqual(B.read('state.profiles.map(p=>p.stars)'),[9,3,6]);
await restored.send();assert.deepEqual(restored.read('state.profiles.map(p=>p.stars)'),[9,3,6]);
restored.award(0,4);restored.drop();await restored.send();assert.equal(restored.read('phase8'),'retry');
await restored.send();assert.deepEqual(restored.read('state.profiles.map(p=>p.stars)'),[13,3,6]);
B.award(2,2);restored.award(1,6);await Promise.all([B.send(),restored.send()]);
await Promise.all([B.send(),restored.send()]);
assert.deepEqual(restored.read('state.profiles.map(p=>p.stars)'),[13,9,8]);
assert.deepEqual(B.read('state.profiles.map(p=>p.stars)'),[13,9,8]);
const C=make();await C.send();assert.deepEqual(C.read('state.profiles.map(p=>p.stars)'),[0,0,0]);
console.log('Score sync: offline persistence, reconnect, pairing, dropped-response retry, concurrent writes, all three profiles, isolated families OK');

// History is disabled for all pre-existing families until the parent opts in.
restored.mark(0,'ms','old:jawi',['a.5','b.6']);
await restored.sync();assert.deepEqual(B.facts(0,'ms','old:jawi'),[]);
restored.enable();B.enable();C.enable();
restored.online(false);restored.mark(0,'ms','old:jawi',['a.5','b.6','c.7']);await restored.sync();
B.mark(0,'ms','old:jawi',['d.8']);B.mark(1,'en','lazim+',['e.9']);B.mark(2,'en','eja',['f.a']);
await B.sync();restored.online(true);await restored.sync();await B.sync();
assert.deepEqual(new Set(B.facts(0,'ms','old:jawi')),new Set(['a.5','b.6','c.7','d.8']));
assert.deepEqual(restored.facts(1,'en','lazim+'),['e.9']);assert.deepEqual(restored.facts(2,'en','eja'),['f.a']);
assert.deepEqual(restored.facts(0,'en','lazim+'),[]);
restored.mark(1,'ms','science',['g.b']);B.mark(1,'ms','science',['h.c']);
await Promise.all([restored.sync(),B.sync()]);await Promise.all([restored.sync(),B.sync()]);
assert.deepEqual(new Set(B.facts(1,'ms','science')),new Set(['g.b','h.c']));
B.mark(2,'ms','eja',['i.d']);B.drop();await B.sync();assert.equal(B.read('historyPhase38'),'retry');
await B.sync();await restored.sync();assert.deepEqual(restored.facts(2,'ms','eja'),['i.d']);
await C.sync();assert.deepEqual(C.facts(2,'ms','eja'),[]);
const bad=await api.fetch(new Request('https://example.invalid/history',{method:'POST',headers:{Origin:'https://rmin-lokman.github.io','Content-Type':'text/plain'},body:JSON.stringify({code,id:'0'.repeat(32),profile:0,marks:{}})}),env);
assert.equal(bad.status,403);
const reload=make(B.storage);assert.deepEqual(reload.facts(0,'ms','old:jawi'),B.facts(0,'ms','old:jawi'));
console.log('History sync PASS: opt-in, all profiles/languages, offline, union, concurrent writes, lost response, reload, family isolation, registered device');
