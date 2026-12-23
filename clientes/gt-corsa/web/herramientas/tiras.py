import cv2
from PIL import Image,ImageOps
import numpy as np,sys
sys.path.insert(0,'/tmp/w')
X=[(28,618),(658,1247),(1287,1877)]
L=[(1,412,['purosangue','812','f8']),(4,400,['296','roma','488']),(5,490,['720s','huracan-spyder','huracan']),(7,281,['urus-graphite','urus','911']),(8,270,['g63','g63-one','s450']),(9,362,['a45','glc','rsq8']),(10,551,['rsq8-negro','rsq3','rs4']),(12,342,['rs3','rs6','xm']),(14,431,['x6m','x3m','m3t']),(17,321,['m3','m8','range'])]
O='/tmp/site/assets/'
S=[]
for f,y,n in L:
    im=Image.open(f'/tmp/v/f/{f:03d}.jpg').convert('RGB')
    for (a,b),k in zip(X,n):
        c=im.crop((a,y+48,b,y+266));c.save(f'{O}flota/{k}.webp',quality=86);S.append(c.resize((295,109)))
s=Image.new('RGB',(295*6,109*5))
for i,c in enumerate(S):s.paste(c,(i%6*295,i//6*109))
s.save('/tmp/w/fl.jpg',quality=92)
def cut(src,box,out,w=1100,q=80):
    im=Image.open(f'/tmp/g/{src}.png').convert('RGB');c=im.crop(box);c.resize((w,round(w*c.height/c.width)),Image.LANCZOS).save(f'{O}img/{out}.webp',quality=q)
# detalles 4:5 / 1:1 de los originales
cut('hur',(1400,780,2200,1280),'d-sin');cut('g63',(1500,820,2250,1289),'d-con');cut('cloth',(950,640,1950,1265),'d-eventos');cut('tunnel',(560,250,2160,1250),'d-rutas');cut('back',(1400,730,2200,1230),'d-medida')
m=Image.open('/tmp/w/m_huracan.png');h=Image.open('/tmp/g/hur.png').convert('RGB').resize((1920,1080),Image.LANCZOS);h.putalpha(m);h.crop((400,440,1560,920)).save(O+'img/huracan-solo.webp',quality=88)
Image.open('/tmp/g/tunnel.png').convert('RGB').resize((1600,900)).save('/tmp/w/tun.jpg')
from PIL import ImageFilter,ImageDraw
for f,y,n in L:
    im=Image.open(f'/tmp/v/f/{f:03d}.jpg').convert('RGB')
    for (a,b),k in zip(X,n):
        if k not in('488','720s','a45','rsq8','glc','m8','rs3','g63-one','rs4','urus'):continue
        c=im.crop((a,y,b,y+350));q=np.asarray(c)[:,:,::-1].copy();mk=np.zeros(q.shape[:2],np.uint8);mk[266:290,36:140]=(q[266:290,36:140].max(2)>np.median(q[266:290,20:150])+22)*255
        mk=cv2.dilate(mk,np.ones((5,5),np.uint8));c=Image.fromarray(cv2.inpaint(q,mk,4,cv2.INPAINT_TELEA)[:,:,::-1])
        c.crop((0,66,b-a,284)).save(f'{O}flota/{k}.webp',quality=86);c.crop((0,66,b-a,284)).save(f'/tmp/w/x_{k}.png')
