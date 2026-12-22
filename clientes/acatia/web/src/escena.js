// Escenas 3D: la A de papel de la portada y el globo de las sedes.
import * as THREE from 'three';
import TIERRA from './land.json';

const TURQUESA = 0x5fd3c6, NOCHE = 0x10242a, PAPEL = 0xf1e8d8, ARENA = 0xcfb38c;
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const paso = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mez = (a, b, t) => a + (b - a) * t;
function azar(s) { return () => ((s = Math.imul(s ^ (s >>> 15), 1 | s), s ^= s + Math.imul(s ^ (s >>> 7), 61 | s), (s ^ (s >>> 14)) >>> 0) / 4294967296); }

// ---------- Portada ----------
const VERT = /* glsl */`
attribute vec3 aPos; attribute vec2 aTam; attribute vec4 aAzar; attribute vec3 aEje; attribute vec3 aNube; attribute float aAlt;
uniform float uSuelta, uCose, uTiempo, uGiro, uRafaga, uFondo;
varying float vVuelo; varying float vCanto; varying float vTono;
mat3 giroEje(vec3 e, float a){ float s=sin(a), c=cos(a), o=1.-c;
  return mat3(o*e.x*e.x+c, o*e.x*e.y+e.z*s, o*e.z*e.x-e.y*s, o*e.x*e.y-e.z*s, o*e.y*e.y+c, o*e.y*e.z+e.x*s, o*e.z*e.x+e.y*s, o*e.y*e.z-e.x*s, o*e.z*e.z+c); }
float tramo(float p, float r, float ancho){ float t=clamp((p*(1.+ancho)-r)/ancho,0.,1.); return t*t*(3.-2.*t); }
void hoja(inout vec3 p, inout vec3 n){
  float sale = tramo(uSuelta, clamp((1.-aAlt)*.72 + aAzar.x*.28,0.,1.), .55);
  float entra = tramo(uCose, clamp(aAlt*.8 + aAzar.y*.2,0.,1.), .4);
  float m = sale*(1.-entra);
  if (aAlt < 0.) m = tramo(uSuelta, aAzar.x*.6, .5)*(1.-tramo(uCose, aAzar.y*.5, .5));
  vVuelo = m; vCanto = p.y*2.; vTono = aAzar.z;
  vec2 tam = mix(aTam, vec2(.86,1.2), smoothstep(0.,.55,m));
  float vivo = aAlt < 0. ? smoothstep(0.,.3,m) : 1.;
  p *= vec3(tam.x, mix(GROSOR, .012, smoothstep(0.,.3,m)), tam.y)*vivo;
  // la hoja se comba al volar
  float f = aAzar.w*6.283 + uTiempo*(1.1+aAzar.x);
  float cu = m*(.55+.45*sin(f))*.42;
  float fase = p.x*1.3 + p.z*(aAzar.y-.5)*2.;
  p.y += cu*(fase*fase) + m*.05*sin(p.z*4.+f*1.7);
  n = normalize(vec3(n.x - n.y*cu*2.*fase*1.3, n.y, n.z - n.y*cu*2.*fase*(aAzar.y-.5)*2.));
  float ang = m*(aAzar.w*9. + uTiempo*.35*(aAzar.z-.35) + uGiro*2.2*(aAzar.x+.3));
  mat3 R = giroEje(aEje, ang);
  float y0 = (aAzar.z-.5)*.05*(1.-m); float cy=cos(y0), sy=sin(y0);
  mat3 Y = mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy);
  p = R*(Y*p); n = R*(Y*n);
  // remolino alrededor del eje
  vec3 nube = aNube; float g = uGiro*(.55+aAzar.y*.5) + uTiempo*.05;
  float cg=cos(g), sg=sin(g); nube.xz = mat2(cg,-sg,sg,cg)*nube.xz;
  nube += vec3(sin(f)*.18, cos(f*.8)*.22, sin(f*.6)*.18) + normalize(nube+vec3(.01))*uRafaga*(.6+aAzar.x);
  vec3 c = mix(aPos, nube, m);
  c.y += sin(m*3.14159)*.9*(aAzar.x-.2);
  p += c;
}`;
const inyecta = (mat, grosor) => {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, mat.userData.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT.replace('GROSOR', grosor.toFixed(4)));
    if (!mat.isMeshDepthMaterial)
      s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normal; vec3 pH = position; hoja(pH, objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed = pH;');
    else s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; vec3 nH = vec3(0.,1.,0.); hoja(transformed, nH);');
    if (s.fragmentShader.includes('#include <color_fragment>'))
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVuelo; varying float vCanto; varying float vTono;')
        .replace('#include <color_fragment>', `#include <color_fragment>
        float canto = smoothstep(1.,.25,abs(vCanto));
        diffuseColor.rgb *= mix(mix(.42,1.,canto),1.,smoothstep(0.,.25,vVuelo));
        diffuseColor.rgb *= mix(vec3(.88,.83,.75), vec3(1.05,1.03,1.), vTono);`);
  };
};

export function portada(lienzo, { movil }) {
  const r = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, movil ? 1.75 : 2));
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  const e = new THREE.Scene(), fondo = new THREE.Color(NOCHE);
  e.background = null; r.setClearColor(0x000000, 0); e.fog = new THREE.Fog(fondo, movil ? 25 : 14, movil ? 46 : 30);
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 80);

  // Capas de la A, medidas sobre el logotipo (unidades de 50 px)
  const CAPAS = movil ? 120 : 168, alto = 284 / 50, paso1 = alto / CAPAS, rnd = azar(7);
  const L = [];
  for (let i = 0; i < CAPAS; i++) {
    const t = (i + .5) / CAPAS, y = 320 - t * 284, ex = (a, ya, b, yb) => mez(a, b, (y - ya) / (yb - ya));
    const iz = ex(60, 320, 155, 36), de = ex(333, 320, 243, 36), tr = [];
    if (y > 240) tr.push([iz, ex(108, 320, 134, 240)], [ex(286, 320, 262, 240), de]);
    else if (y > 201 || y < 48) tr.push([iz, de]);
    else tr.push([iz, ex(147, 201, 197, 48)], [ex(248, 201, 197, 48), de]);
    for (const [a, b] of tr) L.push({ x: ((a + b) / 2 - 197) / 50, y: t * alto, w: (b - a) / 50, t });
  }
  const EXTRA = movil ? 90 : 200, n = L.length + EXTRA;
  const A = { aPos: new Float32Array(n * 3), aTam: new Float32Array(n * 2), aAzar: new Float32Array(n * 4), aEje: new Float32Array(n * 3), aNube: new Float32Array(n * 3), aAlt: new Float32Array(n) };
  for (let i = 0; i < n; i++) {
    const c = L[i], v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize();
    const ra = 3 + Math.pow(rnd(), .8) * 7.4, th = rnd() * 6.283, yy = -1.6 + rnd() * 9;
    A.aPos.set(c ? [c.x + (rnd() - .5) * .05, c.y, (rnd() - .5) * .09] : [0, 3, 0], i * 3);
    A.aTam.set(c ? [c.w + (rnd() - .5) * .03, 1.75 + (rnd() - .5) * .1] : [.86, 1.2], i * 2);
    A.aAzar.set([rnd(), rnd(), rnd(), rnd()], i * 4); A.aEje.set(v.toArray(), i * 3);
    A.aNube.set([Math.cos(th) * ra, yy, Math.sin(th) * ra], i * 3); A.aAlt[i] = c ? c.t : -1;
  }
  const caja = new THREE.BoxGeometry(1, 1, 1, movil ? 5 : 8, 1, movil ? 5 : 8), g = new THREE.InstancedBufferGeometry();
  g.index = caja.index; g.attributes.position = caja.attributes.position; g.attributes.normal = caja.attributes.normal; g.attributes.uv = caja.attributes.uv; g.instanceCount = n;
  for (const [k, v] of Object.entries(A)) g.setAttribute(k, new THREE.InstancedBufferAttribute(v, v.length / n));
  const u = { uSuelta: { value: 0 }, uCose: { value: 0 }, uTiempo: { value: 0 }, uGiro: { value: 0 }, uRafaga: { value: 0 } };
  const mat = new THREE.MeshStandardMaterial({ color: PAPEL, roughness: .92, metalness: 0 }), prof = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  mat.userData.u = prof.userData.u = u; inyecta(mat, paso1 * .97); inyecta(prof, paso1 * .97);
  const papel = new THREE.Mesh(g, mat); papel.customDepthMaterial = prof; papel.castShadow = papel.receiveShadow = true; papel.frustumCulled = false; e.add(papel);

  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.ShadowMaterial({ color: 0x02090b, opacity: .62 }));
  suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; e.add(suelo);
  const clave = new THREE.DirectionalLight(0xfff3e2, 4.1); clave.position.set(-6, 8.5, 11); clave.target.position.set(0, 2.4, 0); clave.castShadow = true;
  clave.shadow.mapSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048); Object.assign(clave.shadow.camera, { left: -9, right: 9, top: 9, bottom: -7, near: 1, far: 34 }); clave.shadow.bias = -.0006; clave.shadow.normalBias = .02; clave.shadow.radius = 4;
  const contra = new THREE.DirectionalLight(TURQUESA, 3.2); contra.position.set(9, 4, -6);
  e.add(clave, clave.target, contra, new THREE.HemisphereLight(0x9fc4c4, 0x2a4a50, 1.05));

  // El hilo: entra por arriba, recoge las hojas y sale por la base hacia el visitante
  const P = (x, y, z) => new THREE.Vector3(x, y, z), pts = [movil ? P(-9, 6.2, -5) : P(-9, 11, -4)];
  for (let i = 0; i <= 22; i++) { const t = i / 22, a = -2.4 + t * 11.15, ra = mez(4.8, 2.35, t); pts.push(P(Math.cos(a) * ra, mez(movil ? 5.2 : 7.4, .7, t), Math.sin(a) * ra * .9)); }
  pts.push(P(-1.15, .22, 2.35), P(-.45, .04, 3.1), P(-.05, .03, 4.2), P(-.05, .03, 6), P(-.05, .03, 9), P(-.05, .03, 13));
  const curva = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const uh = { uH: { value: 0 } }, hm = new THREE.MeshStandardMaterial({ color: TURQUESA, emissive: TURQUESA, emissiveIntensity: .75, roughness: .6 });
  const SEG = movil ? 420 : 760, hilo = new THREE.Mesh(new THREE.TubeGeometry(curva, SEG, .026, 7), hm); hilo.castShadow = true; hilo.frustumCulled = false; e.add(hilo);
  const punta = new THREE.Mesh(new THREE.SphereGeometry(.055, 16, 12), new THREE.MeshBasicMaterial({ color: 0xc9fff8 })); e.add(punta);

  let W = 1, H = 1, p = 0, raf = 0, rafaga = 0; const raton = { x: 0, y: 0, tx: 0, ty: 0 };
  const obj = P(0, 0, 0), pos = P(0, 0, 0);
  // paradas de cámara: progreso, posición, mira, desplazamiento de encuadre (x, y en fracción)
  const ancho = [[0, -5.6, 2.7, 15.2, 0, 2.75, 0, .2, 0], [.14, -5.2, 2.7, 14.6, 0, 2.75, 0, .2, 0], [.36, -1.5, 3.2, 10.6, 0, 3, 0, 0, 0], [.6, 4.4, 3.5, 11.2, 0, 3, 0, 0, 0], [.84, 3.6, 3.1, 15.4, 0, 2.7, 0, .19, 0], [1, 2.2, 2.9, 15.8, 0, 2.6, 0, .19, 0]];
  const alto_ = [[0, -7, 3.4, 24, 0, 2.8, 0, 0, .215], [.14, -6.6, 3.4, 23.4, 0, 2.8, 0, 0, .215], [.36, -1.5, 3.4, 14, 0, 3, 0, 0, 0], [.6, 4.4, 3.6, 14.5, 0, 3, 0, 0, 0], [.84, 4.4, 3.5, 25.5, 0, 2.6, 0, 0, .2], [1, 2.9, 3.2, 26, 0, 2.5, 0, 0, .2]];
  function camara(q, conRaton = true) {
    const K = W / H < .85 ? alto_ : ancho; let i = 0; while (i < K.length - 2 && q > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], t = paso(a[0], b[0], q), v = a.map((x, j) => mez(x, b[j], t)), m = conRaton ? 1 : 0;
    pos.set(v[1] + raton.x * .9 * m, v[2] - raton.y * .5 * m, v[3]); obj.set(v[4], v[5], v[6]);
    cam.position.copy(pos); cam.lookAt(obj); cam.setViewOffset(W, H, -v[7] * W, -v[8] * H, W, H); cam.updateMatrixWorld();
  }
  function pinta() {
    camara(p);
    u.uSuelta.value = paso(.1, .4, p); u.uCose.value = paso(.6, .88, p); u.uGiro.value = paso(.08, .9, p) * 4.2; u.uRafaga.value = rafaga;
    const h = paso(.56, .97, p); hilo.geometry.setDrawRange(0, Math.floor(h * SEG) * 7 * 6); hilo.visible = punta.visible = h > .001 && p < .999;
    hilo.visible = h > .001; curva.getPointAt(Math.floor(h * SEG) / SEG, punta.position);
    r.render(e, cam);
  }
  let ant = 0, activo = true;
  function bucle(t) {
    raf = requestAnimationFrame(bucle); if (!activo) return;
    const dt = Math.min(.05, (t - ant) / 1000 || 0); ant = t; u.uTiempo.value += dt; rafaga *= Math.exp(-dt * 1.9);
    raton.x += (raton.tx - raton.x) * .05; raton.y += (raton.ty - raton.y) * .05; pinta();
  }
  const api = {
    medir() { const b = lienzo.parentElement.getBoundingClientRect(); W = b.width; H = b.height; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); },
    progreso(v) { p = v; }, raton(x, y) { raton.tx = x; raton.ty = y; }, golpe() { rafaga = 1.5; }, activo(v) { activo = v; },
    arranca() { raf || (raf = requestAnimationFrame(bucle)); }, pinta(v, t = 3) { if (v != null) p = v; u.uTiempo.value = t; pinta(); },
    // por dónde cruza el hilo el borde inferior al terminar (fracción del ancho)
    salida() { camara(1, false); const v = P(0, 0, 0); let ant = null; for (let i = 600; i <= 1000; i++) { curva.getPoint(i / 1000, v); v.project(cam); if (ant && v.y <= -1 && ant.y > -1 && v.z < 1) return v.x * .5 + .5; ant = v.clone(); } return .5; },
  };
  api.medir(); return api;
}

// ---------- Globo ----------
export function globo(lienzo, sedes, { movil }) {
  const r = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const e = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 20); cam.position.z = 4.55;
  const g = new THREE.Group(); e.add(g);
  const en = (lo, la, R = 1) => { const a = la * Math.PI / 180, b = lo * Math.PI / 180; return new THREE.Vector3(Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)).multiplyScalar(R); };
  g.add(new THREE.Mesh(new THREE.SphereGeometry(.985, 64, 48), new THREE.MeshBasicMaterial({ color: 0x17353b })));
  const N = TIERRA.length / 2, d = new THREE.InstancedMesh(new THREE.CircleGeometry(.0092, 10), new THREE.MeshBasicMaterial({ color: 0xe9dfcd }), N), o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { const v = en(TIERRA[i * 2] / 10, TIERRA[i * 2 + 1] / 10, 1); o.position.copy(v); o.lookAt(v.clone().multiplyScalar(2)); o.updateMatrix(); d.setMatrixAt(i, o.matrix); } g.add(d);
  const arcos = [], marcas = sedes.map((s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.02, 16, 12), new THREE.MeshBasicMaterial({ color: ARENA })); m.position.copy(en(s.lo, s.la, 1.005)); g.add(m); return m; });
  const base = sedes[0];
  sedes.slice(1).forEach((s) => {
    const a = en(base.lo, base.la), b = en(s.lo, s.la), dist = a.distanceTo(b), c = new THREE.CubicBezierCurve3(a, a.clone().lerp(b, .25).normalize().multiplyScalar(1 + dist * .32), a.clone().lerp(b, .75).normalize().multiplyScalar(1 + dist * .32), b);
    const t = new THREE.Mesh(new THREE.TubeGeometry(c, 90, .0055, 6), new THREE.MeshBasicMaterial({ color: TURQUESA })); t.geometry.setDrawRange(0, 0); g.add(t); arcos.push(t);
  });
  const rot = { x: .46, y: -.5, tx: .46, ty: .66 }; let W = 1, H = 1, tr = 0, act = false, t0 = 0, arr = null, elegida = 0, v = new THREE.Vector3();
  function pinta() {
    g.rotation.set(rot.x, rot.y, 0); g.updateMatrixWorld();
    arcos.forEach((a, i) => a.geometry.setDrawRange(0, Math.floor(lim(tr * 1.6 - i * .3) * 90) * 36));
    marcas.forEach((m, i) => m.scale.setScalar(i === elegida ? 1.7 : 1)); r.render(e, cam);
    return marcas.map((m) => { m.getWorldPosition(v); const z = v.z, q = v.clone().project(cam); return { x: (q.x * .5 + .5) * W, y: (-q.y * .5 + .5) * H, ver: z > .25 }; });
  }
  let alPintar = () => { };
  function bucle(t) { requestAnimationFrame(bucle); if (!act) return; const dt = Math.min(.05, (t - t0) / 1000 || 0); t0 = t; if (tr < 1) tr = Math.min(1, tr + dt * .45); rot.x += (rot.tx - rot.x) * .07; rot.y += (rot.ty - rot.y) * .07; alPintar(pinta()); }
  lienzo.addEventListener('pointerdown', (ev) => { arr = [ev.clientX, rot.ty]; lienzo.setPointerCapture(ev.pointerId); });
  lienzo.addEventListener('pointermove', (ev) => { if (arr) rot.ty = arr[1] + (ev.clientX - arr[0]) * .006; });
  for (const n of ['pointerup', 'pointercancel']) lienzo.addEventListener(n, () => { arr = null; });
  const api = {
    medir() { const b = lienzo.getBoundingClientRect(); W = b.width; H = b.height; r.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }, activo(x) { act = x; },
    ir(i) { elegida = i; rot.ty = i > 1 ? 1.22 : .66; rot.tx = i > 1 ? .2 : .46; }, cada(f) { alPintar = f; },
    foto() { tr = 1; rot.x = rot.tx; rot.y = rot.ty; alPintar(pinta()); }, arranca() { requestAnimationFrame(bucle); },
  }; api.medir(); return api;
}
