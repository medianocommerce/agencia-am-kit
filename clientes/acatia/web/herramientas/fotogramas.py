#!/usr/bin/env python3
"""Clips de «Del papel a la IA» -> paquetes de fotogramas.
uso: python3 herramientas/fotogramas.py clip1.mp4 clip2.mp4 public/assets/evolucion
De cada clip salen 61 fotogramas WebP (g: 1600x900, m: 1100x619), repartidos en 8 paquetes JSON: el paquete k lleva los
fotogramas i con i % 8 == k, así el primero ya cubre toda la secuencia. Necesita ffmpeg y Pillow."""
import base64, io, json, pathlib, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
*clips, salida = sys.argv[1:]; OUT = pathlib.Path(salida); OUT.mkdir(parents=True, exist_ok=True); f = []
tmp = tempfile.TemporaryDirectory()
for n, c in enumerate(clips):
    subprocess.run(['ffmpeg', '-v', 'error', '-i', c, '-vf', "select='not(mod(n,2))'", '-fps_mode', 'vfr', f'{tmp.name}/{n}_%03d.png'], check=True)
    f += sorted(pathlib.Path(tmp.name).glob(f'{n}_*.png'))[:61]
def webp(p, t, q):
    b = io.BytesIO(); Image.open(p).convert('RGB').resize(t, Image.LANCZOS).save(b, 'WEBP', quality=q); return base64.b64encode(b.getvalue()).decode()
for letra, t, q in (('g', (1600, 900), 74), ('m', (1100, 619), 68)):
    with ThreadPoolExecutor(4) as ex: todos = list(ex.map(lambda p: webp(p, t, q), f))
    for k in range(8): (OUT / f'{letra}{k}.json').write_text(json.dumps({i: todos[i] for i in range(k, len(todos), 8)}, indent=0))
