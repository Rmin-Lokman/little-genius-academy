"""Prepare licensed bird calls for the family app. Only fetch Commons originals and thumbnails."""
from build import *
from PIL import Image,ImageOps
from io import BytesIO
from concurrent.futures import ThreadPoolExecutor
import hashlib, threading
import numpy as np
lock=threading.Lock()
timer=0
def paced():
 global timer
 with lock:
  time.sleep(max(0,timer-time.time()))
  timer=time.time()+.76
def prepare(d):
 try:
  a,p=d['recording'],d['picture']
  if a['size']>10000000:raise ValueError('long')
  if not p['mime'].startswith('image/') or p['mime']=='image/svg+xml':raise ValueError('photo')
  credits=[credit(a),credit(p)]
  if any(len(x[1])>600 for x in credits):raise ValueError('byline length')
  k=d['item'].split('/')[-1];mp=dest/(k+'.mp3')
  paced()
  audio(a,mp)
  pcm=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(mp),'-ac','1','-ar','16000','-f','s16le','-'])
  y=np.frombuffer(pcm,dtype='<i2')/32768.
  if len(y)<11000 or max(abs(y))<.012 or np.sum(abs(y)>.008)<500:raise ValueError('quiet')
  paced()
  b=read(p.get('thumburl') or p['url'],3000000)
  im=ImageOps.exif_transpose(Image.open(BytesIO(b))).convert('RGB')
  im.thumbnail((300,260))
  if min(im.size)<80:raise ValueError('tiny')
  im.save(dest/(k+'.webp'),quality=81,method=4)
  d={x:v for x,v in d.items() if x not in ['recording','picture']}
  d.update(id=k,credit=credits,checksum=hashlib.sha256(pcm).hexdigest())
  return d
 except Exception as e:
  return str(e)[:52]
def run():
 records=catalog();start=time.time()
 print(len(records),'candidates',flush=True)
 result=[];errors=collections.Counter();seen=set()
 with ThreadPoolExecutor(max_workers=2) as pool:
  for pos in range(0,len(records),20):
   if time.time()-start>2600 or len(result)>=505:break
   batch=records[pos:pos+20]
   try:info=meta([r[i] for r in batch for i in ('call','photo')])
   except Exception as e:
    print('metadata',str(e)[:50],flush=True);time.sleep(3);continue
   rows=[]
   for r in batch:
    if not re.fullmatch('Q[0-9]+',r['item'].split('/')[-1]):continue
    if r['sci'] in ['Turdus philomelos','Corvus corone','Gallus gallus','Anas platyrhynchos','Spheniscus demersus']:continue
    if r['call'] not in info or r['photo'] not in info:continue
    r.update(recording=info[r['call']],picture=info[r['photo']]);rows.append(r)
   for row in pool.map(prepare,rows):
    if isinstance(row,str):errors[row]+=1;continue
    if any(row[k] in seen for k in ['id','sci','call','name','photo','checksum']):continue
    seen.update(row[k] for k in ['id','sci','call','name','photo','checksum'])
    result.append(row)
   print(pos,len(result),'ready',errors.most_common(4),flush=True)
   (dest/'species.json').write_text(json.dumps(result,ensure_ascii=False))
   if pos>=60 and not result:break
if __name__=='__main__':run()
