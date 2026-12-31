const game='https://rmin-lokman.github.io';
const valid=t=>Array.isArray(t)&&t.length===3&&t.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000);
// Opaque four-code-unit fact IDs, grouped by game and profile. No names or ages.
const token=v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v);
const gameKey=/^(ms|en)\.[a-zA-Z0-9:_+.-]{1,64}$/;
const packed=s=>{
 if(typeof s!=='string'||s.length%4||s.length>400000)return false;
 for(let i=0;i<s.length;i+=4){
  const a=s.charCodeAt(i),b=s.charCodeAt(i+1),c=s.charCodeAt(i+2),d=s.charCodeAt(i+3);
  if(a<256||a>33023||b<256||b>33023||c<256||c>259||d<256)return false
 }return true
};
const validHistory=map=>map&&typeof map==='object'&&!Array.isArray(map)&&Object.entries(map).length<=240&&Object.entries(map).every(([k,s])=>gameKey.test(k)&&packed(s))&&Object.values(map).reduce((n,s)=>n+s.length,0)<=1500000;
function unionPacked(a='',b=''){
 const set=new Set();for(const s of [a,b])for(let i=0;i<s.length;i+=4)set.add(s.slice(i,i+4));return [...set].join('')
}
async function history(req,env,send,digest){
 if(Number(req.headers.get('Content-Length'))>5000000)return send({},413);
 let msg;try{
  const raw=await req.text();if(raw.length>2200000)return send({},413);msg=JSON.parse(raw)
 }catch{return send({},400)}
 const {code,id,profile,marks}=msg||{};
 if(!token(code)||!token(id)||!Number.isInteger(profile)||profile<0||profile>2||!validHistory(marks))return send({},400);
 const hash=await digest(code),registered=await env.BUCKET.get('stars/'+hash);
 if(!registered||!Object.hasOwn(await registered.json(),id))return send({},403);
 const key='history38/'+hash+'/'+profile;
 for(let i=0;i<6;i++){
  const obj=await env.BUCKET.get(key),old=obj?await obj.json():{},all={...old};let changed=false;
  for(const [k,s] of Object.entries(marks)){const merged=unionPacked(old[k],s);if(merged!==old[k]){all[k]=merged;changed=true}}
  if(!validHistory(all))return send({},413);
  if(changed){const saved=await env.BUCKET.put(key,JSON.stringify(all),{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}});if(!saved)continue}
  return send({marks:all})
 }return send({},503)
}
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('');
export default {async fetch(req,env){
 const headers={'Access-Control-Allow-Origin':game,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
 const send=(body,status=200)=>Response.json(body,{status,headers});
 const path=new URL(req.url).pathname;
 if(!['/stars','/history'].includes(path))return Response.redirect(game+'/little-genius-academy/',302);
 if(req.headers.get('Origin')!==game)return send({},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('text/plain'))return send({},405);
 if(path==='/history')return history(req,env,send,digest);
 if(Number(req.headers.get('Content-Length'))>512)return send({},413);
 let msg;try{const body=await req.text();if(body.length>512)throw Error();msg=JSON.parse(body)}catch{return send({},400)}
 const {code,id,counts,join}=msg||{};
 if(![code,id].every(v=>typeof v==='string'&&/^[a-f0-9]{32}$/.test(v))||!valid(counts))return send({},400);
 const key='stars/'+await digest(code);
 for(let i=0;i<6;i++){
  const obj=await env.BUCKET.get(key);
  if(join&&!obj)return send({},404);
  const data=obj?await obj.json():{};
  const old=data[id]||[0,0,0],ack=counts.map((x,j)=>Math.max(x,old[j]));
  if(!data[id]&&Object.keys(data).length>=50)return send({},409);
  if(!data[id]||ack.some((x,j)=>x!==old[j])){
   data[id]=ack;
   let saved=await env.BUCKET.put(key,JSON.stringify(data),{onlyIf:obj?{etagMatches:obj.etag}:{etagDoesNotMatch:'*'}});
   if(!saved)continue;
  }
  return send({ack,total:ack.map((_,j)=>Object.values(data).reduce((sum,row)=>sum+row[j],0))});
 }
 return send({},503);
}};
