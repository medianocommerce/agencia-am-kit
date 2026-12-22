#!/usr/bin/env python3
"""Las críticas de Manu, convertidas en comprobaciones. Completa a qa-maquetacion.py; no la sustituye.

uso:  python3 herramientas/qa-criticas.py <carpeta de la web> [--maqueta] [--paginas index.html,servicios/x/index.html]
                                          [--sin-traza palabra,palabra] [--json informe.json]
  --maqueta     comprueba además lo que exige una versión para enseñar al cliente: no indexable, etiqueta «Maqueta»,
                sin rastro de herramientas y sin caché que deje ver una versión vieja.
  --abrir       selector del botón del asistente: lo abre en el móvil y mira si el campo se ve con el teclado abierto.
  --sin-traza   palabras extra que no pueden salir (por ejemplo el nombre de la cuenta).

Cada aviso lleva el número de la crítica en docs/proceso/criticas-de-manu.md.
FALLO: se arregla antes de enseñar nada. MIRAR: lo decide una persona o el agente revisor con la captura delante.
Requisitos: pip install playwright && python -m playwright install chromium"""
import argparse, asyncio, collections, functools, http.server, json, os, pathlib, re, sys, threading
from playwright.async_api import async_playwright

ap = argparse.ArgumentParser()
ap.add_argument('web'); ap.add_argument('--maqueta', action='store_true'); ap.add_argument('--paginas')
ap.add_argument('--sin-traza', default=''); ap.add_argument('--abrir', help='botón que abre el asistente en el móvil, para probarlo con el teclado abierto'); ap.add_argument('--json')
a = ap.parse_args()
WEB = pathlib.Path(a.web).resolve()
if not WEB.is_dir(): sys.exit(f'No existe la carpeta {WEB}')
PAGINAS = [p.strip() for p in a.paginas.split(',')] if a.paginas else sorted(p.relative_to(WEB).as_posix() for p in WEB.rglob('*.html'))
if not PAGINAS: sys.exit('No hay páginas .html en esa carpeta')

fallos, mirar, anchos = (collections.defaultdict(set) for _ in range(3))     # (crítica, texto) -> páginas; y a qué anchos
def anota(tabla, critica, texto, donde, ancho=None):
    tabla[(critica, texto)].add(donde)
    if ancho: anchos[(critica, texto)].add(ancho)

# ---------- 1. Lo que se ve en el código ----------
TRAZA = r'\bclaude\b|anthropic|higgsfield|nano.?banana|\bkling|c2pa|jumbf|midjourney|(?-i:OpenAI)|copilot|21st\.dev'
extra = [re.escape(x.strip()) for x in a.sin_traza.split(',') if x.strip()]
TRAZA = re.compile('|'.join([TRAZA] + extra), re.I)
TRAZAB = re.compile(TRAZA.pattern.encode(), re.I)
FRASES = re.compile(r'soluciones integrales|comprometidos con|en el coraz[óo]n de|de vanguardia|sin duda alguna|lleva(r|mos)? tu .{3,25} al siguiente nivel|transformamos tu|tu socio de confianza|potencia tu|descubre c[óo]mo', re.I)
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2728\u2705\u26A1]')
VISTAS = re.compile(r'<script.*?</script>|<style.*?</style>|<!--.*?-->|<[^>]+>', re.S)
FUENTES_QUEMADAS = {'inter', 'roboto', 'arial', 'open sans', 'lato', 'poppins', 'montserrat', 'kodchasan', 'bai jamjuree', 'jura', 'times new roman', 'space grotesk'}
TEXTO = {'.html', '.css', '.js', '.json', '.txt', '.svg', '.xml', '.webmanifest', ''}

for p in WEB.rglob('*'):
    if not p.is_file() or 'node_modules' in p.parts: continue
    rel = p.relative_to(WEB).as_posix()
    if a.maqueta:
        b = p.read_bytes()
        m = TRAZA.search(b.decode('utf-8', 'replace')) if p.suffix in TEXTO else TRAZAB.search(b)
        if m: anota(fallos, 20, f'rastro de herramientas o nombres: «{m.group(0) if isinstance(m.group(0), str) else m.group(0).decode()}»', rel)
    if p.suffix != '.html': continue
    s = p.read_text(encoding='utf-8', errors='replace'); t = VISTAS.sub(' ', re.sub(r'<(blockquote|q)\b.*?</\1>', ' ', s, flags=re.S))      # las reseñas no se tocan
    for m in FRASES.finditer(t): anota(fallos, 4, f'frase de plantilla: «{m.group(0)}»', rel)
    for m in EMOJI.finditer(t): anota(fallos, 4, f'emoji usado como icono: {m.group(0)}', rel)
    if re.search(r'fonts\.(googleapis|gstatic)\.com|use\.typekit', s): anota(mirar, 5, 'la tipografía se carga desde fuera: alójala en la web', rel)
    if a.maqueta:
        if not re.search(r'<meta name="robots"[^>]*noindex', s): anota(fallos, 19, 'página indexable', rel)
        if 'maqueta' not in t.lower() and '/caducada' not in '/' + rel: anota(fallos, 19, 'sin la etiqueta «Maqueta»', rel)

# Un estilo o script sin huella en la dirección no puede quedarse guardado en el navegador (crítica 21).
cab = WEB / '_headers'
if cab.exists():
    for bloque in re.split(r'\n(?=/)', cab.read_text(encoding='utf-8')):
        ruta = bloque.strip().split('\n')[0]; m = re.search(r'Cache-Control:.*?max-age=(\d+)', bloque, re.I)
        if m and int(m.group(1)) > 0 and re.match(r'/(\*|assets/(\*|css|js))', ruta):
            for p in WEB.rglob('*.html'):
                s = p.read_text(encoding='utf-8', errors='replace')
                if re.search(r'(?:href|src)="/[^"?]+\.(?:css|js)"', s) and not re.search(r'(?:href|src)="/[^"]+\.[0-9a-f]{8,}\.(?:css|js)"', s):
                    anota(fallos, 21, f'estilos y scripts sin huella de versión y con {m.group(1)} s de caché ({ruta}): se verá la versión vieja', p.relative_to(WEB).as_posix())

# ---------- 2. Lo que se ve en pantalla ----------
JS_COMUN = r"""
async () => {
  const alto = document.documentElement.scrollHeight;                                    // recorre la página: imágenes perezosas y entradas al bajar
  for (let y = 0; y < alto; y += innerHeight * .8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, alto > 12000 ? 25 : 45)); }
  await Promise.all([...document.images].filter((i) => !i.complete).map((i) => Promise.race([i.decode().catch(() => 0), new Promise((r) => setTimeout(r, 1500))])));
  scrollTo(0, 0); await new Promise((r) => setTimeout(r, 150));
  const vis = (e) => { if (e.checkVisibility && !e.checkVisibility({ checkOpacity: false, checkVisibilityCSS: true })) return false; const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const nombre = (e) => { const c = typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : ''; const t = (e.innerText || e.value || e.placeholder || e.alt || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 32); return e.tagName.toLowerCase() + c + (t ? ' "' + t + '"' : ''); };
  const medios = {}, pegados = [], fuentes = {}, out = [];
  for (const e of document.querySelectorAll('img, video, canvas, svg')) {
    const id = e.tagName === 'IMG' ? (e.currentSrc || e.src).split('/').pop().split('?')[0].replace(/(-m|-\d{3,4})?\.\w+$/, '') : e.tagName.toLowerCase() + ':' + ((e.closest('[class]') || e).getAttribute('class') || '').split(/\s+/)[0];
    const seccion = e.closest('section, header, footer, article'); const s = seccion ? (seccion.id || (seccion.getAttribute('class') || '').split(/\s+/)[0]) : '';
    const r = e.getBoundingClientRect(); if (e.tagName === 'svg' && r.width < 48 && r.width > 0) continue;
    if (e.closest('[data-solo-escritorio]')) continue;
    medios[id] = { ve: (medios[id] && medios[id].ve) || (vis(e) && r.width >= 48), s };
    if (e.tagName === 'IMG' && e.complete && !e.naturalWidth && e.getAttribute('src')) out.push(['F', 15, 'imagen rota: ' + (e.getAttribute('src') || '')]);
  }
  for (const e of document.querySelectorAll('body *')) if (getComputedStyle(e).position === 'sticky' && e.offsetHeight > 60) pegados.push((e.getAttribute('class') || e.tagName).split(/\s+/)[0]);
  for (const e of document.querySelectorAll('h1, h2, h3, p, li, button, a')) { if (!vis(e)) continue; const f = getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase(); fuentes[f] = (fuentes[f] || 0) + 1; }
  let chico = null, ch = 0; for (const e of document.querySelectorAll('p, li')) { if (!vis(e) || (e.innerText || '').length < 90) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 15) { ch++; chico = chico || nombre(e) + ' a ' + f + ' px'; } }
  if (ch) out.push(['M', 13, 'texto de lectura por debajo de 15 px, por ejemplo ' + chico]);
  // 16. nada se sale de la pantalla
  const de = document.documentElement; if (de.scrollWidth - innerWidth > 1) out.push(['F', 16, 'la página se desplaza de lado ' + (de.scrollWidth - innerWidth) + ' px']);
  const dentroDeTira = (e) => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (/auto|scroll/.test(s.overflowX)) return 'tira'; if (/hidden|clip/.test(s.overflowX)) return 'corta'; } return ''; };
  for (const e of document.querySelectorAll('h1, h2, h3, p, li, a, button, input, select, textarea, img, table, form')) { if (!vis(e) || getComputedStyle(e).position === 'fixed' || e.closest('[aria-hidden=true], .skip, .sr-only, .sr')) continue; const d = dentroDeTira(e); if (d === 'tira') continue; const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1.5 && r.left < innerWidth) out.push([d ? 'M' : 'F', 16, (d ? 'queda cortado por la derecha ' : 'se sale de la pantalla ') + Math.round(r.right - innerWidth) + ' px: ' + nombre(e)]); }
  if (innerWidth < 700) { const bajos = {};
    for (const e of document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]), textarea, select')) if (parseFloat(getComputedStyle(e).fontSize) < 16) out.push(['F', 14, 'campo con letra menor de 16 px (el iPhone hace zoom al tocarlo): ' + nombre(e)]);
    for (const e of document.querySelectorAll('button, a, input[type=checkbox], input[type=radio], summary')) { if (!vis(e)) continue; const s = getComputedStyle(e); if (s.display === 'inline' && e.tagName === 'A') continue; const caja = e.closest('label') || e; const r = caja.getBoundingClientRect(); if (r.height < 40 && r.width < 200) bajos[nombre(e).split(' "')[0]] = Math.round(r.height); }
    for (const k in bajos) out.push(['M', 13, 'botón o enlace bajo para el dedo: ' + k + ' (' + bajos[k] + ' px)']);
  }
  return { medios, pegados: [...new Set(pegados)], fuentes, out };
}"""
# Con el teclado abierto quedan unos 400 px: el campo enfocado tiene que verse y nada fijo puede taparlo (crítica 14).
JS_CAMPO = r"""
async (i) => { const e = [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]), textarea')].filter((x) => x.checkVisibility && x.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && !x.closest('[inert], [aria-hidden=true]'))[i]; if (!e) return null;
  e.focus({ preventScroll: false }); e.scrollIntoView({ block: 'nearest', behavior: 'instant' }); await new Promise((r) => setTimeout(r, 250)); const r = e.getBoundingClientRect(); const n = (e.name || e.id || e.placeholder || e.type);
  if (r.bottom > innerHeight + 2 || r.top < -2) return 'con el teclado abierto no se ve el campo «' + n + '»';
  const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (t && t !== e && !e.contains(t) && !t.contains(e) && !(e.closest('label') && e.closest('label').contains(t))) return 'con el teclado abierto algo tapa el campo «' + n + '»'; return ''; }"""

class Mudo(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Mudo, directory=str(WEB)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{srv.server_port}/'
FUENTES = collections.Counter()
CHROMIUM = os.environ.get('CHROMIUM') or next((x for x in ('/opt/pw-browsers/chromium',) if os.path.exists(x)), None)   # en la nube de Claude ya viene instalado

async def una(br, sem, pag):
    vistas = {}
    async with sem:
        for ancho, alto in ((1280, 800), (390, 780), (320, 640)):
            movil = ancho < 700
            cx = await br.new_context(viewport={'width': ancho, 'height': alto}, is_mobile=movil, has_touch=movil)
            pg = await cx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:110]))
            url = BASE + re.sub(r'index\.html$', '', pag)
            await pg.goto(url, wait_until='load'); await pg.wait_for_timeout(300)
            r = vistas[ancho] = await pg.evaluate(JS_COMUN)
            for nivel, c, t in r['out']: anota(fallos if nivel == 'F' else mirar, c, t, pag, ancho)
            for e in errs: anota(fallos, 15, f'error de script: {e}', pag, ancho)
            if ancho == 1280: FUENTES.update(r['fuentes'])
            if ancho == 390:
                if a.abrir:      # con un clic del propio código: las barras del móvil se esconden al bajar y no siempre están a la vista
                    if await pg.evaluate("(q) => { const e = document.querySelector(q); if (e) e.click(); return !!e; }", a.abrir): await pg.wait_for_timeout(600)
                    else: anota(mirar, 14, f'no encuentro el botón del asistente: {a.abrir}', pag, 390)
                await pg.set_viewport_size({'width': 390, 'height': 400})
                for i in range(5):
                    t = await pg.evaluate(JS_CAMPO, i)
                    if t is None: break
                    if t: anota(fallos, 14, t, pag, 390)
            await cx.close()
    pc, mv = vistas[1280], vistas[390]
    for k, v in pc['medios'].items():
        if v['ve'] and not mv['medios'].get(k, {}).get('ve'): anota(mirar, 15, f'se ve en el ordenador y no en el móvil: {k}' + (f' (sección {v["s"]})' if v['s'] else ''), pag)
    for k in set(pc['pegados']) - set(mv['pegados']): anota(mirar, 18, f'efecto pegajoso solo en el ordenador: .{k}', pag)

async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=CHROMIUM); sem = asyncio.Semaphore(4)
        res = await asyncio.gather(*(una(br, sem, x) for x in PAGINAS), return_exceptions=True)
        for x, r in zip(PAGINAS, res):
            if isinstance(r, Exception): anota(fallos, 15, f'no se ha podido revisar: {str(r)[:120]}', x)
        await br.close()
asyncio.run(main())

for f, n in FUENTES.items():
    if f in FUENTES_QUEMADAS and n > 5: anota(mirar, 5, f'tipografía gastada o ya rechazada: {f}', 'toda la web')

def saca(titulo, tabla):
    print(f'\n{titulo}: {len(tabla)}')
    for (c, t), ps in sorted(tabla.items(), key=lambda x: (x[0][0], -len(x[1]))):
        ps = sorted(ps); print(f'  crítica {c:>2} · {t}{" [" + ", ".join(map(str, sorted(anchos[(c, t)]))) + " px]" if (c, t) in anchos else ""}  ({ps[0]}{f" y {len(ps) - 1} más" if len(ps) > 1 else ""})')
print(f'{len(PAGINAS)} páginas a 1280, 390 y 320 px. Tipografías: ' + ', '.join(f for f, _ in FUENTES.most_common(4)))
saca('MIRAR', mirar); saca('FALLOS', fallos)
if a.json: pathlib.Path(a.json).write_text(json.dumps({k: [dict(critica=c, que=t, paginas=sorted(ps)) for (c, t), ps in v.items()] for k, v in (('fallos', fallos), ('mirar', mirar))}, ensure_ascii=False, indent=1), encoding='utf-8')
sys.exit(1 if fallos else 0)
