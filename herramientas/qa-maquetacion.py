"""Comprobación de maquetación antes de cada publicación (heredada de Palanca, 14 dic 2026).
# Requisitos: pip install playwright && python -m playwright install chromium
Uso: python3 herramientas/qa-maquetacion.py [carpeta_de_la_web]   (por defecto ./dist)
Sirve la carpeta en :4200 si hace falta y revisa cada página .html a 390 y 1280 px.
Falla con: cosas más anchas que su tarjeta, barras que tapan botones, pestañas que tocan el borde,
franjas pegajosas sin fondo y desplazamiento lateral. Páginas concretas: QA_PAGES="index.html,servicios.html#precio"."""
import asyncio, subprocess, sys, time, urllib.request, os, glob
from playwright.async_api import async_playwright
ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'dist'); B = 'http://localhost:4200/'
_pages = os.environ.get('QA_PAGES')
if _pages: _list = [p.strip() for p in _pages.split(',') if p.strip()]
else: _list = sorted(os.path.relpath(p, ROOT).replace(os.sep, '/') for p in glob.glob(os.path.join(ROOT, '**', '*.html'), recursive=True))
SCREENS = [(p.replace('/', '_').replace('.html', '') or 'portada', p, None) for p in _list]
JS = r"""
async () => {
  const out = [], vis = (e) => { if (e.checkVisibility && !e.checkVisibility()) return false; /* folded <details>, display:none ancestors */ const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .05; };
  const name = (e) => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' "' + (e.innerText || e.value || e.placeholder || '').trim().slice(0, 28) + '"');
  // an open sheet is the screen: a dialog, or Marta as a bottom sheet on a phone
  const sheet = document.querySelector('.marta:not([hidden])');
  const root = document.querySelector('dialog[open]') || (sheet && innerWidth < 900 ? sheet : document.body);
  if (document.querySelector('.wait')) out.push('la pantalla se ha quedado cargando');
  if (document.documentElement.scrollWidth - innerWidth > 1) out.push('la página se desplaza de lado ' + (document.documentElement.scrollWidth - innerWidth) + 'px');
  for (const e of document.querySelectorAll('body *')) { if (getComputedStyle(e).position !== 'fixed' || !vis(e) || e.closest('dialog') || e.matches('.skip')) continue; const r = e.getBoundingClientRect(); if (r.top > innerHeight + 4 || r.bottom < -4) out.push('elemento fijo que se va con la página: ' + name(e)); }
  // 00. floating things must not sit on each other (the tab bar, the Marta button, the buy bar)
  { const fl = [...document.querySelectorAll('body *')].filter((e) => getComputedStyle(e).position === 'fixed' && vis(e) && !e.closest('dialog') && !e.matches('.skip, .marta') && e.getBoundingClientRect().height < innerHeight * .5);
    for (let i = 0; i < fl.length; i++) for (let j = i + 1; j < fl.length; j++) { if (fl[i].contains(fl[j]) || fl[j].contains(fl[i])) continue; const a = fl[i].getBoundingClientRect(), b = fl[j].getBoundingClientRect(), w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 2 && h > 2) out.push('dos elementos flotantes se pisan: ' + name(fl[i]).slice(0, 34) + ' y ' + name(fl[j]).slice(0, 34)); } }
  // 0. cards that sit side by side must not run into each other
  for (const row of document.querySelectorAll('.board, .cols, .oplans, .acct, .fleet__sum, .trio, .fleet__see, .auth, .off, .pxp__row, .pol, .lever, .offers, .addoffer, .tiles, .tres, .won__grid, .shut, .open__grid, .planes4, .bz-four, .bz-hero__in, .fp__rows li, .hoy__id')) { const kids = [...row.children].filter((k) => vis(k) && !['absolute', 'fixed'].includes(getComputedStyle(k).position)).map((k) => [k, k.getBoundingClientRect()]);
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) { const a = kids[i][1], b = kids[j][1], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 3 && h > 3) out.push('se pisan dos bloques: ' + name(kids[i][0]).slice(0, 40) + ' y ' + name(kids[j][0]).slice(0, 40)); } }
  // 0b. text cut off by its own box
  for (const e of root.querySelectorAll('h1, h2, h3, .dash__chips, .over')) { if (!vis(e) || e.closest('.sr, [aria-hidden=true]')) continue; const s = getComputedStyle(e); if ((s.overflowX === 'hidden' || s.overflowX === 'clip') && e.scrollWidth > e.clientWidth + 2) out.push('texto cortado: ' + name(e)); const r = e.getBoundingClientRect(), pr = e.parentElement.getBoundingClientRect(); if (r.right > pr.right + 2 && r.width > 0) out.push('texto que se sale de su bloque: ' + name(e)); }
  // 1. nothing wider than its card
  for (const e of root.querySelectorAll('input, textarea, select, button, .btn, table, img, pre')) { if (!vis(e) || e.closest('.obj, [aria-hidden=true]')) continue;   /* decoration, hidden from readers, may bleed out of its card on purpose */
    const box = e.parentElement.closest('.card, .panel, .callcard, .mailcard, .draft, .modal, .oplan, .fact, form, section, article'); if (!box) continue;
    const a = e.getBoundingClientRect(), b = box.getBoundingClientRect(); if (a.right > b.right + 1.5 || a.left < b.left - 1.5) out.push('se sale de su marco: ' + name(e)); }
  // 2. tab rows: every label fits and the last one keeps air
  for (const row of root.querySelectorAll('.seg2, .tabs, .otabs, .tiers')) { if (!vis(row)) continue; const rr = row.getBoundingClientRect();
    for (const c of row.children) { if (!vis(c)) continue; const r = c.getBoundingClientRect(); if (c.scrollWidth > c.clientWidth + 1) out.push('etiqueta cortada: ' + name(c)); if (r.right > rr.right - 2 || r.left < rr.left + 2) out.push('pestaña pegada al borde: ' + name(c)); } }
  // 4. every control can be brought into view without something on top of it
  const sc = root.matches('dialog') ? root.querySelector('.modal__body') : null;
  for (const e of root.querySelectorAll('button, a.btn, input:not([type=hidden]), textarea, select')) { if (!vis(e) || e.closest('.sell__bar, .tabs, .nav, header.bar, .marta-fab, .road')) continue;
    e.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise((r) => setTimeout(r, 35)); const r = e.getBoundingClientRect(); if (r.width < 2) continue;
    const top = document.elementFromPoint(Math.min(innerWidth - 2, Math.max(1, r.left + r.width / 2)), Math.min(innerHeight - 2, Math.max(1, r.top + r.height / 2)));
    if (top && top !== e && !e.contains(top) && !top.contains(e) && !(top.closest('label') && top.closest('label').contains(e))) out.push('tapado por ' + name(top).slice(0, 40) + ': ' + name(e)); }
  // 3. sticky and fixed strips need a ground
  for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); if ((s.position !== 'sticky' && s.position !== 'fixed') || !vis(e) || e.closest('dialog') || !e.innerText?.trim() || e.matches('header.nav') || e.getBoundingClientRect().width < innerWidth * .6 || e.getBoundingClientRect().height > innerHeight * .6 || scrollY < 40) continue;
    const m = s.backgroundColor.match(/[\d.]+/g) || [], alpha = m.length > 3 ? +m[3] : (s.backgroundColor === 'transparent' ? 0 : 1);
    if (alpha < .6 && s.backdropFilter === 'none' && (s.webkitBackdropFilter || 'none') === 'none' && s.backgroundImage === 'none') out.push('franja fija sin fondo: ' + name(e)); }
  return [...new Set(out)];
}"""
async def main():
    try: urllib.request.urlopen(B, timeout=1)
    except Exception: subprocess.Popen([sys.executable, '-m', 'http.server', '4200'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    bad = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or ('/opt/pw-browsers/chromium' if os.path.exists('/opt/pw-browsers/chromium') else None))
        MID = {'resumen', 'poliza', 'llamada', 'ofertas', 'comparar', 'flota', 'cuenta', 'venta', 'lote-vacio', 'subir', 'portada', 'chequeo', 'resultado', 'empresas', 'hoy-apertura'}   # a tablet, or half a laptop screen
        for w, h in [(390, 760), (820, 1000), (1280, 800)]:
            for label, url, click, *more in SCREENS:
                if w == 820 and label not in MID: continue
                pg = await b.new_page(viewport={'width': w, 'height': h}); errs = []
                pg.on('pageerror', lambda e: errs.append('error de script: ' + str(e)[:90]))
                await pg.goto(B + url); await pg.wait_for_timeout(1300)
                if click:
                    el = pg.locator(click).locator('visible=true').first
                    if await el.count(): await el.scroll_into_view_if_needed(); await el.click(); await pg.wait_for_timeout(700)
                    else: errs.append('no encuentro el botón para abrir: ' + click)
                    if more:
                        if more[0]: await pg.locator(more[0]).locator('visible=true').first.click()
                        await pg.wait_for_timeout(more[1])
                found = errs + await pg.evaluate(JS)
                if os.environ.get('QA_SHOTS'): await pg.screenshot(path=f"{os.environ['QA_SHOTS']}/{label}-{w}.jpg", type='jpeg', quality=60)
                for f in found: print(f'[{w}] {label}: {f}')
                bad += len(found); await pg.close()
        await b.close()
    print('FALLOS:', bad); sys.exit(1 if bad else 0)
asyncio.run(main())
