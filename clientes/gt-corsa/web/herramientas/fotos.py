# Recorta las fotos originales del cliente: ficha del buscador y versión grande para la reserva.
from PIL import Image
import sys,os
SRC,OUT=sys.argv[1],sys.argv[2]
BAJO=dict(zip('812 f8 296 roma purosangue 911 huracan g63 720s huracan-spyder urus-graphite urus 488 rs6 m8 g63-one s450 a45 glc rsq8 rsq8-negro rsq3 rs4 rs3 xm x6m x3m m3t m3 range'.split(),
 [.68,.69,.67,.66,.70,.72,.64,.67,.75,.69,.73,.68,.74,.76,.79,.73,.68,.75,.75,.74,.70,.68,.74,.73,.67,.72,.74,.66,.67,.70]))
SALON={'roma','911','f8','g63','huracan'}
os.makedirs(OUT+'/grande',exist_ok=True)
for k,b in BAJO.items():
    im=Image.open(f'{SRC}/{k}.jpg').convert('RGB');W,H=im.size;w=W*.64;h=w/1.864;y=min(H-h,H*(b+.085)-h);x=W*.505-w/2
    im.resize((900,483),Image.LANCZOS,box=(x,y,x+w,y+h)).save(f'{OUT}/{k}.webp',quality=82,method=6)
    if k not in SALON: im.resize((1600,round(1600*H/W)),Image.LANCZOS).save(f'{OUT}/grande/{k}.webp',quality=76,method=6)
