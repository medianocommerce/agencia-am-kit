// Melena en tiempo real. Unas pocas mechas guía se mueven en JavaScript (muelles)
// y la tarjeta gráfica dibuja miles de pelos alrededor de ellas.
import * as THREE from './vendor/three.min.js';

export const SEG = 88;          // puntos por pelo
const NP = 28;                  // puntos por mecha guía
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function azar(s) { return () => { let t = s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- Formas: dónde debería estar el punto u (0 raíz, 1 punta) de cada mecha ----------
export const TOP = 6.3, LARGO = 10.9;
const F = {
  liso(o, g, u, k) {
    // cae por capas: estrecho arriba, volumen a media altura, y cada mechón con su propia curva
    const c = Math.sin(u * 3.1 + .3), an = lerp(.80, 1.10, ss(0, .38, u)) - .26 * ss(.62, 1, u), pr = g.r1 * 6.28;
    o[0] = g.A * k.W * an + .30 * Math.sin(u * 2.9 + .4) * u + Math.sin(u * 5.2 + pr) * .15 * u * (.4 + Math.abs(g.A));
    o[1] = TOP - LARGO * u;
    o[2] = g.B * k.D * (1 - .5 * g.A * g.A) + .75 * c * (1 - Math.abs(g.A) * .5) - 1.25 * g.A * g.A + Math.cos(u * 4.4 + pr) * .16 * u;
  },
  ondas(o, g, u, k) {
    F.liso(o, g, u, k);
    const a = ss(.12, .5, u), f = u * TAU * 2.35 + g.r1 * .7 + g.A * .8;
    o[0] += Math.sin(f) * .40 * a + g.A * .55 * a; o[2] += Math.cos(f) * .42 * a;
  },
  rizo(o, g, u, k) {
    F.liso(o, g, u, k);
    const a = ss(.05, .3, u), f = u * TAU * (7.5 + g.r2 * 2.5) * (g.r1 > .5 ? 1 : -1) + g.r1 * TAU, r = (.17 + .09 * g.r2) * a;
    o[0] += Math.cos(f) * r + g.A * 1.25 * a * (.6 + .4 * u); o[2] += Math.sin(f) * r + g.B * .5 * a;
    o[1] += 1.3 * u * a + Math.sin(f) * .05;
  },
  trenza(o, g, u, k) {
    const j = ss(0, .13, u), at = ss(.80, .87, u) * (1 - ss(.87, .93, u) * .35), fin = ss(.86, 1, u);
    const th = u * TAU * 2.9 + g.s * TAU / 3, R = .60 * k.E * (1 - at) * (1 - .22 * u);
    const q = lerp(.40, .13, at) * k.E * (1 - .18 * u) * (1 + fin * .9);
    const bx = R * Math.sin(th) * (1 - fin) + g.da * q * (fin ? 1 + 1.2 * fin : 1), bz = R * .62 * Math.sin(2 * th) * (1 - fin) + g.db * q;
    o[0] = lerp(g.A * k.W * .8, bx + .18 * Math.sin(u * 2.2), j);
    o[1] = TOP - LARGO * .97 * u;
    o[2] = lerp(g.B * k.D, bz, j);
  },
  mono(o, g, u, k) {
    const f = -1.9 + u * TAU * 2.45, ro = (lerp(2.05, .30, Math.pow(u, .92)) - .75 * (1 - ss(0, .14, u))) * k.E;
    const gi = u * 7 + 1.2, a = g.qa * Math.cos(gi) - g.qb * Math.sin(gi), b = g.qa * Math.sin(gi) + g.qb * Math.cos(gi), r = .40 * k.E * (1 - .25 * u);
    const e = ro + (g.r1 - .5) * .10 * k.E + a * r, en = ss(0, .07, u), sal = ss(.94, 1, u);
    o[0] = Math.cos(f) * e; o[1] = Math.sin(f) * e; o[2] = -.9 + 1.55 * u + b * r - (1 - ss(0, .14, u)) * 1.1 - sal * .5;
  },
};

const VERT = /* glsl */`
precision highp float;
in vec3 position; in vec4 aG; in vec4 aO; in float aL;
uniform sampler2D uTex; uniform mat4 modelViewMatrix, projectionMatrix, uLuzVP; uniform mat4 viewMatrix;
uniform float uPx, uAncho, uMecha, uGiro, uPunta, uCorte, uBarrido, uCrece, uPieza, uFrizz, uT, uSombra, uSuelo; uniform vec3 uLuzDir;
out vec3 vP; out vec3 vT; out float vU; out float vS; out float vA; out vec4 vL; out float vD; out float vB;
vec3 P(int i, int g){ return texelFetch(uTex, ivec2(clamp(i,0,${SEG - 1}), g), 0).xyz; }
void main(){
  float u0=position.x/${(SEG - 1).toFixed(1)}, w=aG.z, sem=aG.w; int g=int(aG.x), h=int(aG.y);
  // largo: antes y después de la tijera. Los puntos sobrantes se recogen en la punta.
  float cor=smoothstep(-.02,.02,uBarrido-aO.z);
  float largo=mix(aL, min(aL,uCorte+(sem-.5)*.012), cor); largo=mix(largo,aL,uCrece*cor);
  float u=uPieza>.5?clamp(u0,min(uCorte,aL),aL):min(u0,largo);
  float ix=u*${(SEG - 1).toFixed(1)}, fx=fract(ix); int i=int(ix);
  vec3 p=mix(P(i,g),P(i,h),w), a=mix(P(i-1,g),P(i-1,h),w), b=mix(P(i+1,g),P(i+1,h),w); p=mix(p,b,fx);
  vec3 T=normalize(b-a+vec3(0,-1e-5,0));
  vec3 N=normalize(cross(T,vec3(.02,.05,1.))), B=cross(T,N);
  float suelto=step(.955,sem);
  float th=aO.x+uGiro*u*6.2832, r=aO.y*uMecha*mix(1.,uPunta,smoothstep(.3,1.,u))*(1.+suelto*1.5*u);
  float n1=sin(u*17.+sem*90.)+sin(u*31.+sem*50.)*.5, n2=cos(u*21.+sem*70.);
  p+=(cos(th)*N+sin(th)*B)*r + (N*n1+B*n2)*uFrizz*(.35+u)*(1.+suelto*3.);
  float vis=1.;
  if(uPieza>.5){
    float c=max(0.,uBarrido-aO.z); vis=step(.001,c)*step(uCorte,aL);
    float ca=c*(1.1+.5*fract(sem*7.3));
    vec3 e=vec3(p.x,mix(6.3,-4.6,(uCorte+1.)*.5),p.z);
    float an=ca*(fract(sem*13.7)-.5)*1.1; vec2 d=p.xy-e.xy; p.xy=e.xy+mat2(cos(an),sin(an),-sin(an),cos(an))*d;
    p.y-=ca*ca*9.; p.x+=ca*(fract(sem*5.1)-.5)*1.6; p.z+=ca*(fract(sem*3.7)-.3)*2.2;
  }
  if(uPieza>.5) vis*=smoothstep(uSuelo,uSuelo+1.6,p.y);
  float punta=uPieza>.5?1.:mix(1.,.25,smoothstep(largo-.10,largo,u));
  vec4 wp=vec4(p,1.); vec4 mv=modelViewMatrix*wp;
  if(uSombra>.5){ vec3 s=normalize(cross(T,uLuzDir)); wp.xyz+=s*position.y*.03*vis; gl_Position=uLuzVP*wp; }
  else {
    vec3 Tv=(viewMatrix*vec4(T,0.)).xyz; vec3 s=normalize(cross(Tv,normalize(mv.xyz)));
    float px=uPx*(-mv.z); mv.xyz+=s*position.y*max(uAncho,px*.62)*punta*vis; gl_Position=projectionMatrix*mv;
  }
  if(vis<.01) gl_Position=vec4(2.,2.,2.,1.);
  vP=wp.xyz; vT=T; vU=u; vS=sem; vA=aO.z; vL=uLuzVP*vec4(p,1.); vD=aO.y; vB=aO.w;
}`;
const FRAG = /* glsl */`
precision highp float; precision highp sampler2DShadow;
in vec3 vP; in vec3 vT; in float vU; in float vS; in float vA; in vec4 vL; in float vD; in float vB;
uniform sampler2D uProf; uniform vec3 cameraPosition, uLuz; uniform vec3 uR0,uM0,uP0,uR1,uM1,uP1; uniform float uTinte,uSombra,uDens,uBrillo,uLuzRango;
out vec4 col;
vec3 pal(vec3 r,vec3 m,vec3 p,float u){ return mix(mix(r,m,smoothstep(.0,.34,u)),p,smoothstep(.42,1.,u)); }
vec2 kk(vec3 T,vec3 L,vec3 V,float s){
  vec3 H=normalize(L+V); vec3 X=normalize(vec3(V.x,V.y*.2,V.z)); vec3 a=normalize(T+X*(.10+s)), b=normalize(T-X*(.13-s));
  float d1=dot(a,H), d2=dot(b,H); return vec2(pow(max(0.,1.-d1*d1),160.),pow(max(0.,1.-d2*d2),20.)); }
void main(){
  if(uSombra>.5){ col=vec4(1.); return; }
  float s=(fract(vS*37.)-.5)*.16;
  float fr=uTinte*1.25-.12+(fract(vS*11.)-.5)*.10; float f=1.-smoothstep(fr-.02,fr+.02,vU);
  vec3 base=mix(pal(uR0,uM0,uP0,vU),pal(uR1,uM1,uP1,vU),f); base*=.72+.56*fract(vS*23.);
  vec3 T=normalize(vT), V=normalize(cameraPosition-vP), L=normalize(uLuz-vP);
  // sombra propia: cuánto pelo hay entre este punto y la luz
  vec3 q=vL.xyz/vL.w*.5+.5; float o=0.; vec2 tx=vec2(1./512.);
  for(int i=0;i<4;i++){ vec2 k=vec2(i&1,i>>1)*2.-1.; float d=texture(uProf,q.xy+k*tx*(1.+s*4.)).r; o+=exp(-max(0.,(q.z-d)*uLuzRango-.05)*uDens); }
  o*=.25;
  float tl=dot(T,L), dif=sqrt(max(0.,1.-tl*tl));
  vec2 e=kk(T,L,V,s); vec2 e2=kk(T,normalize(vec3(6.,-1.,5.)),V,s);
  float dentro=mix(.55,1.,smoothstep(-.9,.7,vB));
  vec3 c=base*(.20*dentro+.95*dif*o);
  c+=vec3(1.,.96,.9)*e.x*.42*o*uBrillo*(.35+fract(vS*51.)*.9); c+=base*e.y*1.35*o*uBrillo; c+=base*e2.y*.45*dentro*uBrillo;
  float mojado=exp(-pow((vU-fr)*18.,2.))*step(.01,uTinte)*step(uTinte,.99); c+=vec3(1.)*mojado*.18;
  c=c/(1.+max(max(c.r,c.g),c.b)*.22);
  col=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}`;

export class Melena {
  constructor({ mechas = 168, pelos = 15000 }) {
    const az = azar(20261223), G = [];
    for (let i = 0; i < mechas; i++) {
      const A = ((i * .7548776662) % 1) * 2 - 1, B = ((i * .5698402910) % 1) * 2 - 1, s = A < -1 / 3 ? 0 : A < 1 / 3 ? 1 : 2;
      const la = (A - (s - 1) * 2 / 3) * 3, d = (x, y) => [x * Math.sqrt(1 - y * y / 2), y * Math.sqrt(1 - x * x / 2)];
      const [da, db] = d(la, B), [qa, qb] = d(A, B);
      G.push({ A, B, s, da, db, qa, qb, r1: az(), r2: az() });
    }
    this.G = G; this.n = mechas;
    this.p = new Float32Array(mechas * NP * 3); this.v = new Float32Array(mechas * NP * 3); this.primero = true;
    this.datos = new Float32Array(mechas * SEG * 4);
    this.tex = new THREE.DataTexture(this.datos, SEG, mechas, THREE.RGBAFormat, THREE.FloatType);
    // base cúbica precalculada para suavizar la guía
    this.bas = [...Array(SEG)].map((_, i) => { const x = i / (SEG - 1) * (NP - 1), k = Math.min(NP - 2, x | 0), t = x - k, m = 1 - t; return [k, m * m * m / 6, (3 * t * t * t - 6 * t * t + 4) / 6, (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6, t * t * t / 6]; });
    const pos = [], idx = [];
    for (let i = 0; i < SEG; i++) { pos.push(i, -1, 0, i, 1, 0); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); } }
    const aG = new Float32Array(pelos * 4), aO = new Float32Array(pelos * 4), aL = new Float32Array(pelos);
    const vec = G.map((g, i) => G.map((h, j) => [j, h.s === g.s && j !== i ? (h.A - g.A) ** 2 * 2 + (h.B - g.B) ** 2 * .5 : 9]).sort((a, b) => a[1] - b[1]).slice(0, 4).map(x => x[0]));
    for (let i = 0; i < pelos; i++) {
      const g = i % mechas, h = vec[g][az() * 4 | 0], w = az() * .55;
      aG.set([g, h, w, az()], i * 4);
      aO.set([az() * TAU, Math.sqrt(az()), lerp(G[g].A, G[h].A, w), lerp(G[g].B, G[h].B, w)], i * 4);
      aL[i] = 1 - .20 * Math.pow(az(), 2.4) - .17 * G[g].r2 * (.35 + .65 * Math.abs(G[g].A));
    }
    const geo = n => { const q = new THREE.InstancedBufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.setAttribute('aG', this.iG); q.setAttribute('aO', this.iO); q.setAttribute('aL', this.iL); q.instanceCount = n; return q; };
    this.iG = new THREE.InstancedBufferAttribute(aG, 4); this.iO = new THREE.InstancedBufferAttribute(aO, 4); this.iL = new THREE.InstancedBufferAttribute(aL, 1);
    this.max = pelos;
    this.rt = new THREE.WebGLRenderTarget(512, 512, { depthTexture: new THREE.DepthTexture(512, 512, THREE.FloatType) });
    this.luz = new THREE.OrthographicCamera(-7.5, 7.5, 7.5, -7.5, 2, 26); this.luz.position.set(-6, 7, 11); this.luz.lookAt(0, 0, 0); this.luz.updateMatrixWorld();
    const c = () => new THREE.Color(), dir = this.luz.position.clone().normalize();
    this.u = {
      uTex: { value: this.tex }, uProf: { value: this.rt.depthTexture }, uLuzVP: { value: new THREE.Matrix4() }, uLuzDir: { value: dir }, uLuz: { value: new THREE.Vector3(-5, 6.5, 10) },
      uPx: { value: .001 }, uAncho: { value: .0075 }, uMecha: { value: .3 }, uGiro: { value: 0 }, uPunta: { value: .5 }, uCorte: { value: .6 }, uBarrido: { value: -2 }, uCrece: { value: 0 }, uFrizz: { value: .02 }, uT: { value: 0 }, uSuelo: { value: -99 },
      uR0: { value: c() }, uM0: { value: c() }, uP0: { value: c() }, uR1: { value: c() }, uM1: { value: c() }, uP1: { value: c() }, uTinte: { value: 1 }, uDens: { value: 1.5 }, uBrillo: { value: 1 }, uLuzRango: { value: 24 },
    };
    const mat = (pieza, sombra) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, uniforms: { ...this.u, uPieza: { value: pieza }, uSombra: { value: sombra }, ...(sombra ? { uProf: { value: null } } : {}) } });
    const malla = (n, a, b) => { const m = new THREE.Mesh(geo(n), mat(a, b)); m.frustumCulled = false; return m; };
    this.pelo = malla(pelos, 0, 0); this.pieza = malla(pelos >> 1, 1, 0); this.pieza.visible = false;
    this.sombra = new THREE.Scene(); this.mSombra = malla(Math.min(pelos, 4500), 0, 1); this.sombra.add(this.mSombra);
    this.grupo = new THREE.Group(); this.grupo.add(this.pelo, this.pieza);
    this.o = new Float32Array(3); this.o2 = new Float32Array(3);
  }
  calidad(q) { const n = Math.round(this.max * q); this.pelo.geometry.instanceCount = n; this.pieza.geometry.instanceCount = n >> 1; this.u.uAncho.value = .0075 / Math.sqrt(q); }
  // a, b: formas; m: mezcla 0..1; k: medidas; mano: puntero {x,y,vx,vy,f}
  paso(a, b, m, k, mano, t, viento) {
    const { G, p, v, o, o2 } = this, fa = F[a], fb = F[b], prim = this.primero;
    for (let g = 0, i = 0; g < this.n; g++) {
      const q = G[g];
      for (let j = 0; j < NP; j++, i += 3) {
        const u = j / (NP - 1); fa(o, q, u, k);
        if (m > 0 && a !== b) { const w = ss(0, 1, clamp(m * 1.45 - u * .45)); if (w > 0) { fb(o2, q, u, k); o[0] = lerp(o[0], o2[0], w); o[1] = lerp(o[1], o2[1], w); o[2] = lerp(o[2], o2[2], w); } }
        const x = o[0] + k.x + viento * u * u * (.16 * Math.sin(t * .9 + u * 2.4 + q.A * 1.3) + .07 * Math.sin(t * 2.1 + q.r1 * 6 + u * 5)), y = o[1] + k.y, z = o[2] + viento * u * u * .14 * Math.cos(t * .7 + q.B * 2 + u * 3);
        if (prim) { p[i] = x; p[i + 1] = y; p[i + 2] = z; continue; }
        const kk = lerp(.20, .05, u) * k.K, am = k.Am;
        let vx = (v[i] + (x - p[i]) * kk) * am, vy = (v[i + 1] + (y - p[i + 1]) * kk) * am, vz = (v[i + 2] + (z - p[i + 2]) * kk) * am;
        if (mano.f > .01) {
          const dx = p[i] - mano.x, dy = p[i + 1] - mano.y, d2 = dx * dx + dy * dy * .6;
          if (d2 < 2.2) { const e = Math.exp(-d2 * 2.4) * mano.f * (.25 + u); vx += (mano.vx * .10 + dx * .05) * e; vy += mano.vy * .035 * e; vz -= (.035 + Math.abs(mano.vx) * .05) * e; }
        }
        v[i] = vx; v[i + 1] = vy; v[i + 2] = vz; p[i] += vx; p[i + 1] += vy; p[i + 2] += vz;
      }
    }
    this.primero = false;
  }
  subir() {
    const { p, datos } = this;
    for (let g = 0, w = 0; g < this.n; g++) {
      const b0 = g * NP;
      for (let i = 0; i < SEG; i++, w += 4) {
        const [k, a, b, c, d] = this.bas[i], i0 = (b0 + Math.max(0, k - 1)) * 3, i1 = (b0 + k) * 3, i2 = (b0 + k + 1) * 3, i3 = (b0 + Math.min(NP - 1, k + 2)) * 3;
        for (let e = 0; e < 3; e++) datos[w + e] = p[i0 + e] * a + p[i1 + e] * b + p[i2 + e] * c + p[i3 + e] * d;
      }
    }
    this.tex.needsUpdate = true;
  }
  dibujarSombra(r) {
    this.u.uLuzVP.value.multiplyMatrices(this.luz.projectionMatrix, this.luz.matrixWorldInverse);
    const c = r.getClearAlpha(); r.setRenderTarget(this.rt); r.clear(); r.render(this.sombra, this.luz); r.setRenderTarget(null); r.setClearAlpha(c);
  }
}
