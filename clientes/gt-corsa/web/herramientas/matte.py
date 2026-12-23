import onnxruntime as o,numpy as np,time
from PIL import Image
class M:
    def __init__(s,m,th=2):
        so=o.SessionOptions();so.intra_op_num_threads=th
        s.m=m;s.s=o.InferenceSession(f'/tmp/w/{m}.onnx',so)
    def __call__(s,im):
        W,H=im.size
        a=np.asarray(im.convert('RGB').resize((1024,1024),Image.LANCZOS),np.float32)/255
        a=(a-.5)/1 if s.m=='isnet' else (a-[.485,.456,.406])/[.229,.224,.225]
        r=s.s.run(None,{'input_image':a.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]
        if s.m!='isnet': r=1/(1+np.exp(-r))
        r=(r-r.min())/(r.max()-r.min())
        return Image.fromarray((r*255).astype(np.uint8)).resize((W,H),Image.LANCZOS)
