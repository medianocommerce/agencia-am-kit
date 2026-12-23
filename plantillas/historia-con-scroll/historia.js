/* Historia de portada: una sola toma continua que cuenta la empresa y avanza con el scroll.
   Motor de la agencia, extraído de la web de InSol. Aquí no se toca nada por cliente: el guion va en la página, dentro de
   <script type="application/json" class="hist-guion">, y es el mismo archivo guion.json que lee herramientas/fotogramas.py.
   Sin este archivo la portada es una página quieta: el cartel y los capítulos con su imagen.
   Aquí se añade .hist--live: la escena se queda fija y el scroll mueve el dibujo.
   Con «reducir movimiento» la historia sigue (la mueve la mano del visitante), pero sin suavizado ni acercamientos propios.
   En las paradas se dibuja una imagen fija; entre paradas, los fotogramas de un clip (o un fundido si aún no han llegado). */
(() => {
  const root = document.querySelector('.hist');
  if (!root) return;
  const pin = root.querySelector('.hist-pin');
  const canvas = root.querySelector('canvas');
  const ctx = canvas && canvas.getContext && canvas.getContext('2d', { alpha: false });
  if (!pin || !ctx) return;   // versión quieta
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Guion ----------
     tramos, con su duración «d» en pantallas de scroll:
       { d, hold: 'k1', beat: 1 }                 parada en una imagen fija, con su capítulo
       { d, clip: 'c12', a: 'k1', b: 'k2', rev }  tramo entre dos imágenes con los fotogramas de un clip (rev: al revés)
       { d, clip: null, a: 'k1', b: 'k2' }        lo mismo con un fundido: así se enseña la historia antes de pagar los clips
       { d, wipe: true, a: 'k1', b: 'k6' }        barrido de una imagen a otra (como mucho uno)
     foco: dónde está el sujeto en cada imagen (0 a 1 de ancho y alto). ruta: carpeta de las imágenes. */
  let GUION;
  try { GUION = JSON.parse(root.querySelector('.hist-guion').textContent); } catch (e) { return; }   // sin guion, versión quieta
  const SEG = GUION.tramos, RUTA = (GUION.ruta || '/assets/historia').replace(/\/$/, '');
  const CLIPS = [...new Set(SEG.map((g) => g.clip).filter(Boolean))];
  const STILLS = [...new Set(SEG.flatMap((g) => [g.hold, g.a, g.b]).filter(Boolean))];
  const FOC = {}; STILLS.forEach((k) => { FOC[k] = (GUION.foco || {})[k] || [.5, .5]; });
  const DRIFT = calm ? 0 : .022;   // cuánto se acerca la cámara durante una parada
  const F = 16 / 9;

  const TOTAL = SEG.reduce((s, g) => s + g.d, 0);
  let acc = 0;
  SEG.forEach((g) => { g.p0 = acc / TOTAL; acc += g.d; g.p1 = acc / TOTAL; });
  const holds = SEG.filter((g) => g.hold);
  const wipe = SEG.find((g) => g.wipe);

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);

  /* ---------- Piezas del DOM ---------- */
  const beats = [...root.querySelectorAll('.beat')];
  const notes = [...root.querySelectorAll('.note')].map((el) => ({ el, beat: +el.dataset.beat, u: +el.dataset.u, v: +el.dataset.v, len: +el.dataset.len || .06 }));
  const rail = root.querySelector('.hist-rail');
  const header = document.querySelector('.site-header');
  const railItems = rail ? [...rail.querySelectorAll('li')] : [];
  const scan = root.querySelector('.hist-scan');
  const hint = root.querySelector('.hist-hint');
  const caption = root.querySelector('.hist-caption');
  // Lo que el barrido cruza a ras de suelo: cada marca cambia a letra clara cuando le pasa por encima.
  const marks = [...railItems, caption].filter(Boolean).map((el) => ({ el, x: 0, dark: false }));

  // Cada capítulo se ve desde un poco antes de su parada hasta un poco después.
  const windows = holds.map((g) => {
    const i = SEG.indexOf(g), prev = SEG[i - 1], next = SEG[i + 1];
    return { a: prev ? g.p0 - Math.min(.22, prev.d * .36) / TOTAL : -1, b: next ? g.p1 + Math.min(.2, next.d * .3) / TOTAL : 2, g };
  });
  railItems.forEach((li, i) => {
    const g = holds[i]; if (!g) return;
    li.style.setProperty('--at', ((g.p0 + g.p1) / 2).toFixed(4));
    const btn = li.querySelector('button');
    if (btn) btn.addEventListener('click', () => {
      const top = root.getBoundingClientRect().top + scrollY + lerp(g.p0, g.p1, .4) * (root.offsetHeight - pin.offsetHeight);
      scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Encuadre ---------- */
  const mqBand = matchMedia('(max-aspect-ratio: 6/5)');
  let band = mqBand.matches, W = 0, H = 0, box = null, pinW = 1, railTop = 1e4, headH = 0;
  const net = navigator.connection || {};
  const lite = !!net.saveData || /(^|-)2g$/.test(net.effectiveType || '');   // ahorro de datos: solo fotos fijas y fundidos
  const slow = net.effectiveType === '3g';                                    // red lenta: un fotograma de cada cuatro

  function size() {
    band = mqBand.matches;
    root.style.setProperty('--len', ((TOTAL * (band ? .88 : 1)) + 1).toFixed(2));
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (w && h && (w !== W || h !== H)) { canvas.width = W = w; canvas.height = H = h; }
    const c = canvas.getBoundingClientRect(), p = pin.getBoundingClientRect();
    box = { x: c.left - p.left, y: c.top - p.top, w: c.width, h: c.height }; pinW = p.width || 1;
    railTop = rail ? rail.offsetTop : p.height;
    marks.forEach((m) => { const r = m.el.getBoundingClientRect(); m.x = r.left + r.width / 2 - p.left; });
    pin.style.setProperty('--pw', pinW.toFixed(1) + 'px');   // ancho real de la escena (sin la barra de scroll), para la línea del barrido
    headH = header ? header.offsetHeight : 0;
    dirty = true;
  }

  // La «vista» es el trozo de la foto (en fracciones) que llena el canvas.
  function view(cx) {
    const C = W / H;
    if (band) { const w = Math.min(1, C / F); return { x: clamp(cx - w / 2, 0, 1 - w), y: 0, w, h: 1 }; }
    if (C >= F) { const h = F / C; return { x: 0, y: (1 - h) * .5, w: 1, h }; }   // fuera de la banda el canvas ya mide 16:9; esto solo absorbe el redondeo
    const w = C / F; return { x: 1 - w, y: 0, w, h: 1 };
  }
  function zoom(v, s, f) {
    if (s === 1) return v;
    const w = v.w / s, h = v.h / s;
    return { x: clamp(f[0] - (f[0] - v.x) / s, 0, 1 - w), y: clamp(f[1] - (f[1] - v.y) / s, 0, 1 - h), w, h };
  }
  // Pinta una foto fija (una imagen) o un fotograma (media hoja: { im, o } con o = 0 la mitad izquierda, 1 la derecha).
  function draw(src, v, alpha = 1) {
    if (!src) return false;
    const img = src.im || src, part = src.im ? .5 : 1, off = src.im ? src.o * .5 : 0;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, (off + v.x * part) * iw, v.y * ih, v.w * part * iw, v.h * ih, 0, 0, W, H);
    ctx.globalAlpha = 1;
    return true;
  }

  /* ---------- Carga ---------- */
  const still = {}, frames = {};
  let gen = 0, dirty = true, ready = false;
  const big = () => innerWidth * (devicePixelRatio || 1) > 1400;
  const pad = (i) => String(i + 1).padStart(3, '0');
  const count = () => band ? 41 : 61;
  function loadOne(src) {
    return new Promise((res) => {
      const im = new Image(); im.decoding = 'async';
      im.onerror = () => res(null);
      im.src = src;
      (im.decode ? im.decode() : Promise.reject()).then(() => res(im), () => { if (im.complete && im.naturalWidth) res(im); else im.onload = () => res(im); });
    });
  }
  function loadStills() {
    const sfx = big() ? 1920 : 1280;
    return Promise.all(STILLS.map((k) => loadOne(`${RUTA}/${k}-${sfx}.webp`).then((im) => { if (im) { still[k] = im; dirty = true; wake(); } })));
  }
  // Los fotogramas viajan de dos en dos, uno al lado del otro en cada archivo (la mitad de peticiones).
  // Se cargan de grueso a fino y en el orden de la historia: quien baja deprisa siempre tiene un vecino que pintar.
  function loadFrames() {
    if (lite) return;
    const g = ++gen, n = count(), sheets = Math.ceil(n / 2), dir = band ? '-m' : '';
    CLIPS.forEach((c) => { frames[c] = new Array(n); });
    const queue = [], seen = new Set();
    const push = (c, j) => { const key = c + j; if (j < sheets && !seen.has(key)) { seen.add(key); queue.push([c, j]); } };
    for (let stride = 8; stride >= (slow ? 2 : 1); stride /= 2) CLIPS.forEach((c) => { for (let j = 0; j < sheets; j += stride) push(c, j); push(c, sheets - 1); });
    const worker = async () => {
      while (g === gen && queue.length) {
        const [c, j] = queue.shift();
        const im = await loadOne(`${RUTA}/${c}${dir}/${pad(j)}.webp`);
        if (g === gen && im) {
          frames[c][2 * j] = { im, o: 0 };
          if (2 * j + 1 < n) frames[c][2 * j + 1] = { im, o: 1 };
          dirty = true; wake();
        }
      }
    };
    for (let k = 0; k < 6; k++) worker();
  }
  function nearest(list, i) {
    if (!list) return null;
    if (list[i]) return list[i];
    for (let d = 1; d < 9; d++) { if (list[i - d]) return list[i - d]; if (list[i + d]) return list[i + d]; }
    return null;
  }

  /* ---------- Dibujo ---------- */
  function paint(p) {
    const g = SEG.find((s) => p < s.p1) || SEG[SEG.length - 1];
    const t = range(p, g.p0, g.p1);
    let w = p >= (wipe ? wipe.p1 : 2) ? 1 : 0, noteView = null;

    if (g.hold) {
      const v = zoom(view(FOC[g.hold][0]), 1 + DRIFT * t, FOC[g.hold]);
      if (!draw(still[g.hold], v)) return false;
      noteView = v;
    } else if (g.wipe) {
      const v = view(FOC[g.a][0]);
      if (!draw(still[g.a], v)) return false;
      w = range(t, .04, .96);
      // El barrido se mide en el ancho de la escena, no del dibujo: así la línea, el fondo y la foto cambian a la vez.
      const cut = Math.round(clamp((w * pinW - box.x) / box.w) * W);
      if (still[g.b] && cut > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cut, H); ctx.clip(); draw(still[g.b], v); ctx.restore(); }
    } else {
      // Tramo entre dos fotos. La cámara sale con el acercamiento de la parada anterior y lo va soltando.
      const A = still[g.a], B = still[g.b];
      const list = frames[g.clip], n = list ? list.length : 0;
      const fr = n ? nearest(list, Math.round((g.rev ? 1 - t : t) * (n - 1))) : null;
      const cx = lerp(FOC[g.a][0], FOC[g.b][0], smooth(t));
      const s = 1 + DRIFT * (1 - smooth(range(t, 0, .5)));
      if (fr) {
        const v = zoom(view(cx), s, FOC[g.a]);
        draw(fr, v);
        // Las fotos fijas son más nítidas que el vídeo: se funden con el primer y el último fotograma.
        if (t < .07 && A) draw(A, zoom(view(FOC[g.a][0]), 1 + DRIFT, FOC[g.a]), 1 - t / .07);
        if (t > .93 && B) draw(B, view(FOC[g.b][0]), (t - .93) / .07);
      } else {
        if (!A) return false;
        draw(A, zoom(view(FOC[g.a][0]), lerp(1 + DRIFT, calm ? 1 : 1.12, smooth(t)), FOC[g.a]));
        if (B) draw(B, zoom(view(FOC[g.b][0]), lerp(calm ? 1 : 1.1, 1, smooth(t)), FOC[g.b]), smooth(range(t, .2, .8)));
      }
    }

    // Lo que acompaña al dibujo
    pin.style.setProperty('--w', w.toFixed(4));
    if (scan) scan.classList.toggle('is-on', !!g.wipe && w > .01 && w < .99);
    pin.classList.toggle('is-dark', w > .5);
    marks.forEach((m) => { const d = w * pinW > m.x; if (d !== m.dark) { m.dark = d; m.el.classList.toggle('on-dark', d); } });
    if (rail) rail.style.setProperty('--p', p.toFixed(4));
    if (hint) hint.classList.toggle('is-gone', p > .012);

    let on = -1;
    windows.forEach((win, i) => { if (p >= win.a && p <= win.b) on = i; });
    if (on !== current) {
      current = on;
      beats.forEach((b, i) => b.classList.toggle('is-on', i === on));
      document.dispatchEvent(new Event('hist:beat'));
    }
    let at = 0;
    windows.forEach((win, i) => { if (p >= win.a) at = i; });
    if (at !== railAt) { railAt = at; railItems.forEach((li, i) => { li.classList.toggle('is-on', i === at); const b = li.querySelector('button'); if (b) { if (i === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); } }); }

    // Anotaciones: solo en la parada de su capítulo y pegadas al punto del dibujo que señalan.
    const hb = noteView ? g.beat : -1;
    notes.forEach((nt) => {
      const show = nt.beat === hb && !band && t > .04;
      if (show) {
        nt.el.style.setProperty('--x', (box.x + (nt.u - noteView.x) / noteView.w * box.w).toFixed(1) + 'px');
        nt.el.style.setProperty('--y', (box.y + (nt.v - noteView.y) / noteView.h * box.h).toFixed(1) + 'px');
        let th = Math.round(nt.len / noteView.h * box.h);
        // Las etiquetas que cuelgan hacia abajo no pisan el carril: el hilo se acorta lo que haga falta.
        const ny = box.y + (nt.v - noteView.y) / noteView.h * box.h;
        if (nt.el.dataset.dir === 'down') th = Math.max(6, Math.min(th, railTop - 44 - ny));
        else th = Math.max(6, Math.min(th, ny - 44 - headH));   // ni las que suben se meten bajo la cabecera
        nt.el.style.setProperty('--thread', th + 'px');
      }
      if (show !== nt.on) { nt.on = show; nt.el.classList.toggle('is-on', show); }
    });
    return true;
  }

  /* ---------- Bucle ---------- */
  let current = -2, railAt = -1, p = 0, target = 0, last = -1, raf = 0, then = 0, near = true;
  function tick(now) {
    raf = 0;
    const r = root.getBoundingClientRect();
    target = clamp(-r.top / Math.max(1, r.height - pin.offsetHeight));
    const dt = Math.min(64, now - (then || now)); then = now;
    p += (target - p) * (1 - Math.exp(-dt / 105));
    if (calm || Math.abs(target - p) < .00004) p = target;
    if (dirty || Math.abs(p - last) > .00003) {
      if (paint(p)) { last = p; dirty = false; if (!ready) { ready = true; root.classList.add('hist--ready'); } }
    }
    if (near && (p !== target || dirty)) raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf && near) { then = 0; raf = requestAnimationFrame(tick); } };

  root.classList.add('hist--live');
  size();
  { const r = root.getBoundingClientRect(); p = target = clamp(-r.top / Math.max(1, r.height - pin.offsetHeight)); }   // si se recarga a media página, sin recorrido de entrada
  new ResizeObserver(() => { size(); wake(); }).observe(pin);
  mqBand.addEventListener('change', () => { size(); loadFrames(); wake(); });
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); wake(); }, { rootMargin: '25% 0px' }).observe(root);
  addEventListener('scroll', wake, { passive: true });

  loadStills().then(wake);
  const later = () => setTimeout(loadFrames, 200);
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
  wake();
})();
