const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), suave = (t) => t * t * (3 - 2 * t);
const movil = () => innerWidth <= 860, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raiz = $('main'), cab = $('.cab');

// ---------- cabecera y menú ----------
const abre = $('.abre'), menu = $('#menu');
const menuA = (v) => { menu.hidden = !v; abre.setAttribute('aria-expanded', v); document.body.style.overflow = v ? 'hidden' : ''; };
abre.onclick = () => menuA(menu.hidden); menu.onclick = (e) => { if (e.target.closest('a')) menuA(false); };
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { menuA(false); abre.focus(); } });
const tonos = $$('section[data-tono],footer[data-tono]');

// ---------- portada ----------
const portadaEl = $('.portada'), actos = $$('.acto').map((el) => ({ el, de: +el.dataset.de, a: +el.dataset.a }));
const hojas = $$('.hoja').map((el, i) => ({ el, i, de: +el.dataset.de, a: +el.dataset.a, g: +el.dataset.g }));
let papel = null, globo = null, paginas = 0;
function actuar(p) {
  for (const { el, de, a } of actos) {
    const o = Math.min(suave(lim((p - de) / .05)), 1 - suave(lim((p - a) / .035)));
    el.style.opacity = o; el.style.visibility = o < .01 ? 'hidden' : 'visible'; el.style.transform = `translateY(${p > a ? -40 * (1 - o) : 30 * (1 - o)}px)`;
  }
  let n = 0;
  for (const h of hojas) {
    const e = suave(lim((p - h.de) / .04)), s = suave(lim((p - h.a) / .05)), l = h.i % 2 ? 1 : -1;
    if (p > h.de) n++;
    h.el.style.visibility = e <= 0 || s >= 1 ? 'hidden' : 'visible';
    h.el.style.transform = `translate3d(${(1 - e) * l * 90 + s * l * -80}vw,${(1 - e) * -50 + s * -70 + (h.i > 1 ? (h.i - 1) * 2.2 : 0)}vh,${(1 - e) * 300}px) rotateX(${(1 - e) * 60 - s * 50}deg) rotateY(${(1 - e) * l * -50 + s * 60}deg) rotateZ(${h.g + (1 - e) * l * 40 + s * l * -30}deg)`;
  }
  if (n !== paginas) { if (n > paginas) papel?.golpe(); paginas = n; }
  $('.baja').style.opacity = p > .03 ? 0 : 1;
}

// ---------- del papel a la IA: fotogramas con el scroll ----------
const evo = $('.evolucion'), peli = $('#pelicula'), pc = peli.getContext('2d'), epocas = $$('.epocas article'), riel = $('.riel b');
const FOT = 61, cuadros = []; let pedidos = false, ultimo = -1;
async function pedir() {
  if (pedidos) return; pedidos = true; const t = movil() ? 'm' : 'g';
  for (let k = 0; k < 8; k++) try { // cada paquete reparte sus fotogramas por toda la secuencia
    const d = await (await fetch(`assets/evolucion/${t}${k}.json`)).json();
    for (const [i, b] of Object.entries(d)) { const im = new Image(); im.onload = () => { im.listo = true; ultimo = -1; mueve(); }; im.src = 'data:image/webp;base64,' + b; cuadros[i] = im; }
  } catch { /* sin este paquete la secuencia sigue con los demás */ }
}
function medirPeli() { const r = peli.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); peli.width = r.width * d; peli.height = r.height * d; ultimo = -1; }
function fotograma(q) {
  // tres paradas y dos transformaciones
  const f = q < .16 ? 0 : q < .42 ? (q - .16) / .26 : q < .58 ? 1 : q < .84 ? 1 + (q - .58) / .26 : 2;
  let i = Math.round(lim(f / 2) * (FOT * 2 - 1)); const ep = q < .3 ? 0 : q < .71 ? 1 : 2;
  epocas.forEach((e, k) => e.classList.toggle('on', k === ep));
  for (let k = 1, c = i; k < FOT * 2 && !cuadros[i]?.listo; k++) i = c - k >= 0 && cuadros[c - k]?.listo ? c - k : c + k;
  const im = cuadros[i]; if (!im?.listo || i === ultimo) return; ultimo = i;
  const W = peli.width, H = peli.height, e = Math.max(W / im.width, H / im.height), w = im.width * e, h = im.height * e;
  pc.drawImage(im, (W - w) * (movil() ? .7 : .5), (H - h) * .5, w, h);
}

// ---------- la línea ----------
const capa = $('.linea'), NS = 'http://www.w3.org/2000/svg', COLOR = { papel: '#22a598', turquesa: '#0d1f24', noche: '#5fd3c6', negro: '#5fd3c6' };
let puntaY = 0, trozos = [], hitos = [], mues = [], actual = 0, punta = null, salida = .606;
function trazar() {
  const R = raiz.getBoundingClientRect(), W = R.width, v0 = R.top, m = movil();
  const lx = $('.riel').getBoundingClientRect().left - R.left + 1.5, mx = m ? 11 : lx;
  capa.style.height = R.height + 'px'; capa.innerHTML = '';
  const svg = document.createElementNS(NS, 'svg'); capa.append(svg);
  const pts = [], add = (x, y) => pts.push([x, y]); hitos = []; const marcas = [];
  let x = salida * W, y = portadaEl.offsetHeight; add(x, y);
  const codo = (x2, y2, yh) => { // baja, cruza en yh y vuelve a bajar
    if (Math.abs(x2 - x) < 2) { add(x2, y2); x = x2; y = y2; return; }
    const r = Math.min(26, Math.abs(x2 - x) / 2, Math.max(1, yh - y), Math.max(1, y2 - yh)), s = Math.sign(x2 - x);
    add(x, yh - r); for (let a = 1; a <= 8; a++) { const t = a / 8 * Math.PI / 2; add(x + s * r * (1 - Math.cos(t)), yh - r + r * Math.sin(t)); }
    add(x2 - s * r, yh); for (let a = 1; a <= 8; a++) { const t = a / 8 * Math.PI / 2; add(x2 - s * r + s * r * Math.sin(t), yh + r * (1 - Math.cos(t))); }
    add(x2, y2); x = x2; y = y2;
  };
  for (const el of $$('[data-l]')) {
    if (el.dataset.solo && !m) continue; const b = el.getBoundingClientRect(), t = b.top - v0, l = b.left - R.left, T = el.dataset.l;
    if (T === 'pt') {
      const s = el.dataset.de ? $(el.dataset.de) : el.closest('section,footer'), sb = s.getBoundingClientRect(), d = el.dataset.y, yy = sb.top - v0 + (d.startsWith('100%') ? sb.height + parseFloat(d.slice(4)) : +d), q = m ? el.dataset.xm : el.dataset.x;
      const xx = q === 'lx' ? lx : q === 'm' ? mx : q === 'sal' ? salida * W : +q * W; codo(xx, yy + 28, yy); continue;
    }
    if (T === 'fin') { codo(l + b.width * .099, t + 4, t - 46); marcas.push([el, pts.length - 1]); continue; }
    const gemelo = []; let cx, top, fondo;
    if (T === 'circ' || T === 'globo') {
      const r = T === 'globo' ? b.height / 2 * .845 : b.width / 2 + 9, cy = t + b.height / 2; cx = l + b.width / 2; top = cy - r; fondo = cy + r;
      codo(cx, top, top - (T === 'globo' ? (m ? 26 : 50) : m ? 34 : 46)); marcas.push([el, pts.length - 1, gemelo]);
      for (let a = 0; a <= 60; a++) { const q = a / 60 * Math.PI; add(cx + r * Math.sin(q), cy - r * Math.cos(q)); gemelo.push([cx - r * Math.sin(q), cy - r * Math.cos(q)]); } y = fondo; x = cx;
    } else {
      const g = el.classList.contains('btn') ? 5 : 2, r = Math.min(el.classList.contains('btn') ? 31 : 22, b.height / 2 + g), i = l - g, d = l + b.width + g; top = t - g; fondo = t + b.height + g; cx = (i + d) / 2;
      codo(cx, top, el.dataset.cruce && !m ? y + 40 : top - (g > 2 ? 24 : 44)); marcas.push([el, pts.length - 1, gemelo]);
      const lado = (s, sale) => { const e = s > 0 ? d : i; sale(e - s * r, top); for (let a = 1; a <= 8; a++) { const q = a / 8 * Math.PI / 2; sale(e - s * r + s * r * Math.sin(q), top + r - r * Math.cos(q)); } sale(e, fondo - r); for (let a = 1; a <= 8; a++) { const q = a / 8 * Math.PI / 2; sale(e - s * r + s * r * Math.cos(q), fondo - r + r * Math.sin(q)); } sale(cx, fondo); };
      lado(1, add); gemelo.push([cx, top]); lado(-1, (a, c) => gemelo.push([a, c])); y = fondo; x = cx;
    }
  }
  // muestreo a pasos cortos: una tabla largo → punto
  mues = []; let L = 0; const largos = [0];
  for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i], n = Math.hypot(c - a, d - b), k = Math.max(1, Math.ceil(n / 6)); for (let j = 0; j < k; j++) mues.push([a + (c - a) * j / k, b + (d - b) * j / k, L + n * j / k]); L += n; largos[i] = L; }
  mues.push([...pts.at(-1), L]); let my = 0; for (const q of mues) my = q[3] = Math.max(my, q[1]);
  const bordes = tonos.map((s) => [s.getBoundingClientRect().top - v0, s.dataset.tono]), tono = (yy) => { let c = 'noche'; for (const [b, t] of bordes) if (yy >= b - .5) c = t; return COLOR[c]; };
  trozos = []; let ini = 0;
  const cierra = (fin) => { const s = mues.slice(ini, fin + 1); if (s.length < 2) return; const p = document.createElementNS(NS, 'path'), n = s.at(-1)[2] - s[0][2]; p.setAttribute('d', 'M' + s.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L')); p.setAttribute('stroke', tono((s[0][1] + s[1][1]) / 2)); p.style.strokeDasharray = `${n + 1} ${n + 9}`; p.style.strokeDashoffset = n + 1; svg.append(p); trozos.push({ p, a: s[0][2], n, v: -1 }); ini = fin; };
  for (let i = 1; i < mues.length; i++) if (mues[i][2] - mues[ini][2] > 700 || tono(mues[i][1]) !== tono(mues[i - 1][1])) cierra(i);
  cierra(mues.length - 1);
  hitos = marcas.map(([el, i, g]) => {
    let q = null; if (g?.length) { q = document.createElementNS(NS, 'path'); let n = 0; for (let k = 1; k < g.length; k++) n += Math.hypot(g[k][0] - g[k - 1][0], g[k][1] - g[k - 1][1]); q.setAttribute('d', 'M' + g.map((z) => z[0].toFixed(1) + ' ' + z[1].toFixed(1)).join('L')); q.setAttribute('stroke', tono(g[0][1])); q.style.strokeDasharray = `${n} ${n + 9}`; q.style.strokeDashoffset = el.classList.contains('on') ? 0 : n + 2; q.style.transition = `stroke-dashoffset ${lim(n / 1500, .5, 1.3)}s cubic-bezier(.3,.6,.3,1)`; svg.append(q); }
    return { el, L: largos[i], q };
  });
  punta = document.createElementNS(NS, 'circle'); punta.setAttribute('r', 5.5); svg.append(punta); pintaLinea();
}
function pintaLinea() {
  for (const t of trozos) { const v = lim(actual - t.a, 0, t.n + 1); if (v !== t.v) { t.v = v; t.p.style.strokeDashoffset = t.n + 1 - v; } }
  let a = 0, b = mues.length - 1; while (a < b) { const m = (a + b) >> 1; mues[m][2] < actual ? a = m + 1 : b = m; }
  const q = mues[a]; if (q) puntaY = q[1]; if (q && punta) { punta.setAttribute('cx', q[0]); punta.setAttribute('cy', q[1]); const s = trozos.find((t) => actual <= t.a + t.n) || trozos.at(-1); punta.setAttribute('fill', s?.p.getAttribute('stroke')); punta.style.display = actual > 2 && a < mues.length - 1 ? '' : 'none'; }
  for (const h of hitos) if (actual >= h.L - 1 && !h.el.classList.contains('on')) { h.el.classList.add('on'); if (h.q) h.q.style.strokeDashoffset = 0; if (h.el.dataset.l === 'globo') globo?.activo(true); }
}
function meta(sy, vh) {
  // la punta va al 74 % de la pantalla, pero justo después de una escena fija arranca en el borde inferior
  let f = .74; for (const s of [portadaEl, evo]) { const d = sy - (s.offsetTop + s.offsetHeight - vh); if (d >= -vh && d < vh) f = Math.max(f, .74 + .26 * (1 - lim(d / (vh * .8)))); }
  const yy = sy + vh * f; if (sy + vh > document.documentElement.scrollHeight - 4) return mues.at(-1)?.[2] || 0;
  let a = 0, b = mues.length - 1; if (!mues.length || mues[0][3] > yy) return 0; while (a < b) { const m = (a + b + 1) >> 1; mues[m][3] <= yy ? a = m : b = m - 1; } return mues[a][2];
}

// ---------- bucle de scroll ----------
let objetivo = 0, pSua = 0, corre = false;
function pinta() {
  const sy = scrollY, vh = innerHeight, p = lim(sy / (portadaEl.offsetHeight - vh));
  pSua += (p - pSua) * (quieto ? 1 : .16); if (Math.abs(p - pSua) < .0002) pSua = p;
  if (sy < portadaEl.offsetHeight) { actuar(pSua); papel?.progreso(pSua); } papel?.activo(sy < portadaEl.offsetHeight);
  const et = evo.offsetTop, eh = evo.offsetHeight - vh, q = (sy - et) / eh;
  if (sy > et - vh * 5) pedir();
  if (q > -.6 && q < 1.4) { fotograma(lim(q)); riel.style.transform = `scaleY(${q < 0 ? lim((Math.min(puntaY, sy + vh * .74) - et) / vh) : .74 + .26 * lim(q)})`; }
  let t = 'noche'; for (const s of tonos) if (s.offsetTop <= sy + 40) t = s.dataset.tono; cab.dataset.tono = t;
  objetivo = meta(sy, vh); const d = objetivo - actual; actual = quieto || Math.abs(d) < .6 ? objetivo : actual + d * (Math.abs(d) > 5000 ? .3 : .085); pintaLinea();
  return pSua !== p || actual !== objetivo;
}
function paso() { if (pinta()) requestAnimationFrame(paso); else corre = false; }
const mueve = () => { if (!corre) { corre = true; requestAnimationFrame(paso); } };
addEventListener('scroll', mueve, { passive: true });

// ---------- servicios ----------
const paneles = $$('.abanico button'), abrir = (i) => paneles.forEach((b, k) => b.setAttribute('aria-expanded', k === i)), raton = matchMedia('(hover: hover) and (pointer: fine)');
paneles.forEach((b, i) => {
  b.onclick = () => abrir(i); b.onmouseenter = () => raton.matches && abrir(i); b.onfocus = () => b.matches(':focus-visible') && abrir(i);
  b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); paneles[(i + d + paneles.length) % paneles.length].focus(); } };
});

// ---------- autodiagnóstico de muestra ----------
const PREG = [['Mañana hay una crisis.', '¿Sabe cada persona qué le toca hacer?'], ['Mañana llega una auditoría.', '¿Podéis enseñar la evidencia de vuestros controles?'], ['Mañana un empleado denuncia.', '¿Está claro quién la recibe y quién actúa?'], ['Mañana el regulador pide explicaciones.', '¿Podéis demostrar lo que habéis hecho?']];
const OPC = ['Sí, y lo hemos probado', 'Está escrito, pero sin probar', 'No lo sé'], pila = $('.pila'), caja = $('.pregunta'); let resp = [];
{ let h = ''; const N = 44, ex = (a, b, t) => a + (b - a) * t; for (let i = 0; i < N; i++) { const y = 320 - (i + .5) / N * 284, t = (320 - y) / 284, iz = ex(60, 155, t), de = ex(333, 243, t), tr = y > 240 ? [[iz, ex(108, 134, (320 - y) / 80)], [ex(286, 262, (320 - y) / 80), de]] : y > 201 || y < 48 ? [[iz, de]] : [[iz, ex(147, 197, (201 - y) / 153)], [ex(248, 197, (201 - y) / 153), de]]; for (const [a, b] of tr) h += `<rect data-q="${Math.min(3, Math.floor(t * 4))}" x="${(a - 47).toFixed(1)}" y="${(y - 36).toFixed(1)}" width="${(b - a).toFixed(1)}" height="6"/>`; } pila.innerHTML = h; }
const tiras = $$('rect', pila), az = tiras.map((_, i) => [Math.sin(i * 12.9) * 1, Math.cos(i * 7.3) * 1]);
function apila() { tiras.forEach((r, i) => { const a = resp[+r.dataset.q], k = a === 0 ? 0 : a === 1 ? 18 : a === 2 ? 34 : 3; r.classList.toggle('firme', a === 0); r.style.transform = `translate(${az[i][0] * k}px,${az[i][1] * k * .16}px) rotate(${az[i][1] * k * .28}deg)`; r.style.transformBox = 'fill-box'; r.style.transformOrigin = 'center'; }); }
function pregunta(foco) {
  const i = resp.length, h = document.createElement('div'); caja.replaceChildren();
  const pon = (t, x, c) => { const e = document.createElement(t); e.textContent = x; if (c) e.className = c; caja.append(e); return e; };
  let tit; h.className = 'opciones';
  if (i < 4) { tit = pon('h3', PREG[i][0]); pon('p', PREG[i][1]); OPC.forEach((o, k) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; b.onclick = () => { resp.push(k); apila(); pregunta(true); }; h.append(b); }); }
  else {
    const s = resp.filter((x) => !x).length; tit = pon('h3', s === 4 ? 'Las 4 situaciones están probadas.' : s ? `${s} de 4 situaciones están probadas.` : 'De momento, se quedó en el papel.');
    pon('p', s === 4 ? 'Un especialista puede contrastarlo contigo en una sesión sin coste.' : 'Las hojas sueltas son lo que hoy no podrías demostrar. Un especialista puede revisarlo contigo en una sesión sin coste.');
    const a = document.createElement('a'); a.className = 'btn'; a.href = '#contacto'; a.textContent = 'Hablar con un especialista'; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Repetir'; b.onclick = () => { resp = []; apila(); pregunta(true); }; h.append(a, b);
  }
  caja.append(h); if (foco) { caja.classList.remove('cambia'); void caja.offsetWidth; caja.classList.add('cambia'); tit.tabIndex = -1; tit.style.outline = 'none'; tit.focus({ preventScroll: true }); }
}
apila(); pregunta(false);

// ---------- formulario: en la maqueta no se envía nada ----------
const form = $('form');
form.onsubmit = (e) => {
  e.preventDefault(); let mal = null; for (const c of form.elements) { if (!c.name) continue; const ok = c.checkValidity(); c.classList.toggle('mal', !ok); c.setAttribute('aria-invalid', !ok); if (!ok) mal ||= c; }
  $('.aviso').textContent = mal ? 'Revisa los campos marcados.' : 'Esto es una maqueta: no se ha enviado nada.'; mal?.focus();
};

// ---------- 3D ----------
const SEDES = [{ lo: -3.9, la: 40.36 }, { lo: -9.15, la: 38.72 }, { lo: -78.48, la: -.21 }, { lo: -99.13, la: 19.43 }], bot = $$('.lista button'), rot = $$('.rotulos span');
async function tresD() {
  try {
    const M = await import('./escena.js'); papel = M.portada($('#papel'), { movil: movil() }); salida = papel.salida(); papel.arranca();
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !quieto) papel.raton(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); }, { passive: true });
    globo = M.globo($('#globo'), SEDES, { movil: movil() }); globo.arranca(); globo.ir(0); let sel = 0;
    globo.cada((ps) => ps.forEach((q, i) => { rot[i].style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(${i === 1 ? '-108%' : '10px'},${i === 1 ? '20%' : '-120%'})`; rot[i].style.opacity = q.ver && (i === sel || !(movil() && sel < 2 && i < 2)) ? 1 : 0; }));
    bot.forEach((b, i) => { b.onclick = () => { sel = i; globo.ir(i); if (movil()) $('.globo').scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); bot.forEach((c) => c.setAttribute('aria-pressed', c === b)); }; });
    new IntersectionObserver((e) => { const v = e.at(-1).isIntersecting; if (!v || $('.globo').classList.contains('on')) globo.activo(v); }).observe($('.globo'));
    window.__e = { papel, globo };
  } catch (err) { console.warn('Sin 3D:', err.message); document.documentElement.classList.add('sin3d'); }
  medir();
}
let anchoAnt = 0;
function medir() { papel?.medir(); if (papel) salida = papel.salida(); globo?.medir(); medirPeli(); trazar(); anchoAnt = innerWidth; mueve(); }
let espera; addEventListener('resize', () => { clearTimeout(espera); espera = setTimeout(() => { if (movil() && innerWidth === anchoAnt) { papel?.medir(); return; } medir(); }, 160); });
actuar(0); medir(); document.fonts?.ready.then(medir); tresD(); addEventListener('load', () => setTimeout(medir, 300));
new ResizeObserver(() => { const h = raiz.offsetHeight; if (h !== raiz.alto) { raiz.alto = h; trazar(); mueve(); } }).observe(raiz);
