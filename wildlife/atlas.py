from build import *
query='select pl_name,hostname,pl_rade,pl_radelim,pl_orbper,pl_orbsmax,discoverymethod,disc_year from pscomppars where pl_rade is not null and pl_orbper is not null'
try:
 req=ur.Request('https://exoplanetarchive.ipac.caltech.edu/TAP/sync?'+up.urlencode({'query':query,'format':'csv'}),headers={'User-Agent':ua})
 data=ur.urlopen(req,timeout=35).read(3000000)
 print('Planets',len(data),data[:100])
 if data.count(b'\n')>500:(dest/'nasa.csv').write_bytes(data)
except Exception as e:print('Planet error',e)
