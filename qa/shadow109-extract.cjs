// Asset pipeline only: extract each original alpha-connected sprite; preserve RGB and real alpha.
// A sprite may cross the nominal grid boundary, so do not crop by grid alone.
const fs=require('node:fs'),assert=require('node:assert/strict'),sharp=require('sharp');
async function atlas(part){
 const files=fs.readdirSync('qa/shadow109-source').filter(f=>f.startsWith(part+'.')).sort();
 const input=Buffer.from(files.map(f=>fs.readFileSync('qa/shadow109-source/'+f,'utf8')).join(''),'base64');
 const {data,info}=await sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true}),{width:w,height:h,channels:c}=info;assert.equal(c,4);
 const size=w*h,labels=new Int32Array(size),queue=new Int32Array(size),comps=[];let id=0;
 for(let p=0;p<size;p++){
  if(labels[p]||data[4*p+3]<128)continue;id++;let head=0,tail=1;queue[0]=p;labels[p]=id;
  let x0=w,y0=h,x1=0,y1=0,sx=0,sy=0;
  while(head<tail){const k=queue[head++],x=k%w,y=(k/w)|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);sx+=x;sy+=y;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const xx=x+dx,yy=y+dy;if(xx<0||xx>=w||yy<0||yy>=h)continue;const z=yy*w+xx;if(!labels[z]&&data[z*4+3]>=128){labels[z]=id;queue[tail++]=z}}
  }
  if(tail>10000)comps.push({id,x0,y0,x1,y1,count:tail,cx:sx/tail,cy:sy/tail})
 }
 assert.equal(comps.length,25,part+' complete primary silhouettes');const cells=Array(25).fill(null);
 for(const co of comps){
  const row=Math.floor(co.cy*5/h),col=Math.floor(co.cx*5/w),idx=row*5+col;assert.ok(!cells[idx],part+' duplicate centroid '+idx);cells[idx]=co;
 }
 assert.ok(cells.every(Boolean));const pieces=[];
 for(let i=0;i<25;i++){
  const {id,x0,y0,x1,y1}=cells[i],left=Math.max(0,x0-4),top=Math.max(0,y0-4),right=Math.min(w,x1+5),bottom=Math.min(h,y1+5),cw=right-left,ch=bottom-top,rgba=Buffer.alloc(cw*ch*4);
  for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
   const k=y*w+x;if(!data[k*4+3])continue;let keep=labels[k]===id;
   if(!keep)for(let dy=-3;dy<=3&&!keep;dy++)for(let dx=-3;dx<=3&&!keep;dx++){const xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h&&labels[yy*w+xx]===id)keep=true}
   if(keep)data.copy(rgba,((y-top)*cw+x-left)*4,k*4,k*4+4)
  }
  const {data:content,info:ri}=await sharp(rgba,{raw:{width:cw,height:ch,channels:4}}).resize(224,224,{fit:'inside'}).png().toBuffer({resolveWithObject:true});
  const resized=await sharp(content).extend({top:Math.floor((250-ri.height)/2),bottom:Math.ceil((250-ri.height)/2),left:Math.floor((250-ri.width)/2),right:Math.ceil((250-ri.width)/2),background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
  pieces.push({input:resized,left:(i%5)*250,top:Math.floor(i/5)*250})
 }
 const output='shadow109-'+part+'.webp';await sharp({create:{width:1250,height:1250,channels:4,background:{r:0,g:0,b:0,alpha:0}}}).composite(pieces).webp({quality:86,alphaQuality:100}).toFile(output);
 const pix=await sharp(output).ensureAlpha().raw().toBuffer({resolveWithObject:true});for(let i=0;i<25;i++){
  let opaque=0,empty=0,colored=0,bright=0,edge=0;const x0=i%5*250,y0=Math.floor(i/5)*250;
  for(let y=0;y<250;y++)for(let x=0;x<250;x++){const k=((y+y0)*1250+x+x0)*4,a=pix.data[k+3];if(a>=128){opaque++;if(Math.max(...pix.data.subarray(k,k+3))>30)bright++;if(Math.max(...pix.data.subarray(k,k+3))-Math.min(...pix.data.subarray(k,k+3))>15)colored++;if(x<5||x>244||y<5||y>244)edge++}if(a===0)empty++}
  assert.ok(opaque>8000&&empty>5000&&bright>opaque*.8&&edge===0,JSON.stringify({part,i,opaque,empty,colored,bright,edge}))
 }
 const jpg=(await sharp(output).flatten({background:'#f5fbff'}).jpeg({quality:76}).toBuffer()).toString('base64');for(let j=0;j<jpg.length;j+=16000)console.log('SHADOW109_ATLAS '+part+' '+(j/16000)+' '+jpg.slice(j,j+16000));
 console.log('Shadow109 isolated original sprites and alpha checks',part,fs.statSync(output).size,cells.map(x=>x.count))
}
(async()=>{await atlas('a');await atlas('b')})().catch(e=>{console.error(e);process.exitCode=1});
