// Integration test of the real client code and score worker, in a private
// in-memory bucket. Does not create external family codes or touch user data.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import api from './score-worker36.mjs';
if(!globalThis.crypto)globalThis.crypto=webcrypto;
const db=new Map();
const env={BUCKET:{
 async get(k){let v=db.get(k);return v==null?null:{etag:v,json:()=>JSON.parse(v)}},
 async put(k,v,{onlyIf:c}){let current=db.get(k);if(c.etagDoesNotMatch==='*'?current!==undefined:c.etagMatches!==current)return null;db.set(k,v);return true}
}};
const raw=fs.readFileSync('adventure9.js','utf8');
const source=raw.slice(raw.indexOf('const scoreURL8='),raw.indexOf('function pair8()'));
function make(storage=new Map(),stars=[0,0,0]){
 let calls=0,lost=false,network=true;
 const ctx=vm.createContext({
  console,crypto:webcrypto,Uint8Array,AbortController,fetch:async(url,opt)=>{
   calls++;if(!network)throw Error('offline');
   const res=await api.fetch(new Request('https://example.invalid/stars',{method:opt.method,body:opt.body,headers:{...opt.headers,Origin:'https://rmin-lokman.github.io'}}),env);
   if(lost){lost=false;throw Error('connection dropped after server commit')}return res
  },
  localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
  document:{querySelectorAll:()=>[],addEventListener(){},hidden:false},
  navigator:{onLine:true},window:{addEventListener(){}},
  setTimeout:()=>0,clearTimeout(){},setInterval(){},T:(ms,en)=>en,
  state:{profiles:stars.map(stars=>({stars}))},screen:'hub',active:0,
  award(){},notice(){},parentsPage(){},home(){},render(){},save(){},cheer7(){},toast(){}
 });
 vm.runInContext(source+'\nboot8();',ctx);
 const run=s=>vm.runInContext(s,ctx),read=s=>JSON.parse(JSON.stringify(run(s)));
 return {run,read,storage,calls:()=>calls,drop:()=>{lost=true},online:b=>{network=b;ctx.navigator.onLine=b},award:(i,n)=>run('active='+i+';award('+n+')'),send:(code)=>run('send8('+JSON.stringify(code)+')')};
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
