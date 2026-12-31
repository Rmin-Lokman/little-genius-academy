from pathlib import Path
import json
from voice23 import pack
rows=[]
for line in Path('cuaca40.tsv').read_text().splitlines():
 if not line or line.startswith('#'): continue
 a,k,img,*phrases=line.split('|')
 assert len(phrases)==4 and all(x.count('~')==1 for x in phrases)
 rows.append([int(a),k,int(img),*(x.replace('~','|') for x in phrases)])
assert len(rows)==50 and len({r[1] for r in rows})==len({r[2] for r in rows})==len({r[3] for r in rows})==50
Path('cuaca40-data.js').write_text('const weather40rows='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
pack([x.split('|')[1] for r in rows for x in r[3:]]+['Choose the correct answer.','Listen to choice one.','Listen to choice two.','Listen to choice three.'],400,'audioWeather40')
