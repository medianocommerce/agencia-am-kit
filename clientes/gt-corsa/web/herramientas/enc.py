import sys;sys.path.insert(0,'/tmp/w')
import glob,os,numpy as np
from multiprocessing import Pool
from PIL import Image
O='/tmp/site/assets/seq'
C=(154,389,1766,972)
f=None
def init():
    global f
    from matte import M;f=M('isnet',1)
def go(p):
    from capa import capa
    n=os.path.basename(p)[:-4];k,i=n[0],int(n[1:]);im=Image.open(p).convert('RGB')
    if k=='n':
        im.resize((1600,900),Image.LANCZOS).save(f'{O}/n{i:02d}.webp',quality=62,method=4)
        if i%2==0: im.crop((510,0,1410,1080)).resize((750,900),Image.LANCZOS).save(f'{O}/mn{i//2:02d}.webp',quality=55,method=4)
        return
    m=f(im)
    if k=='t': # la seda es roja: refuerzo por color
        a=np.asarray(im).astype(int);r=(a[...,0]-np.maximum(a[...,1],a[...,2])>38)&(a[...,1]<90)
        r[:380]=0;from scipy import ndimage as N
        l,q=N.label(N.binary_opening(r,iterations=3))
        if q:
            z=N.sum(r,l,range(1,q+1));keep=np.isin(l,[j+1 for j in range(q) if z[j]>2500])
            m=Image.fromarray(np.maximum(np.asarray(m),(N.gaussian_filter(keep.astype(np.float32),1)*255).astype(np.uint8)))
    c=capa(im,m).crop(C)
    c.resize((1400,506),Image.LANCZOS).save(f'{O}/{k}{i:02d}.webp',quality=78,method=4)
    if i%2==0: c.resize((820,297),Image.LANCZOS).save(f'{O}/m{k}{i//2:02d}.webp',quality=72,method=4)
if __name__=='__main__':
    os.makedirs(O,exist_ok=True)
    with Pool(4,init) as P: P.map(go,sorted(glob.glob('/tmp/fr/[gt]*.png')),chunksize=4)
