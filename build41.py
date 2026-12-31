from pathlib import Path
from collections import Counter
import json
from voice23 import pack
rows=[]
for line in Path('bentuk41.tsv').read_text().splitlines():
 if not line or line.startswith('#'):continue
 g,a,k,img,*phrases=line.split('|')
 assert len(phrases)==4 and all(x.count('~')==1 for x in phrases)
 rows.append([g,int(a),k,int(img),*(x.replace('~','|') for x in phrases)])
assert len(rows)==75 and len({r[2] for r in rows})==len({r[3] for r in rows})==len({r[4] for r in rows})==75
assert all(n==25 for n in Counter(r[0] for r in rows).values())
assert set(r[3] for r in rows)==set(range(75))
Path('bentuk41-data.js').write_text('const shape41rows='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
pack([x.split('|')[1] for r in rows for x in r[4:]]+['Choose the correct answer.'],410,'audioShape41')
