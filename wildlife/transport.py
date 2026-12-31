from build import *
import hashlib,random
from PIL import Image,ImageOps
from io import BytesIO
from concurrent.futures import ThreadPoolExecutor
random.seed(9328)
def search(link):
 query="""SELECT DISTINCT ?item ?name ?photo WHERE {
 %s . ?item wdt:P18 ?photo; rdfs:label ?name. FILTER(LANG(?name)="en")
 } LIMIT 3600"""%link
 data=json.loads(read('https://query.wikidata.org/sparql?'+up.urlencode({'format':'json','query':query})))['results']['bindings']
 rows=[]
 for row in data:
  name=row['name']['value'];k=row['item']['value'].split('/')[-1]
  photo=up.unquote(row['photo']['value'].split('/')[-1]).replace(' ','_')
  if not re.fullmatch('Q[0-9]+',k) or not re.fullmatch(r"[a-zA-Z0-9 ()+.'/-]{3,34}",name):continue
  if not re.search(r'\.jpe?g$',photo,re.I) or re.search('crash|wreck|accident|model_kit|toy_|logo|inside|interior|cockpit|cabine|engine[._]|battle|navy|military|bomb|disaster|memorial|detail|replica|sunk|drawing|poster|debris|fire_|aftermath|derail|weapon|warship|army|destroyed',photo,re.I):continue
  rows.append([k,name,photo])
 random.shuffle(rows);rows.sort(key=lambda x:not re.search('perodua|malaysia|proton |airasia|ktm |penang|singapore|langkawi',x[1]+' '+x[2],re.I))
 return rows
groups={'rail':['?item wdt:P279 wd:Q93301','?item wdt:P31 wd:Q93301'],'sky':['?item wdt:P279 wd:Q46970','?item wdt:P279 wd:Q127771'],'sea':['?item wdt:P31 wd:Q25653','?item wdt:P31 wd:Q39804','?item wdt:P31 wd:Q11446; wdt:P31 ?type . ?type rdfs:label "passenger ship"@en'],'car':['?item wdt:P31 wd:Q3231690']}
allrows={}
for kind,queries in groups.items():
 rows=[]
 for query in queries:
  try:
   v=search(query);print(kind,query,len(v),v[:1],flush=True);rows+=v
   if len(rows)>300:break
  except Exception as e:print(str(e)[:80],flush=True)
 allrows[kind]=rows
(dest/'raw.json').write_text(json.dumps(allrows))
def prepare(arg):
 k,name,photo,kind,info=arg
 try:
  source=credit(info)
  if len(source[1])>400:return
  data=read(info.get('thumburl') or info['url'],3000000)
  im=ImageOps.exif_transpose(Image.open(BytesIO(data))).convert('RGB')
  im.thumbnail((300,235))
  if min(im.size)<83:return
  im.save(dest/(k+'.webp'),quality=78,method=4)
  return [k,name,photo,kind,source]
 except Exception:return
seen=set();done=[];start=time.time()
with ThreadPoolExecutor(max_workers=2) as pool:
 for kind,rows in allrows.items():
  goal=150 if kind!='car' else 556-len(done)
  count=0
  for pos in range(0,len(rows),30):
   if count>=goal or time.time()-start>2350:break
   batch=[]
   for k,name,photo in rows[pos:pos+30]:
    if any(x in seen for x in [k,name.lower(),photo]):continue
    seen.update([k,name.lower(),photo]);batch.append([k,name,photo])
   if not batch:continue
   try:info=meta([r[2] for r in batch])
   except Exception:continue
   for row in pool.map(prepare,[(k,n,p,kind,info[p]) for k,n,p in batch if p in info]):
    if not row:continue
    count+=1;done.append(row)
   (dest/'vehicles.json').write_text(json.dumps(done,ensure_ascii=False));print(kind,count,len(done),flush=True)
