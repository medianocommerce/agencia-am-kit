import sys;sys.path.insert(0,'/tmp/w')
from matte import M;from capa import capa
from PIL import Image
import os
O='/tmp/site/assets/img';os.makedirs(O,exist_ok=True)

P=Image.open('/tmp/g/plate.png').convert('RGB').resize((1920,1080),Image.LANCZOS);P.save(O+'/sala.webp',quality=88)
prev=[]
for k,n in(('hur','huracan'),('911','911'),('f8','f8'),('g63','g63'),('r0','roma')):
    im=Image.open(f'/tmp/g/{k}.png').convert('RGB').resize((1920,1080),Image.LANCZOS)
    m=Image.open(f"/tmp/w/m_{n}.png")
    c=capa(im,m);c.save(f'{O}/{n}.webp',quality=86,method=4);print(n,os.path.getsize(f'{O}/{n}.webp')//1024)
    t=P.copy();t.paste(c,(180,0),c);prev.append(t.resize((960,540)))
s=Image.new('RGB',(1920,1620))
for i,t in enumerate(prev):s.paste(t,(i%2*960,i//2*540))
s.save('/tmp/w/t.jpg')
