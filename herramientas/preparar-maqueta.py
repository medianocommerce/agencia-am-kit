#!/usr/bin/env python3
"""De la web terminada a la versión que se enseña al cliente: carpeta y zip para Cloudflare Pages.

uso:  python3 herramientas/preparar-maqueta.py <web/public> --cliente "InSol Renovables" --caduca 2027-01-31 --salida /tmp/insol-maqueta
                                               [--papel #f5f4ef] [--tinta #1f0c49] [--quitar pendientes] [--sin-traza nombre,cuenta]

Lo que Manu decidió para enseñar una web antes de la reunión:
  - etiqueta fija «Maqueta» en todas las páginas, en la pestaña y en una nota al pie; precios orientativos y nada se envía;
  - no indexable (meta, cabecera y robots.txt), sin datos estructurados ni dirección canónica;
  - caduca el día indicado, en el servidor (_worker.js de Pages) y en el navegador;
  - código compactado, sin comentarios y sin rastro de herramientas ni de nombres de cuenta;
  - cada estilo y script lleva la huella de su contenido (?v=...), para que una versión nueva se vea al momento.
La web tiene que saber que es una maqueta: con <html data-maqueta> el asistente contesta con respuestas preparadas y los
formularios no envían. Si hay formularios y ningún script lee «maqueta», esto falla.
Trabaja sobre una copia de tu disco, nunca sobre /mnt/project-files: esa carpeta añade a las imágenes un sello con el nombre
de la herramienta. Necesita esbuild (npm i -g esbuild, o npx)."""
import argparse, datetime, hashlib, html as H, json, pathlib, re, shutil, subprocess, sys, zipfile
MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split()
ap = argparse.ArgumentParser()
ap.add_argument('web'); ap.add_argument('--cliente', required=True); ap.add_argument('--caduca', required=True); ap.add_argument('--salida', required=True)
ap.add_argument('--agencia', default='A&M'); ap.add_argument('--papel', default='#ffffff'); ap.add_argument('--tinta', default='#111111')
ap.add_argument('--quitar', default='pendientes', help='rutas internas que no salen, separadas por comas'); ap.add_argument('--sin-traza', default='')
a = ap.parse_args()
WEB, OUT = pathlib.Path(a.web).resolve(), pathlib.Path(a.salida).resolve()
if not (WEB / 'index.html').exists(): sys.exit(f'No hay index.html en {WEB}')
if str(WEB).startswith('/mnt/project-files'): sys.exit('Copia antes la web a tu disco: la carpeta compartida marca las imágenes con el nombre de la herramienta')
if OUT == WEB or WEB in OUT.parents or OUT in WEB.parents: sys.exit('La salida tiene que estar fuera de la web')
if OUT.exists():
    if not (OUT / 'caducada').is_dir(): sys.exit(f'{OUT} ya existe y no parece una maqueta anterior: elige otra carpeta')
    shutil.rmtree(OUT)
dia = datetime.date.fromisoformat(a.caduca)
if dia < datetime.date.today(): sys.exit(f'La fecha {a.caduca} ya ha pasado')
FIN = int(datetime.datetime(dia.year, dia.month, dia.day, 23, tzinfo=datetime.timezone.utc).timestamp() * 1000)
FECHA = f'{dia.day} de {MESES[dia.month - 1]} de {dia.year}'; AG, CL = H.escape(a.agencia), H.escape(a.cliente)
fuera = {x.strip().strip('/') for x in a.quitar.split(',') if x.strip()} | {'sitemap.xml', '_redirects', 'llms.txt'}
shutil.copytree(WEB, OUT, ignore=lambda d, ns: [n for n in ns if pathlib.Path(d) == WEB and n in fuera])
fallos = []

CADUCADA = f'''<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow, noarchive"><title>Esta maqueta ya no está disponible</title>
<style>body{{margin:0;min-height:100svh;display:grid;place-items:center;padding:2rem;box-sizing:border-box;background:{a.papel};color:{a.tinta};font:1.0625rem/1.55 system-ui,sans-serif}}main{{max-width:34rem}}h1{{font-size:clamp(1.75rem,1.2rem + 2.4vw,2.6rem);line-height:1.12;margin:0 0 1rem}}</style></head>
<body><main><h1>Esta maqueta ya no está disponible.</h1><p>{AG} la preparó para {CL} y estuvo abierta hasta el {FECHA}.</p><p>Si quieres volver a verla, pídenosla y te la abrimos de nuevo.</p></main></body></html>
'''
ETIQUETA = f'''<style>.am-maqueta{{position:fixed;left:0;top:50%;z-index:2147483000;writing-mode:vertical-rl;transform:translateY(-50%) rotate(180deg);font:500 13px/1 system-ui,sans-serif;white-space:nowrap;background:{a.tinta};color:{a.papel};padding:.7rem .3rem;border-radius:4px 0 0 4px;pointer-events:none}}.am-nota{{margin:0;padding:1rem 1.25rem 6rem;background:{a.tinta};color:{a.papel};font:15px/1.5 system-ui,sans-serif}}@media(max-width:760px){{.am-maqueta{{padding:.6rem .15rem}}}}</style>
<p class="am-nota">Maqueta de {AG} para {CL}. No es la web publicada: los precios son orientativos y los formularios no envían nada. Disponible hasta el {FECHA}.</p><p class="am-maqueta">Maqueta · {AG}</p>
<script src="/am-maqueta.js"></script>
'''
hay_form = False
for p in OUT.rglob('*.html'):
    s = re.sub(r'<!--.*?-->', '', p.read_text(encoding='utf-8'), flags=re.S); hay_form |= '<form' in s
    if not re.search(r'<html[^>]*data-maqueta', s): s = re.sub(r'<html\b', '<html data-maqueta', s, count=1)
    s = re.sub(r'<title>(?!Maqueta)', '<title>Maqueta · ', s, count=1)
    s = re.sub(r'\s*<meta name="robots"[^>]*>', '', s); s = s.replace('</title>', '</title>\n<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">', 1)
    s = re.sub(r'\s*<link rel="canonical"[^>]*>|\s*<meta property="og:[^>]*>|\s*<meta name="generator"[^>]*>|\s*<script type="application/ld\+json">.*?</script>', '', s, flags=re.S)
    if '</body>' not in s: fallos.append(f'{p.relative_to(OUT)}: sin </body>, no se puede poner la etiqueta')
    p.write_text(s.replace('</body>', ETIQUETA + '</body>', 1), encoding='utf-8')
(OUT / 'caducada').mkdir(); (OUT / 'caducada/index.html').write_text(CADUCADA, encoding='utf-8')
(OUT / 'am-maqueta.js').write_text(f"if(Date.now()>{FIN}&&!location.pathname.startsWith('/caducada'))location.replace('/caducada/');\n", encoding='utf-8')
if hay_form and not any('maqueta' in p.read_text(encoding='utf-8', errors='replace') for p in OUT.rglob('*.js') if p.name != 'am-maqueta.js'):
    fallos.append('hay formularios y ningún script lee «maqueta»: podrían enviar datos de verdad')

ESB = [shutil.which('esbuild')] if shutil.which('esbuild') else ['npx', '--yes', 'esbuild']
cod = [str(p) for e in ('*.js', '*.css') for p in OUT.rglob(e)]
r = subprocess.run(ESB + cod + ['--minify', '--legal-comments=none', '--log-level=error', f'--outdir={OUT}', f'--outbase={OUT}', '--allow-overwrite', '--loader:.woff2=copy'], capture_output=True, text=True)
if r.returncode: sys.exit('esbuild ha fallado:\n' + r.stderr[:1500])

def huella(m):
    f = OUT / m.group(2).lstrip('/')
    return f'{m.group(1)}="{m.group(2)}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}"' if f.is_file() else m.group(0)
for p in OUT.rglob('*.html'):
    p.write_text(re.sub(r'\b(href|src)="(/[^"?#]+\.(?:css|js))(?:\?[^"]*)?"', huella, p.read_text(encoding='utf-8')), encoding='utf-8')

CAB = {'X-Robots-Tag': 'noindex, nofollow, noarchive, nosnippet', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'X-Frame-Options': 'DENY',
       'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"}
(OUT / '_headers').write_text('/*\n' + ''.join(f'  {k}: {v}\n' for k, v in CAB.items()), encoding='utf-8')
(OUT / 'robots.txt').write_text('User-agent: *\nDisallow: /\n', encoding='utf-8')
(OUT / '_worker.js').write_text(f'''const FIN={FIN},CAB={json.dumps(CAB)},AVISO={json.dumps(CADUCADA, ensure_ascii=False)};
export default{{async fetch(q,env){{if(Date.now()>FIN)return new Response(AVISO,{{status:410,headers:{{...CAB,"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}}});
const r=await env.ASSETS.fetch(q),h=new Headers(r.headers);for(const k in CAB)h.set(k,CAB[k]);return new Response(r.body,{{status:r.status,statusText:r.statusText,headers:h}});}}}};
''', encoding='utf-8')

archivos = [p for p in OUT.rglob('*') if p.is_file()]; mayor = max(archivos, key=lambda p: p.stat().st_size)
if len(archivos) > 1000: fallos.append(f'{len(archivos)} archivos: Cloudflare admite 1.000 al arrastrar')
if mayor.stat().st_size > 25 * 2**20: fallos.append(f'{mayor.relative_to(OUT)} pesa más de 25 MiB')
ZIP = OUT.parent / (OUT.name + '.zip'); ZIP.unlink(missing_ok=True)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(archivos): z.write(p, p.relative_to(OUT).as_posix())
print(f'{len(archivos)} archivos. Caduca al acabar el {FECHA}.\ncarpeta {OUT}\nzip     {ZIP} ({ZIP.stat().st_size / 2**20:.1f} MB)')
if fallos: print('FALLOS:\n  ' + '\n  '.join(fallos)); sys.exit(1)
print('Ahora, antes de subir nada:\n  python3 herramientas/qa-criticas.py ' + str(OUT) + ' --maqueta' + (f' --sin-traza {a.sin_traza}' if a.sin_traza else ''))
