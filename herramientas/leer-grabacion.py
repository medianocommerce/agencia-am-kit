#!/usr/bin/env python3
"""Convierte la grabación de pantalla de la web actual del cliente en láminas que Claude puede leer enteras.

uso:  python3 herramientas/leer-grabacion.py <video.mp4> <clientes/x/investigacion/grabacion> [--cada 1.0] [--umbral 6]

Mira un fotograma por segundo y se queda con los que cambian de verdad respecto al último guardado. Deja:
  fotogramas/0001_00m12s.jpg   cada pantalla distinta, con su minuto en el nombre (para leer textos y precios)
  lamina-01.jpg ...            láminas de 12 pantallas con el minuto encima (para ver el recorrido de un vistazo)
  indice.csv                   minuto y archivo; la columna «página» la rellena quien lee
Necesita ffmpeg y Pillow."""
import argparse, csv, pathlib, shutil, subprocess, sys, tempfile
from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageStat

ap = argparse.ArgumentParser(); ap.add_argument('video'); ap.add_argument('salida')
ap.add_argument('--cada', type=float, default=1.0, help='segundos entre fotogramas')
ap.add_argument('--umbral', type=float, default=6.0, help='cuánto tiene que cambiar la pantalla (0 a 255) para guardarla')
a = ap.parse_args()
if not pathlib.Path(a.video).exists(): sys.exit(f'No existe {a.video}')
if not shutil.which('ffmpeg'): sys.exit('Falta ffmpeg')
SAL = pathlib.Path(a.salida); FOT = SAL / 'fotogramas'; FOT.mkdir(parents=True, exist_ok=True)
for viejo in list(FOT.glob('*.jpg')) + list(SAL.glob('lamina-*.jpg')): viejo.unlink()

with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(['ffmpeg', '-v', 'error', '-skip_frame', 'default', '-i', a.video, '-vf', f"fps={1 / a.cada},scale='min(1600,iw)':-2", '-q:v', '3', f'{tmp}/%05d.jpg'], check=True)
    todos = sorted(pathlib.Path(tmp).glob('*.jpg')); antes = None; guardados = []
    for i, f in enumerate(todos):
        mini = Image.open(f).convert('L').resize((96, 60))
        if antes is None or ImageStat.Stat(ImageChops.difference(mini, antes)).mean[0] >= a.umbral:
            s = int(i * a.cada); n = FOT / f'{len(guardados) + 1:04d}_{s // 60:02d}m{s % 60:02d}s.jpg'
            shutil.copy(f, n); guardados.append((s, n)); antes = mini
if not guardados: sys.exit('El vídeo no tiene fotogramas')

w0, h0 = Image.open(guardados[0][1]).size; vertical = h0 > w0
col, fil = (6, 2) if vertical else (3, 4); aw = 300 if vertical else 620; ah = round(aw * h0 / w0)
letra = ImageFont.load_default(20)
for k in range(0, len(guardados), col * fil):
    trozo = guardados[k:k + col * fil]; lam = Image.new('RGB', (col * aw, -(-len(trozo) // col) * (ah + 28)), 'white'); d = ImageDraw.Draw(lam)
    for j, (s, f) in enumerate(trozo):
        x, y = j % col * aw, j // col * (ah + 28)
        d.text((x + 6, y + 3), f'{s // 60}:{s % 60:02d}', fill='black', font=letra); lam.paste(Image.open(f).convert('RGB').resize((aw - 6, ah)), (x, y + 28))
    lam.save(SAL / f'lamina-{k // (col * fil) + 1:02d}.jpg', quality=80)
with open(SAL / 'indice.csv', 'w', newline='', encoding='utf-8') as f:
    c = csv.writer(f); c.writerow(['minuto', 'archivo', 'pagina', 'que_hay']); c.writerows([f'{s // 60}:{s % 60:02d}', n.name, '', ''] for s, n in guardados)
print(f'{len(todos)} fotogramas mirados, {len(guardados)} pantallas distintas, {len(list(SAL.glob("lamina-*.jpg")))} láminas en {SAL}')
