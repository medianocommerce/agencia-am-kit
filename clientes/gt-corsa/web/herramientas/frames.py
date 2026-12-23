import subprocess,numpy as np,os
from PIL import Image
D='/tmp/fr';os.makedirs(D,exist_ok=True)
def rd(v,w=1920,h=1080):
    p=subprocess.run(['ffmpeg','-v','error','-i',f'/tmp/g/{v}.mp4','-vf','scale=1920:1080:flags=lanczos','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(p,np.uint8).reshape(-1,h,w,3)
def uni(a,n):
    s=a[:,380:920:6,150:1770:6].astype(np.int16)
    d=np.abs(np.diff(s,axis=0)).mean((1,2,3));d=np.clip(d-np.percentile(d,4),0,None)
    # movimiento acumulado -> muestreo a paso angular casi constante
    c=np.concatenate([[0],np.cumsum(np.sqrt(d+1e-3))]);c/=c[-1]
    return [int(np.argmin(np.abs(c-i/n))) for i in range(n)]
k=0
for v in('o1','o2'):
    a=rd(v);ix=uni(a,36);print(v,ix)
    for i in ix: Image.fromarray(a[i]).save(f'{D}/g{k:02d}.png',compress_level=1);k+=1
a=rd('tela')
for j,i in enumerate(np.linspace(24,112,56).round().astype(int)):Image.fromarray(a[i]).save(f'{D}/t{j:02d}.png',compress_level=1)
a=rd('tunel')
for j,i in enumerate(np.linspace(0,120,61).round().astype(int)):Image.fromarray(a[i]).save(f'{D}/n{j:02d}.png',compress_level=1)
