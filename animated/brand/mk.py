from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
d=os.path.expanduser('~/fs/brand/b/'); f=os.path.expanduser('~/fs/brand/fonts/Inter-Black.otf'); A,Ax,C,Cx=[Image.open(d+f't{t}.jpg').convert('RGB') for t in ('0.50','1.50','2.50','3.50')]
def split(a,b,w=10):
    W,H=a.size; o=a.copy(); o.paste(b.crop((W//2,0,W,H)),(W//2,0)); g=Image.new('L',(W,H),0); ImageDraw.Draw(g).rectangle((W//2-w//2,0,W//2+w//2,H),fill=255); o.paste((255,255,255),(0,0),g); return o
av=split(A,Ax).crop((0,350,1080,1430)).resize((800,800),Image.LANCZOS); av.save(os.path.expanduser('~/out/X-Ray Gary profile picture.png'))
B=Image.new('RGB',(2560,1440),C.getpixel((150,340))); B.paste(Cx.getpixel((930,340)),(1280,0,2560,1440)); ch=split(C,Cx,8)
ch=ch.crop((60,180,1020,1920)); s=0.54; ch2=ch.resize((int(960*s),int(1740*s)),Image.LANCZOS)
B.paste(ch2,(1280-ch2.width//2,505)); D=ImageDraw.Draw(B); F=ImageFont.truetype(f,150); F2=ImageFont.truetype(f,40)
def t(x,y,s,fn,c): D.text((x,y),s,font=fn,fill=c,anchor='mm')
t(775,680,'X-RAY',F,(255,255,255)); t(1785,680,'GARY',F,(79,209,232)); t(775,800,'What actually happens',F2,(255,255,255)); t(1785,800,'inside your body',F2,(255,255,255))
B.save(os.path.expanduser('~/out/X-Ray Gary banner.png'))
p=Image.new('RGB',(1700,480),'white'); p.paste(av.resize((480,480)),(0,0)); p.paste(B.crop((507,508,2053,931)).resize((1200,328)),(490,0)); q=B.resize((850,478)); p2=Image.new('RGB',(1700,970),'white'); p2.paste(p,(0,0)); p2.paste(q,(0,488)); p=p2; p.save('/tmp/claude-0/-home-claude-new-project/df67013c-518b-5751-b149-f438ae573877/scratchpad/brand.png')
