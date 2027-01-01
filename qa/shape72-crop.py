from PIL import Image, ImageOps
from pathlib import Path
src=Image.open('shape72-source.png').convert('RGB')
assert src.size==(1254,1254),src.size
xs=[0,251,502,752,1003,1254]
ys=[0,259,512,761,999,1254]
out=Image.new('RGB',(1250,1250))
for y in range(5):
 for x in range(5):
  im=src.crop((xs[x]+2,ys[y]+2,xs[x+1]-2,ys[y+1]-2))
  colour=im.getpixel((0,0))
  fit=ImageOps.contain(im,(250,250),method=Image.Resampling.LANCZOS)
  box=Image.new('RGB',(250,250),colour)
  box.paste(fit,((250-fit.width)//2,(250-fit.height)//2))
  out.paste(box,(250*x,250*y))
out.save('shape72-atlas.webp','WEBP',quality=88,method=6)
print(out.size,Path('shape72-atlas.webp').stat().st_size)
