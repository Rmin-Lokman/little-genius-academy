// Anonymous, isolated synthetic family; no production user data accessed.
const assert=require('node:assert/strict'),crypto=require('node:crypto');
const origin='https://rmin-lokman.github.io',base='https://lga-stars-sync.info399405.chatgpt.site',id=()=>crypto.randomBytes(16).toString('hex');
const pack=key=>{const [a,b]=key.split('.').map(s=>parseInt(s,36));return String.fromCharCode(256+(a&32767),256+((a>>>15)&32767),256+(a>>>30),256+b)};
const unpack=s=>{let r=[];for(let i=0;i+3<s.length;i+=4){let a=s.charCodeAt(i)-256+(s.charCodeAt(i+1)-256)*32768+(s.charCodeAt(i+2)-256)*1073741824;r.push(a.toString(36)+'.'+(s.charCodeAt(i+3)-256).toString(36))}return r.sort()};
const marks=(...keys)=>keys.map(pack).join('');
(async()=>{
 const headers={Origin:origin,'Content-Type':'text/plain'},code=id(),a=id(),b=id();
 const request=async(path,data,status=200)=>{const r=await fetch(base+path,{method:'POST',headers,body:JSON.stringify(data),signal:AbortSignal.timeout(20000)});assert.equal(r.status,status,path);if(status===200){assert.ok(['*',origin].includes(r.headers.get('access-control-allow-origin')));return r.json()}};
 for(const path of ['/stars','/history']){const r=await fetch(base+path,{method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'},signal:AbortSignal.timeout(15000)});assert.ok(r.ok);assert.ok(['*',origin].includes(r.headers.get('access-control-allow-origin')));console.log('CORS',path,r.status)}
 const sa=await request('/stars',{id:a,code,counts:[1,0,0],join:false});assert.deepEqual(sa.total,[1,0,0]);
 const sb=await request('/stars',{id:b,code,counts:[0,1,0],join:true});assert.deepEqual(sb.total,[1,1,0]);
 const h=(device,profile,data)=>request('/history',{id:device,code,profile,marks:data});
 await h(a,0,{'ms.listen15':marks('a.5','b.6')});
 await h(b,0,{'ms.listen15':marks('c.7'),'en.listen15':marks('d.8')});
 await h(a,1,{'ms.numPair12':marks('e.9')});await h(b,2,{'en.box14':marks('f.a')});
 let p0=await h(a,0,{});assert.deepEqual(unpack(p0.marks['ms.listen15']),['a.5','b.6','c.7']);assert.deepEqual(unpack(p0.marks['en.listen15']),['d.8']);
 let p1=await h(b,1,{}),p2=await h(a,2,{});assert.deepEqual(unpack(p1.marks['ms.numPair12']),['e.9']);assert.deepEqual(unpack(p2.marks['en.box14']),['f.a']);assert.ok(!('ms.listen15' in p1.marks)&&!('ms.listen15' in p2.marks));
 await Promise.all([h(a,0,{'ms.listen15':marks('g.b')}),h(b,0,{'ms.listen15':marks('h.c')})]);
 let same=await h(a,0,{'ms.listen15':marks('h.c')});assert.deepEqual(unpack(same.marks['ms.listen15']),['a.5','b.6','c.7','g.b','h.c']);
 await request('/history',{id:id(),code,profile:0,marks:{}},403);
 const sr=await request('/stars',{id:a,code,counts:[1,0,0],join:false});assert.deepEqual(sr.total,[1,1,0]);
 console.log('PUBLIC SCORE AND HISTORY: isolated test family, concurrent union, three profiles, two language banks, unregistered device rejected, idempotent retries PASS. No real family data accessed.');
})().catch(e=>{console.error(e);process.exitCode=1});
