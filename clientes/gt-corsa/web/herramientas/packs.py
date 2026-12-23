# Agrupa los fotogramas en paquetes: menos peticiones y uso inmediato (van entremezclados: 1 de cada 8, 4, 2, 1).
import base64,glob,os,sys
D=sys.argv[1]; O=sys.argv[2]; os.makedirs(O,exist_ok=True)
for p,porc in dict(g=12,t=12,n=12,mg=18,mt=14,mn=16).items():
    fs=sorted(glob.glob(f'{D}/{p}[0-9][0-9].webp')); n=len(fs); o=[]
    for s in (8,4,2,1): o+=[i for i in range(0,n,s) if i not in o]
    k=0
    for a in range(0,n,porc):
        with open(f'{O}/{p}-{k}.js','w') as f:
            f.write(f'PAQ("{p}",{{'+','.join(f'{i}:"{base64.b64encode(open(fs[i],"rb").read()).decode()}"' for i in o[a:a+porc])+'})')
        k+=1
    print(p,n,k)
