#!/usr/bin/env python3
"""Dibujos de servicio que se trazan solos: de cada clip de Kling (papel en blanco -> dibujo terminado, 1440x1440, 121 fotogramas)
sale un WebP animado que se reproduce una vez y se queda en el dibujo final.
uso: python3 herramientas/trazos.py <carpeta con <servicio>.mp4> <carpeta con <servicio>.png (dibujo final)> <web/public/assets/img/dibujos> [#papel]
Cada fotograma se iguala al papel de la web (como en fotogramas.py) y el papel se aplana, para que solo cambie el trazo.
Necesita ffmpeg y Pillow."""
import pathlib, shutil, subprocess, sys, tempfile
from PIL import Image
CLIPS, FINALES, OUT = (pathlib.Path(a) for a in sys.argv[1:4])
OUT.mkdir(parents=True, exist_ok=True)
PAPEL = tuple(int((sys.argv[4] if len(sys.argv) > 4 else '#ffffff').lstrip('#')[i:i + 2], 16) for i in (0, 2, 4))      # el fondo exacto de la web
TAM = [('', 880), ('-m', 560)]       # sufijo y lado en píxeles
PASO, MS = 2, 62                     # uno de cada dos fotogramas, 62 ms cada uno: unos 3,8 s


def igualar(im):
    """Iguala el papel y lleva a papel exacto lo que es casi papel, con una rodilla suave."""
    w, h = im.size
    franja = im.crop((0, 0, max(8, w // 16), h)).resize((4, 32))
    lut = []
    for canal, meta in zip(franja.split(), PAPEL):
        vals = sorted(canal.tobytes()); medido = max(1, vals[len(vals) // 2])
        for v in range(256):
            e = min(255.0, v * meta / medido)
            if e >= meta - 5: e = meta
            elif e > meta - 16: e = e + (e - (meta - 16)) / 11 * (meta - e)
            lut.append(round(e))
    return im.point(lut)


for mp4 in sorted(CLIPS.glob('*.mp4')):
    n = mp4.stem
    final = igualar(Image.open(FINALES / f'{n}.png').convert('RGB'))
    for sfx, lado in TAM:
        tmp = pathlib.Path(tempfile.mkdtemp())
        subprocess.run(['ffmpeg', '-v', 'error', '-i', str(mp4), '-vf', f"select='not(mod(n\\,{PASO}))',scale={lado}:{lado}:flags=lanczos", '-vsync', '0', str(tmp / '%03d.png')], check=True)
        fr = [igualar(Image.open(f).convert('RGB')) for f in sorted(tmp.glob('*.png'))]
        fr = fr[1:-1] + [final.resize((lado, lado), Image.LANCZOS)]          # empieza ya con trazo y acaba en el dibujo nítido
        dur = [MS] * (len(fr) - 1) + [400]
        dst = OUT / f'{n}-traza{sfx}.webp'
        fr[0].save(dst, 'WEBP', save_all=True, append_images=fr[1:], duration=dur, loop=1, quality=66, method=4, minimize_size=True)
        shutil.rmtree(tmp)
        print(dst.name, len(fr), 'fotogramas', dst.stat().st_size // 1024, 'KB')
