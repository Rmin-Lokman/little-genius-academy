from pathlib import Path
from collections import Counter
import json
from voice23 import pack
rows=[]
for line in Path('angkasa39.tsv').read_text().splitlines():
 if not line or line.startswith('#'):continue
 g,a,k,img,*phrases=line.split('|')
 assert len(phrases)==4 and all(x.count('~')==1 for x in phrases)
 rows.append([g,int(a),k,int(img),*(x.replace('~','|') for x in phrases)])
assert len(rows)==120 and len({(r[0],r[2]) for r in rows})==120
assert len({r[4] for r in rows})==120
assert all(n==20 for n in Counter(r[0] for r in rows).values())
Path('angkasa39-data.js').write_text('const space39rows='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
pack([x.split('|')[1] for r in rows for x in r[4:]]+['Choose the correct answer.'],390,'audioSpace39')
