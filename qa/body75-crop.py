from PIL import Image
from pathlib import Path
for file,outfile,ys in [('body75-source.png','body75-atlas.webp',[0,251,502,752,1003,1254]),('body75-option-source.png','body75-options.webp',[0,251,502,734,972,1254])]:
 im=Image.open(file).convert('RGB')
 assert im.size==(1254,1254)
 xs=[0,251,502,752,1003,1254]
 out=Image.new('RGB',(1250,1250))
 for i in range(25):
  x,y=i%5,i//5
  out.paste(im.crop((xs[x]+3,ys[y]+3,xs[x+1]-3,ys[y+1]-3)).resize((250,250),Image.Resampling.LANCZOS),(x*250,y*250))
 out.save(outfile,'WEBP',quality=82,method=6)
