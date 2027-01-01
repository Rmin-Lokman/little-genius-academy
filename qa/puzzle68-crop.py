from PIL import Image
from pathlib import Path
for kind in ['animals','life']:
    source=Image.open('puzzle68-'+kind+'-source.png').convert('RGB')
    w,h=source.size
    out=Image.new('RGB',(1200,1200))
    for i in range(25):
        x,y=i%5,i//5
        box=(round(x*w/5)+3,round(y*h/5)+3,round((x+1)*w/5)-3,round((y+1)*h/5)-3)
        cell=source.crop(box).resize((240,240),Image.Resampling.LANCZOS)
        out.paste(cell,(x*240,y*240))
    out.save('puzzle68-'+kind+'.webp','WEBP',quality=86,method=6)
