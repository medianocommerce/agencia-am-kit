// Raíz: la página entera es una melena. El scroll es la única fuente de verdad:
// cada capítulo pide una forma, un color y un encuadre, y todo se puede desandar.
import * as THREE from './vendor/three.min.js';
import salon from './salon.js';
import { Melena, TOP, LARGO } from './melena.js';

const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- Datos ----------
const TINTES = [ // raíz, medio, punta del pelo; fondo y tinta de la página
  { n: 'Castaño', p: ['#1c0d07', '#4a2412', '#7d4522'], b: '#FFC629', i: '#2B1208' },
  { n: 'Cobre', p: ['#5a1604', '#b83c0c', '#f0762a'], b: '#B9DCEB', i: '#3B1006' },
  { n: 'Negro', p: ['#050609', '#0c1019', '#1c2738'], b: '#FF8A66', i: '#21070A' },
  { n: 'Platino', p: ['#8d7655', '#d9c6a0', '#f7ecd2'], b: '#6A0F24', i: '#FFE7CF' },
  { n: 'Rosa', p: ['#7d1f45', '#e0588c', '#ffa9c4'], b: '#0C4031', i: '#FFD3E1' },
];
const ESTILOS = [
  { n: 'Liso', f: 'liso', t: 'Cae recto y devuelve la luz.' },
  { n: 'Ondas', f: 'ondas', t: 'Parece que no has hecho nada. Se nota que sí.' },
  { n: 'Rizo', f: 'rizo', t: 'El tuyo o prestado, con su volumen.' },
  { n: 'Trenza', f: 'trenza', t: 'Aguanta la boda, el baile y la vuelta a casa.' },
];
const SERVICIOS = [
  { n: 'Corte y peinado', d: 'Lavado, corte y secado', e: 28, f: 'liso' },
  { n: 'Color completo', d: 'De raíz a puntas, con brillo', e: 52, f: 'liso', c: 1 },
  { n: 'Rubio platino', d: 'Decoloración y matiz', e: 120, f: 'liso', c: 3 },
  { n: 'Ondas', d: 'Peinado con tenacilla', e: 24, f: 'ondas' },
  { n: 'Rizo definido', d: 'Corte en seco y definición', e: 38, f: 'rizo' },
  { n: 'Recogido trenzado', d: 'Bodas y fiestas, con prueba', e: 65, f: 'trenza' },
];
const est = { tinte: 1, de: 0, t0: -1, cm: 4, estilo: 0, serv: -1, dia: 1, hora: 2 };

// ---------- Fondo doble ----------
const A = $('#capaA'), B = $('#capaB');
const PAL = ['hero', 'color', ...ESTILOS.map(e => e.f), 'cm', 'crece', 'fin'];
// La melena se mete siempre entre las letras, como en el logo
const CORTE = { Castaño: 4, Cobre: 2, Negro: 2, Platino: 3, Rosa: 2, Liso: 2, Ondas: 2, Rizo: 2, Trenza: 4 };
const parte = t => { const [a, b] = t.includes('|') ? t.split('|') : [t.slice(0, CORTE[t]), t.slice(CORTE[t])]; return `<span>${a}</span><span>${b}</span>`; };
const HUECO = { liso: 1.75, ondas: 2.25, rizo: 2.95, trenza: 1.0 };
for (const c of [A, B]) c.innerHTML = PAL.map(p => p === 'hero' ? '<div class="palabra hero"><span>RA</span><span class="hueco"></span><span>Z</span></div>' : `<div class="palabra corte" data-p="${p}">${parte((ESTILOS.find(e => e.f === p) || { n: '' }).n)}</div>`).join('');
const pal = PAL.map((p, i) => [A.children[i], B.children[i]]);
const pon = (p, t) => pal[PAL.indexOf(p)].forEach(e => { if (e.dataset.t !== t) { e.dataset.t = t; e.innerHTML = parte(t); } });
const luz = (p, o, dx = 0, dy = 0) => pal[PAL.indexOf(p)].forEach(e => { e.style.opacity = o; e.style.visibility = o > .003 ? '' : 'hidden'; e.style.transform = `translate(${dx}vw,calc(-50% + ${dy}vh))`; });

// ---------- Controles ----------
const tintes = $('.tintes'), estilos = $('.estilos'), ul = $('.lista ul');
tintes.innerHTML = TINTES.map((t, i) => `<button type="button" title="${t.n}" aria-label="${t.n}" aria-pressed="${i === est.tinte}" style="--c1:${t.p[0]};--c2:${t.p[1]};--c3:${t.p[2]}"></button>`).join('');
estilos.innerHTML = ESTILOS.map((e, i) => `<button type="button" aria-pressed="${!i}">${e.n}</button>`).join('');
ul.innerHTML = SERVICIOS.map(s => `<li><button type="button" aria-pressed="${s === SERVICIOS[3]}"><strong>${s.n}</strong><em>${s.e} €</em><small>${s.d}</small></button></li>`).join('');
const DIAS = ['Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], HORAS = ['10:00', '12:30', '16:00', '18:30'];
$('#dias').innerHTML = DIAS.map((d, i) => `<button type="button" aria-pressed="${i === est.dia}">${d}</button>`).join('');
$('#horas').innerHTML = HORAS.map((d, i) => `<button type="button" aria-pressed="${i === est.hora}">${d}</button>`).join('');
const marca = (bs, i) => bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j));

function tinar(i) {
  const v = tramo(s), ahora = v[2] > .5 ? v[1] : v[0]; est.eligio = true; marca($$('button', tintes), i); if (i === ahora) { est.tinte = i; resumen(); return; }
  est.de = ahora; est.tinte = i; est.t0 = performance.now(); marca($$('button', tintes), i); resumen(); despierta();
}
$$('button', tintes).forEach((b, i) => b.onclick = () => tinar(i));
$$('button', estilos).forEach((b, i) => b.onclick = () => { est.estilo = i; est.peinado = i + 1; resumen(); irA(2, ZONA[i]); });
const cuanto = $('#cuanto');
cuanto.oninput = () => { est.cm = +cuanto.value; est.corta = true; $('#cm').textContent = est.cm + ' cm'; resumen(); despierta(); };
$$('button', ul).forEach((b, i) => {
  const ver = () => { if (est.serv === i) return; est.serv = i; marca($$('button', ul), i); if (SERVICIOS[i].c != null) tinar(SERVICIOS[i].c); resumen(); despierta(); };
  b.onclick = ver;
});
for (const k of ['dias', 'horas']) $$('#' + k + ' button').forEach((b, i, t) => b.onclick = () => { est[k === 'dias' ? 'dia' : 'hora'] = i; marca(t, i); });
function resumen() { // solo cuenta lo que la persona ha elegido, no lo que ha visto pasar
  const s = SERVICIOS[est.serv], v = [];
  if (est.eligio) v.push('color ' + TINTES[est.tinte].n.toLowerCase());
  if (est.peinado && !(s && s.f !== 'liso')) v.push(ESTILOS[est.peinado - 1].n.toLowerCase());
  if (est.corta) v.push(est.cm + ' cm de corte');
  $('#resumen').textContent = (s ? `${s.n}, ${s.e} €. ` : '') + (v.length ? `Llevas elegido: ${v.join(', ')}.` : s ? '' : 'Elige día y hora. Lo demás lo hablamos en el sillón.');
}
$('.cita').onsubmit = e => {
  e.preventDefault(); const n = e.target.nombre;
  if (!n.value.trim()) { $('#aviso').textContent = 'Escribe tu nombre para guardar la cita.'; n.focus(); return; }
  $('#aviso').textContent = `${n.value.trim()}, el ${DIAS[est.dia].toLowerCase()} a las ${HORAS[est.hora]}. Es una demostración: no se ha enviado nada.`;
};
resumen();

// ---------- Scroll: s = capítulo + 0,8 × avance ----------
const secs = $$('main section'); let zonas = [], vh = 1, vw = 1, movil = false;
const ZONA = [.08, .36, .64, .92];
function medir() {
  vh = innerHeight; vw = innerWidth; movil = vw <= 860;
  zonas = secs.map(s => ({ y: s.offsetTop, h: Math.max(1, s.offsetHeight - vh) }));
}
function sDe(y) {
  for (let i = zonas.length - 1; i >= 0; i--) if (y >= zonas[i].y - 1) {
    const z = zonas[i], a = y - z.y; if (a <= z.h) return i + .8 * a / z.h;
    const sig = zonas[i + 1] ? zonas[i + 1].y : z.y + z.h + vh; return i + .8 + .2 * clamp((a - z.h) / Math.max(1, sig - z.y - z.h));
  } return 0;
}
const irA = (i, p) => scrollTo({ top: zonas[i].y + zonas[i].h * p, behavior: quieto ? 'auto' : 'smooth' });

// Encuadres. x: posición de la melena en fracción de ancho; h: alto visible en unidades
const PC = [[0, 0, 10.2, 0, 1.12], [.8, 0, 10.2, 0, 1.25], [1, .06, 10.4, 0, 1.6], [1.8, .06, 10.4, 0, 1.6], [2, .07, 10.8, 0, 1.5], [2.8, .07, 10.8, 0, 1.5], [3.1, .09, 6.8, 0, 1.45], [3.8, .09, 6.8, 0, 1.45], [4, .27, 10.2, 0, 1.55], [4.8, .27, 10.2, 0, 1.55], [5.02, .06, 7.6, -1.4, 1.5], [5.72, .1, 11, 0, 1.6], [6, -.24, 8.2, 0, 1.6], [7, -.24, 8.2, 0, 1.6]];
const MV = [[0, 0, 12.4, 0, .84], [.8, 0, 12.4, .6, .95], [1, 0, 16, 2.1, 1.05], [1.8, 0, 16, 2.1, 1.05], [2, 0, 16, 2.1, 1.05], [2.8, 0, 16, 2.1, 1.05], [3.1, 0, 12.5, 0, 1.2], [3.8, 0, 12.5, 0, 1.2], [4, 0, 23.5, 5.9, 1.6], [4.8, 0, 23.5, 5.9, 1.6], [5.02, 0, 12, 1, 1.1], [5.75, 0, 16, 2.1, 1.1], [6, 0, 17, 4.5, 1.6], [7, 0, 17, 4.5, 1.6]];
function encuadre(s) { const T = movil ? MV : PC; let i = 0; while (i < T.length - 2 && s > T[i + 1][0]) i++; const a = T[i], b = T[i + 1], t = ss(a[0], b[0], s); return [1, 2, 3, 4].map(k => lerp(a[k], b[k], t)); }

// ---------- 3D ----------
const lienzo = $('#pelo'); let r, listo = false, cam, escena, mel, tijera, peine, mitA, mitB, dpr = 1, q = 1;
const mano = { x: 99, y: 0, vx: 0, vy: 0, f: 0 }, raton = { x: 0, y: 0, dentro: false, t: -9 };
const entorno = () => { // estudio: dos ventanas de luz sobre gris, para que el acero tenga qué reflejar
  const w = 64, h = 32, d = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = x / w, v = y / h, k = (y * w + x) * 4; let c = .10 + .5 * v * v;
    if (v > .52 && v < .86 && ((u > .08 && u < .24) || (u > .58 && u < .66))) c = 7; if (v > .9) c = 3;
    d[k] = c; d[k + 1] = c * .98; d[k + 2] = c * .95; d[k + 3] = 1;
  }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
};
async function montar() {
  const forzar = new URLSearchParams(location.search).has('sin3d'); if (forzar) throw 0;
  r = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const peque = Math.min(screen.width, screen.height) < 700;
  cam = new THREE.PerspectiveCamera(26, 1, 1, 80); escena = new THREE.Scene();
  mel = new Melena({ mechas: peque ? 112 : 168, pelos: peque ? 5200 : 11000 }); escena.add(mel.grupo);
  const pm = new THREE.PMREMGenerator(r); escena.environment = pm.fromEquirectangular(entorno()).texture;
  const sol = new THREE.DirectionalLight(0xffffff, 2.4); sol.position.set(-5, 6, 9); escena.add(sol);
  const g = (await new THREE.GLTFLoader().parseAsync(Uint8Array.from(atob(salon), c => c.charCodeAt(0)).buffer, '')).scene;
  const f = n => g.getObjectByName(n); tijera = f('tijera'); peine = f('peine'); mitA = f('mitadA'); mitB = f('mitadB');
  const acero = new THREE.MeshPhysicalMaterial({ color: 0xd8dade, metalness: 1, roughness: .16 }), carey = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .22, clearcoat: 1, clearcoatRoughness: .08 });
  tijera.traverse(m => m.isMesh && (m.material = acero)); peine.traverse(m => m.isMesh && (m.material = carey)); peine.carey = carey;
  const cT = new THREE.Group(), cP = new THREE.Group(); cT.add(tijera); peine.position.set(0, .26, 0); cP.add(peine); tijera = cT; peine = cP; escena.add(cT, cP); listo = true;
}
function tam() {
  medir(); if (!r || !listo) return; const w = lienzo.clientWidth, h = lienzo.clientHeight; r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  // la melena ocupa el sitio de la Í
  const hu = $('.hueco', A).getBoundingClientRect(), z = $('.palabra.hero', A).getBoundingClientRect(); est.hueco = (hu.left + hu.width / 2) / vw - .5; est.tilde = .5 - (z.top + z.height * .5 - z.height * .44) / h; est.huecoW = hu.width / h;
}
const C = TINTES.map(t => ({ p: t.p.map(c => new THREE.Color(c)) }));
const paleta = (a, b) => { const u = mel.u; ['uR0', 'uM0', 'uP0'].forEach((k, i) => u[k].value.copy(C[a].p[i])); ['uR1', 'uM1', 'uP1'].forEach((k, i) => u[k].value.copy(C[b].p[i])); };

// ---------- Un instante ----------
let s = 0, meta = 0, px = 99, py = 0, uiTinta = -1, uiCab = -1;
// Quien no elige color ve cambiar la página en cada acto; quien elige se queda con el suyo.
function tramo(s) {
  const c = est.eligio ? est.tinte : 1; if (s < 2 || est.eligio) return [0, c, clamp((s - .28) / .84)];
  return s < 4.5 ? [1, 3, clamp((s - 2.86) / .16)] : [3, 4, clamp((s - 4.84) / .18)];
}
function pinta(t, dt) {
  const [fx0, H, hy0, W0] = encuadre(s), fin = zonas[6] ? Math.max(0, scrollY - zonas[6].y) / vh : 0, uC = .955 - est.cm * .0148, cerca3 = ss(2.95, 3.1, s) * (1 - ss(3.82, 4, s)), hy = lerp(hy0, LARGO * uC - TOP + (movil ? .9 : -.9), cerca3) + (s > 5.9 ? fin * H : 0), enHero = 1 - ss(.7, 1, s), fx = lerp(fx0, est.hueco || 0, enHero), asp = vw / Math.max(1, lienzo.clientHeight || vh);
  const W = lerp(W0, Math.min(W0, (est.huecoW || .2) * H * .37), enHero), hx = fx * H * asp;
  // tinte: por scroll la primera vez, por reloj al elegir otro color
  let [de, a, fr] = tramo(s);
  if (est.t0 >= 0) { const k = quieto ? 1 : clamp((t - est.t0) / 1900); if (k < 1 && fr > .5) { de = est.de; fr = k * k * (3 - 2 * k); } else est.t0 = -1; }
  const yPunta = hy + TOP - LARGO * fr, corteY = clamp(.5 - yPunta / H), bajo = fr <= 0 ? 0 : fr >= 1 ? 1 : corteY;
  A.style.setProperty('--b', TINTES[de].b); A.style.setProperty('--i', TINTES[de].i); B.style.setProperty('--b', TINTES[a].b); B.style.setProperty('--i', TINTES[a].i);
  for (const [i, p] of PAL.entries()) if (i) { const g = HUECO[p] || (p === 'cm' ? 1.7 : 1.8) * (movil ? .75 : 1); for (const e of pal[i]) { e.style.setProperty('--x', (fx + .5) * 100 + 'vw'); e.style.setProperty('--g', (g * (movil && HUECO[p] ? .8 : 1) / H / asp * 100).toFixed(2) + 'vw'); } }
  B.style.clipPath = `inset(0 0 ${((1 - bajo) * 100).toFixed(2)}% 0)`;
  const cab = bajo > .055 ? a : de; if (cab !== uiCab) { uiCab = cab; const e = $('header').style; e.setProperty('--bg', TINTES[cab].b); e.setProperty('--ink', TINTES[cab].i); $('meta[name=theme-color]').content = TINTES[cab].b; }
  const ui = bajo > .55 ? a : de; if (ui !== uiTinta) { uiTinta = ui; const e = document.documentElement.style; e.setProperty('--bg', TINTES[ui].b); e.setProperty('--ink', TINTES[ui].i); }

  // palabras detrás del pelo
  const enP = clamp((s - 2) / .8), paso = clamp((enP - ZONA[0]) / (ZONA[3] - ZONA[0])) * 3, dentro2 = ss(1.86, 1.98, s) * (1 - ss(2.86, 2.95, s));
  luz('hero', 1 - ss(.74, .92, s), 0, -ss(0, 1, s) * 26);
  pon('color', TINTES[a].n); luz('color', ss(.92, 1.02, s) * (1 - ss(1.84, 1.93, s)), 0, (1 - ss(.9, 1.05, s)) * 14 - ss(1.8, 1.95, s) * 14);
  ESTILOS.forEach((e, i) => { const d = i - paso; luz(e.f, dentro2 * ss(.62, .38, 0) * (1 - ss(.36, .52, Math.abs(d))), d * 40, 0); });
  pon('cm', '−' + est.cm + '|cm'); luz('cm', ss(3.38, 3.5, s) * (1 - ss(3.84, 3.95, s)), 0, 0);
  const cr = ss(5.04, 5.72, s); pon('crece', '+' + Math.round(30 * cr) + '|cm'); luz('crece', ss(4.94, 5.06, s) * (1 - ss(5.8, 5.92, s)), 0, 0); luz('fin', 0);
  secs.forEach((e, i) => { const o = i === 0 ? 1 - ss(.35, .7, s) : ss(i - .06, i + .06, s) * (1 - ss(i + .8, i + .92, s)); e.style.setProperty('--o', o.toFixed(3)); if (!e.classList.contains('libre')) $('.fijo', e).style.visibility = o < .02 ? 'hidden' : ''; });
  const est2 = Math.round(paso); if (s > 1.95 && s < 2.9 && est2 !== est.estilo) { est.estilo = est2; marca($$('button', estilos), est2); $('#fraseEstilo').textContent = ESTILOS[est2].t; }
  const av = clamp(s / 6.4); $('.regla').style.setProperty('--s', av);
  $('header').classList.toggle('solido', s > 5.99);
  if (!r || !listo) return;

  // forma
  let fa = 'liso', fb = 'liso', m = 0;
  if (s < 2.9) { const i = Math.min(2, Math.floor(paso)); if (s > 1.9) { fa = ESTILOS[i].f; fb = ESTILOS[i + 1].f; m = ss(.22, .78, paso - i); if (s > 2.82) { fa = 'trenza'; fb = 'liso'; m = ss(2.8, 2.98, s); } } }
  else if (s < 3) { fa = 'trenza'; fb = 'liso'; m = ss(2.8, 2.98, s); }
  if (s > 3.9 && s < 4.9) fa = fb = SERVICIOS[est.serv < 0 ? 3 : est.serv].f;
  if (s > 5.72) { fb = 'mono'; m = ss(5.74, 5.98, s); }
  const viento = quieto ? 0 : 1 - m * (fb === 'mono' ? .85 : 0) - (fa === 'trenza' || fb === 'trenza' ? .5 : 0);
  const E = movil ? .82 : 1, k = { W, D: .55, E, x: hx, y: hy, K: 1.15, Am: .80 };

  // peine: tilde de la Í, luego arrastra el tinte, luego sale
  const alto = H, descY = (est.tilde || .25) * alto, cae = ss(.12, .3, s), sale = ss(1.02, 1.3, s);
  let pX = hx, pY = lerp(descY, yPunta - .05, cae), pR = lerp(.38, 0, cae);
  const cerca = raton.dentro && s < .3 && t - raton.t < 2600; if (cerca) { pX = clamp((raton.x - .5) * H * asp, hx - 2.4, hx + 2.4); pY = (.5 - raton.y) * H; pR = clamp((raton.vx || 0) * -4, -.5, .5); }
  pY -= sale * 14; if (px === 99) { px = pX; py = pY; }
  const seg = quieto ? 1 : 1 - Math.pow(.0009, dt), ax = px, ay = py; px = lerp(px, pX, s > .3 ? 1 : seg); py = lerp(py, pY, s > .3 ? 1 : seg);
  const pm = ss(5.8, 6, s); if (pm > 0) { px = hx + .55 * E; py = hy + 1.5 * E + (1 - pm) * 5; }
  peine.visible = s < 1.3 || pm > 0; peine.position.set(px, py, pm ? -.35 : 1.2); if (pm) pR = -.3; peine.rotation.set(-.35, 0, lerp(peine.rotation.z, pR, seg)); { const e = movil ? .95 : 1.3; peine.scale.set(e, e * 1.35, e * 2); }; 
  mano.x = px; mano.y = py; mano.vx = clamp((px - ax), -.4, .4); mano.vy = clamp(py - ay, -.3, .3); mano.f = cerca ? 1 : 0;
  if (raton.dentro && s > 1.3) { const mx = (raton.x - .5) * H * asp, my = (.5 - raton.y) * H; mano.vx = clamp(mx - (mano.ax ?? mx), -.4, .4); mano.vy = 0; mano.x = mx; mano.y = my; mano.ax = mx; mano.f = t - raton.t < 400 ? 1 : 0; }

  // corte
  const u = mel.u, pc = clamp((s - 3) / .8), bar = lerp(-1.6, 2.3, ss(.18, .78, pc)), yC = hy + TOP - LARGO * uC;
  
  // en servicios el corte no puede dejar sin pelo al peinado; en «crece» se parte de una melena corta
  u.uCorte.value = lerp(lerp(uC, Math.max(uC, .8), ss(3.84, 4, s)), .46, ss(4.84, 5, s)); u.uSuelo.value = movil ? -H * .09 : -99; u.uBarrido.value = s < 2.95 ? -3 : s > 3.95 ? 9 : bar; u.uCrece.value = s > 4.9 ? cr : 0;
  mel.pieza.visible = s > 3.05 && s < 3.95;
  tijera.visible = s > 2.86 && s < 3.98;
  if (tijera.visible) { // las hojas van un poco por delante del corte
    const x = hx + bar * W - .75, fuera = 1 - ss(2.88, 3.12, s), sal = ss(3.70, 3.95, s); tijera.position.set(x - fuera * 9 + sal * 11, yC + fuera * 1.2, 1.25); tijera.scale.setScalar(movil ? 1.75 : 1.7);
    const ab = bar > -1.5 && bar < 1.35 ? Math.abs(Math.sin(bar * 6.2)) : .8; mitA.rotation.z = .24 * ab; mitB.rotation.z = -.24 * ab; tijera.rotation.set(.22, -.18, fuera * -.5 + .03);
  }

  // pelo
  const tr = m => m.f === 'trenza', prieto = fa === 'trenza' ? 1 - m : fb === 'trenza' ? m : 0, riz = fa === 'rizo' ? 1 - (fb === 'rizo' ? 0 : m) : fb === 'rizo' ? m : 0, mono = fb === 'mono' ? m : 0;
  u.uMecha.value = lerp(lerp(lerp(.24, .13, prieto), .15, riz), .15, mono) * (.7 + .3 * W / 1.5); u.uPunta.value = lerp(lerp(.55, .8, prieto), .35, riz); u.uGiro.value = lerp(.35, 2.4, Math.max(riz, prieto * .5)); u.uFrizz.value = lerp(lerp(.016, .022, riz), .009, prieto) + mono * .022;
  u.uDens.value = 1.05; u.uTinte.value = fr; paleta(de, a);
  peine.children[0] && peine.children[0].traverse(o => o.isMesh && o.material.color.set(s > 5.5 ? TINTES[a].i : '#FFF0D2'));
  cam.position.set(raton.dentro && !quieto ? (raton.x - .5) * .5 : 0, raton.dentro && !quieto ? (.5 - raton.y) * .25 : 0, H / 2 / Math.tan(13 * Math.PI / 180)); cam.lookAt(0, 0, 0);
  u.uPx.value = 2 * Math.tan(13 * Math.PI / 180) / (r.domElement.height);
  mel.luz.position.set(-6 + hx, 7, 11); mel.luz.lookAt(hx, 0, 0); mel.luz.updateMatrixWorld(); u.uLuz.value.set(-5 + hx, 6.5, 10);
  const n = quieto ? 1 : Math.min(3, Math.max(1, Math.round(dt * 60))); if (quieto) mel.primero = true;
  for (let i = 0; i < n; i++) mel.paso(fa, fb, m, k, mano, t / 1000 - (n - 1 - i) / 60, viento);
}
function dibuja() { mel.subir(); mel.dibujarSombra(r); r.render(escena, cam); }

// ---------- Bucle, con calidad que se adapta al equipo ----------
let ult = 0, vivo = false, acum = 0, cta = 0, reposo = 0;
function cuadro(t) {
  if (!vivo) return; const real = Math.min(.4, (t - ult) / 1000 || .016), dt = Math.min(.05, real); acum += t - ult; ult = t;
  const ds = meta - s; s = quieto ? meta : Math.abs(ds) < .0004 ? meta : s + ds * (1 - Math.pow(.0012, real));
  pinta(t, dt); if (r && listo) dibuja();
  if (++cta === 45) { const ms = acum / 45; acum = cta = 0; if (r && ms > 21) { if (dpr > 1.05) { dpr = Math.max(1, dpr * .8); tam(); } else if (q > .4) { q *= .78; mel.calidad(q); } else if (dpr > .72) { dpr *= .85; tam(); } } }
  if ((quieto || !r) && s === meta && est.t0 < 0) { if (++reposo > 3) { vivo = false; return; } } else reposo = 0;
  requestAnimationFrame(cuadro);
}
function despierta() { if (!document.documentElement.dataset.listo || window.__parado || vivo || document.hidden) return; vivo = true; reposo = 0; cta = 0; acum = 0; ult = performance.now(); requestAnimationFrame(cuadro); }
addEventListener('scroll', () => { meta = sDe(scrollY); despierta(); }, { passive: true });
addEventListener('resize', () => { tam(); meta = sDe(scrollY); despierta(); });
document.addEventListener('visibilitychange', () => document.hidden ? vivo = false : despierta());
addEventListener('pointermove', e => { const x = e.clientX / vw, y = e.clientY / vh; if (e.pointerType === 'touch' && !e.isPrimary) return; raton.vx = lerp(raton.vx || 0, x - raton.x, .3); raton.x = x; raton.y = y; raton.dentro = true; raton.t = performance.now(); }, { passive: true });
document.addEventListener('pointerleave', () => raton.dentro = false);
lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); r = null; document.documentElement.classList.add('sin3d'); });

window.__parado = new URLSearchParams(location.search).has('parado');
await document.fonts.ready.catch(() => {});
try { await montar(); dpr = Math.min(devicePixelRatio || 1, 2); } catch (e) { r = null; document.documentElement.classList.add('sin3d'); if (e) console.warn('Sin 3D:', e); }
tam(); meta = s = sDe(scrollY); pinta(performance.now(), .016); if (r && !window.__parado) dibuja(); document.documentElement.dataset.listo = '1'; despierta();
// Para revisar un instante concreto sin bucle: __raiz.ver(2.4)
window.__raiz = { est, mel: () => mel, tinar, ver(x, n = 90) { let y = 0; for (let i = 0; i < 4000; i++) { y = i / 4000 * (document.documentElement.scrollHeight - vh); if (sDe(y) >= x) break; } scrollTo({ top: y, behavior: 'instant' }); est.t0 = -1; for (let i = 0; i < 24; i++) { s = lerp(s, x, i / 23); pinta(4000 + i * 16, .016); } s = meta = x; for (let i = 0; i < n; i++) pinta(5000 + i * 16, .016); if (r) dibuja(); return s; } };
