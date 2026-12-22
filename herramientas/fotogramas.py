#!/usr/bin/env python3
"""Fotogramas de la historia con scroll, a partir del guion (plantillas/historia-con-scroll/guion.json).

uso:  python3 herramientas/fotogramas.py <guion.json> <carpeta de imágenes clave> <web/public/assets/historia> [--clips <carpeta>]

Imágenes clave: k0.png, k1.png... (o K0.png). Salen fijas a 1920 y 1280 px. Sin --clips solo hace esto: basta para la
historia en fotos fijas que Manu valida antes de pagar los clips.
Clips: c01.mp4, c12.mp4... con los nombres del guion (Kling, 1920x1080, 121 fotogramas). De cada uno salen 61 fotogramas a
1600x900 y 41 a 960x540 para el móvil, de dos en dos por archivo WebP.
Cada imagen se iguala al papel del guion, medido en la franja izquierda, donde nunca hay dibujo: así el vídeo, las fijas y
el fondo de la página son el mismo papel. Por eso los dibujos se piden siempre con la izquierda vacía.
Necesita ffmpeg y Pillow."""
import argparse, json, pathlib, shutil, subprocess, sys, tempfile
from PIL import Image
ap = argparse.ArgumentParser(); ap.add_argument('guion'); ap.add_argument('claves'); ap.add_argument('salida'); ap.add_argument('--clips')
a = ap.parse_args()
G = json.loads(pathlib.Path(a.guion).read_text(encoding='utf-8')); CLAVES, OUT = pathlib.Path(a.claves), pathlib.Path(a.salida)
rgb = lambda h: tuple(int(h.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))
PAPEL, OSCURO, OSCURAS = rgb(G['papel']), rgb(G.get('oscuro', '#000000')), set(G.get('imagenes_oscuras', []))
FIJAS = sorted({g[x] for g in G['tramos'] for x in ('hold', 'a', 'b') if g.get(x)})
CLIPS = sorted({g['clip'] for g in G['tramos'] if g.get('clip')})
OUT.mkdir(parents=True, exist_ok=True)


def igualar(im, objetivo=PAPEL):
    """Lleva el papel medido en la franja izquierda al color objetivo, canal a canal."""
    w, h = im.size
    franja = im.crop((0, 0, max(8, w // 16), h)).resize((4, 32))
    lut = []
    for canal, meta in zip(franja.split(), objetivo):
        vals = sorted(canal.tobytes()); medido = max(1, vals[len(vals) // 2])
        lut += [min(255, round(v * meta / medido)) for v in range(256)]
    return im.point(lut)


for k in FIJAS:
    f = next((CLAVES / n for n in (f'{k}.png', f'{k.upper()}.png', f'{k}.jpg') if (CLAVES / n).exists()), None)
    if not f: sys.exit(f'Falta la imagen clave {k}.png en {CLAVES}')
    im = igualar(Image.open(f).convert('RGB'), OSCURO if k in OSCURAS else PAPEL)
    if abs(im.width / im.height - 16 / 9) > .02: sys.exit(f'{f.name} no es 16:9')
    for ancho in (1920, 1280): im.resize((ancho, ancho * 9 // 16), Image.LANCZOS).save(OUT / f'{k}-{ancho}.webp', 'WEBP', quality=86, method=5)
print('imágenes fijas:', ', '.join(FIJAS))
if not a.clips: sys.exit()

faltan = [c for c in CLIPS if not (pathlib.Path(a.clips) / f'{c}.mp4').exists()]
if faltan: sys.exit('Faltan clips: ' + ', '.join(faltan))
for c in CLIPS:
    for sfx, paso, (w, h) in [('', 2, (1600, 900)), ('-m', 3, (960, 540))]:      # sufijo, uno de cada cuántos, tamaño
        tmp = pathlib.Path(tempfile.mkdtemp())
        subprocess.run(['ffmpeg', '-v', 'error', '-i', str(pathlib.Path(a.clips) / f'{c}.mp4'), '-vf', f"select='not(mod(n\\,{paso}))',scale={w}:{h}:flags=lanczos", '-vsync', '0', str(tmp / '%03d.png')], check=True)
        fr = sorted(tmp.glob('*.png')); esperados = 41 if sfx else 61
        if len(fr) != esperados: sys.exit(f'{c}{sfx}: salen {len(fr)} fotogramas y el motor espera {esperados} (el clip tiene que durar 5 s a 24 por segundo)')
        dst = OUT / f'{c}{sfx}'
        if dst.exists(): shutil.rmtree(dst)
        dst.mkdir(parents=True)
        for j in range(0, len(fr), 2):
            hoja = Image.new('RGB', (w * 2, h))
            for n, x in ((j, 0), (min(j + 1, len(fr) - 1), w)): hoja.paste(igualar(Image.open(fr[n]).convert('RGB')), (x, 0))
            hoja.save(dst / f'{j // 2 + 1:03d}.webp', 'WEBP', quality=62, method=4)
        shutil.rmtree(tmp); print(c + sfx, len(fr), 'fotogramas,', sum(f.stat().st_size for f in dst.glob('*.webp')) // 1024, 'KB')
