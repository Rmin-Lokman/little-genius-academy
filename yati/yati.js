// Suara Melayu simpanan: Kecil TTS "Yati" (Suarify, CC BY 4.0). Berjalan sepenuhnya pada peranti.
import * as ort from './ort.wasm.bundle.min.mjs';
import { normalize } from './ms_norm.js';
import { createG2P } from './index.js';
const MODEL='https://huggingface.co/Suarify/kecil-tts-yati-v0.5.0/resolve/main/onnx/model_quantized.onnx';
async function bytes(url){
  let c=null;try{c=await caches.open('kb-suara');let r=await c.match(url);if(r)return await r.arrayBuffer()}catch{}
  if(self.name==="cache-only")throw Error("Audio is not cached");
  let r=await fetch(url);if(!r.ok)throw new Error('muat turun '+r.status);let b=await r.arrayBuffer();
  try{await c?.put(url,new Response(b.slice(0)))}catch{}
  return b}
const H={A:'e',B:'bi',C:'si',D:'di',E:'i',F:'ɛf',G:'ʤi',H:'hɛʧ',I:'aj',J:'ʤe',K:'ke',L:'ɛl',M:'ɛm',N:'ɛn',O:'o',P:'pi',Q:'kju',R:'ar',S:'ɛs',T:'ti',U:'ju',V:'vi',W:'dabəlju',X:'ɛks',Y:'waj',Z:'zɛt'};
// nama huruf disebut cara Malaysia
export const fonem=(g,q)=>q.replace(/x-ray/gi,'eksrei').split(/((?<![\p{L}-])[A-Z](?![\p{L}-]))/u).map((p,i)=>i%2?H[p]:p.trim()?(/\p{L}/u.test(p)?g.phonemize(normalize(p.trim())):p.trim()):'').join(' ').replace(/ +([.,!?])/g,'$1').trim();
let s=null,g=null;
export async function load(){
  let [w,m]=await Promise.all([bytes(new URL('./ort-wasm-simd-threaded.wasm',import.meta.url).href),bytes(MODEL)]);
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;
  s=await ort.InferenceSession.create(new Uint8Array(m),{executionProviders:['wasm']});g=createG2P();
  await speak('Selamat pagi.')}
function wav(parts,rate){let n=parts.reduce((a,b)=>a+b.length,0),v=new DataView(new ArrayBuffer(44+n*2)),W=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  W(0,'RIFF');v.setUint32(4,36+n*2,true);W(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);W(36,'data');v.setUint32(40,n*2,true);
  let pk=.01;for(let p of parts)for(let x of p)if(Math.abs(x)>pk)pk=Math.abs(x);let k=Math.min(6,.92/pk),o=44;for(let p of parts)for(let x of p){v.setInt16(o,Math.max(-1,Math.min(1,x*k))*32767,true);o+=2}
  return new Blob([v.buffer],{type:'audio/wav'})}
export async function speak(text,speed=.88){
  let out=[],gap=new Float32Array(3600);
  for(let q of text.split(/(?<=[.!?…])\s+/)){q=q.trim();if(!q)continue;if(!/[.!?…]$/.test(q))q+='.';let ph=fonem(g,q);if(!/\p{L}/u.test(ph))continue;
    let ids=g.tokens(ph),r=await s.run({input_ids:new ort.Tensor('int64',BigInt64Array.from(ids,v=>BigInt(v)),[1,ids.length]),speed:new ort.Tensor('float32',new Float32Array([speed]),[1])});
    out.push(Float32Array.from((r.waveform||Object.values(r)[0]).data),gap)}
  return {blob:wav(out,24000),ms:Math.round(out.reduce((a,b)=>a+b.length,0)/24)}}
export const inputs=()=>s?.inputNames;
