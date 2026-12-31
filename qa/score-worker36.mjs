const game='https://rmin-lokman.github.io';
const valid=t=>Array.isArray(t)&&t.length===3&&t.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000);
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('');
export default {async fetch(req,env){
 const headers={'Access-Control-Allow-Origin':game,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'content-type','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
 const send=(body,status=200)=>Response.json(body,{status,headers});
 if(new URL(req.url).pathname!=='/stars')return Response.redirect(game+'/little-genius-academy/',302);
 if(req.headers.get('Origin')!==game)return send({},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST'||!req.headers.get('Content-Type')?.startsWith('text/plain'))return send({},405);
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
