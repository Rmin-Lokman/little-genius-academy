from build import *
import atlas
r=catalog()[0]
for k,v in meta([r['call'],r['photo']]).items():
 print(k, [(key,str(v.get(key))[:175]) for key in ('url','thumburl','descriptionurl','mime','size')])
 print(credit(v))
