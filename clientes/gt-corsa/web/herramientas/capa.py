import sys;sys.path.insert(0,'/tmp/w')
import numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as N
# alpha = coche + franja de suelo bajo el coche (sombra y reflejo) que se desvanece antes del aro
def suelo(m,fall=.052,down=.0):
    H,W=m.shape;b=m>127
    lab,n=N.label(b)
    if n>1:
        sz=N.sum(b,lab,range(1,n+1));b=lab==(np.argmax(sz)+1)
    m=np.where(N.binary_dilation(b,iterations=4),m,0)
    cols=b.any(0);xs=np.where(cols)[0];x0,x1=xs[0],xs[-1]
    bot=np.where(cols,H-1-np.argmax(b[::-1],0),0).astype(np.float32)
    w=int(W*.16);hull=N.maximum_filter1d(bot,w);hull=N.uniform_filter1d(hull,w)
    # no bajar mas alla en los extremos
    y=np.arange(H)[:,None];f=H*fall
    r=np.clip(1-(y-hull[None])/f,0,1);r=r*r*(3-2*r)
    ct=np.where(cols,np.argmax(b,0),1e6)
    top=np.minimum(np.where(cols,bot,1e6)-3,np.maximum(ct,H*.70))
    r=np.where(y>=top[None],r,0)
    x=np.arange(W);e=W*.03
    edge=np.clip(np.minimum(x-x0,x1-x)/e,0,1);r=r*edge[None]
    r=N.gaussian_filter(r.astype(np.float32),(1,3))
    return np.maximum(m/255.,r)
def capa(im,m,**k):
    a=suelo(np.asarray(m),**k)
    o=im.convert('RGB').copy();o.putalpha(Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)));return o
