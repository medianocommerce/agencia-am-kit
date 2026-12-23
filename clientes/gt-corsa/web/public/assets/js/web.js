(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mez=(a,b,t)=>a+(b-a)*t,suave=t=>t*t*(3-2*t);
const euro=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' €';
const movil=()=>innerWidth<=820;
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- secuencias de fotogramas ---------- */
const chico=movil();
const ESPERA={},PAQS={g:6,t:5,n:6,mg:2,mt:2,mn:2};window.PAQ=(p,f)=>ESPERA[p](f);
class Seq{
  constructor(p,n){this.p=p;this.n=chico?Math.ceil(n/2):n;this.k=n/this.n;this.f=[];this.ok=0}
  carga(fin){
    if(this.pr)return this.pr;
    const p=(chico?'m':'')+this.p;
    return this.pr=new Promise(r=>{
      ESPERA[p]=fr=>{for(const i in fr){const m=new Image();m.onload=()=>{this.f[i]=m;this.ok++;fin&&fin(this);if(this.ok===this.n)r(this)};m.src='data:image/webp;base64,'+fr[i]}};
      const n=PAQS[p];let k=0;const sig=()=>{if(k>=n)return;const e=document.createElement('script');e.src=`assets/giro/${p}-${k++}.js`;e.onload=()=>{e.remove();sig()};document.head.append(e)};sig();sig()});
  }
  en(x,vuelta){ // el fotograma cargado más cercano
    let i=Math.round(x/this.k);i=vuelta?((i%this.n)+this.n)%this.n:lim(i,0,this.n-1);
    for(let d=0;d<this.n;d++){const a=vuelta?(i-d+this.n)%this.n:i-d,b=vuelta?(i+d)%this.n:i+d;if(this.f[a])return this.f[a];if(this.f[b])return this.f[b]}
  }
}
const GIRO=new Seq('g',72),SEDA=new Seq('t',56),TUNEL=new Seq('n',61);
const pinta=(cv,im)=>{if(!im||cv._u===im)return;cv._u=im;const c=cv.getContext('2d');if(cv.width!==im.naturalWidth){cv.width=im.naturalWidth;cv.height=im.naturalHeight}c.clearRect(0,0,cv.width,cv.height);c.drawImage(im,0,0)};

/* ---------- el salón ---------- */
const N=SALON.length,flota=Object.fromEntries(FLOTA.map(f=>[f.k,f]));
const salon=$('#salon'),fijo=$('.fijo',salon),escena=$('#escena'),lema=$('#lema');
$('#coches').innerHTML=SALON.map((c,i)=>`<div class="coche"><img src="assets/img/${c.k}.webp" alt="${flota[c.k].m} ${flota[c.k].n}" width="1920" height="1080"${i>1&&i<4?' loading="lazy"':''}>${i?'':'<canvas class="giro" width="1400" height="506" hidden></canvas>'}</div>`).join('');
$('#muros').innerHTML=SALON.map(c=>`<p class="muro">${c.muro}</p>`).join('');
$('#rail').innerHTML=SALON.map((c,i)=>`<button data-ir="${i+1}">${flota[c.k].m} ${flota[c.k].n}</button>`).join('');
const coches=$$('.coche',escena),muros=$$('#muros .muro'),railes=$$('#rail button');
// cada nombre llena la pared; la base queda justo por encima del techo del coche
const CM={roma:[25.5,50],'911':[16.4,43],f8:[16,46],g63:[21,38],huracan:[15,42]};
const colocaMuros=()=>muros.forEach((m,i)=>{let[s,b]=CM[SALON[i].k];if(movil()){s=Math.min(s*.62,17);b=Math.min(b,44)}m.style.cssText='font-size:100px;width:max-content;right:auto';const w=m.offsetWidth;m.style.cssText='';m.style.fontSize=Math.min(escena.offsetWidth*s/100,innerWidth*.93*100/w)+'px';m.style.bottom=(100-b)+'%'});

let pos=0,gx=0,gv=0,activo=-1,tira=null;
const giro=$('.giro');
const wrap=d=>((d+N/2)%N+N)%N-N/2;
const escalon=x=>{const e=Math.floor(x),f=x-e;return e+suave(lim((f-.22)/.56))}; // se detiene delante de cada coche
const total=()=>salon.offsetHeight-fijo.offsetHeight;
function ir(k){const y=salon.offsetTop+total()*(k===0?0:(k+.0)/N);scrollTo({top:y,behavior:calma?'auto':'smooth'})}
function salonPinta(){
  const r=lim((scrollY-salon.offsetTop)/total())*N; // 0: lema · 1..5: coches
  pos=escalon(r);
  const intro=1-lim(pos),p=Math.max(0,pos-1);
  lema.style.opacity=lim(intro*1.6-.6);lema.style.transform=`translateY(${-(1-intro)*30}%)`;
  coches.forEach((c,i)=>{const d=wrap(i-p),a=Math.abs(d),v=a<1.7;c.style.visibility=v?'':'hidden';if(!v)return;
    const s=1-.2*Math.min(a,1);
    c.style.transform=`translate3d(${d*(movil()?60:58)}%,${-Math.min(a,1)*2.2}%,0) scale(${s})`;
    c.style.filter=a<.01?'':`brightness(${1-.62*Math.min(a,1)})`;c.style.zIndex=a<.5?2:1});
  muros.forEach((m,i)=>{const d=wrap(i-p),o=lim(1-Math.abs(d)*2.1)*(i?1:lim(pos*1.6-.6));m.style.opacity=o;m.style.visibility=o?'':'hidden';m.style.transform=`translate3d(${d*46}%,0,0)`});
  const n=Math.round(p);$('#rail').style.setProperty('--p',(p+lim(pos))/N);
  const en=pos>.5;$('#entrada').classList.toggle('oculto',en);$('#ficha').classList.toggle('oculto',!en||Math.abs(p-n)>.32);
  $$('.paso',fijo).forEach(b=>{b.style.opacity=en?1:0;b.style.visibility=en?'':'hidden'});$('#rail').style.opacity=en?1:0;$('#rail').style.visibility=en?'':'hidden';
  const roma=n===0&&Math.abs(p)<.05;$('#gira').style.opacity=roma&&en&&!tocado?1:0;fijo.classList.toggle('agarra',roma);
  if(n!==activo){activo=n;ficha(n)}
}
let tocado=false;
function ficha(i){
  const c=SALON[i],f=flota[c.k],F=$('#ficha');
  $('.apodo',F).textContent=c.apodo;$('.nombre',F).textContent=f.m+' '+f.n;$('.frase',F).textContent=c.frase;
  $('dl',F).innerHTML=`<div><dt>Potencia</dt><dd>${c.cv} <small>CV</small></dd></div><div><dt>0 a 100</dt><dd>${c.s} <small>s</small></dd></div><div><dt>Plazas</dt><dd>${c.pl}</dd></div>`;
  $('.precio',F).innerHTML=`${euro(f.p)} <small>al día, desde</small>`;
  railes.forEach((b,j)=>b.setAttribute('aria-current',j===i));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ir]');if(b)ir(+b.dataset.ir)});
$$('.paso',fijo).forEach(b=>b.onclick=()=>{const k=Math.round(pos)+ +b.dataset.paso;ir(k<0?0:k>N?1:k)});
addEventListener('keydown',e=>{if($('#caja').open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const y=scrollY-salon.offsetTop;if(y<0||y>total())return;
  if(e.key==='ArrowRight')ir(Math.min(N,Math.round(pos)+1));if(e.key==='ArrowLeft')ir(Math.max(0,Math.round(pos)-1))});

/* girar el Roma, o pasar de coche deslizando */
fijo.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;tira={x:e.clientX,gx,r:Math.abs(Math.max(0,pos-1))<.05,ux:e.clientX,t:e.timeStamp,v:0};if(tira.r){fijo.setPointerCapture(e.pointerId);fijo.classList.add('agarrado');gv=0}});
fijo.addEventListener('pointermove',e=>{if(!tira||!tira.r)return;const d=e.clientX-tira.x;gx=tira.gx-d/escena.offsetWidth*96;tira.v=mez(tira.v,-(e.clientX-tira.ux)/escena.offsetWidth*96/Math.max(1,e.timeStamp-tira.t)*16,.4);tira.ux=e.clientX;tira.t=e.timeStamp;if(Math.abs(d)>6)tocado=true;pide()});
const suelta=e=>{if(!tira)return;if(tira.r)gv=lim(tira.v,-3,3);else if(e.type==='pointerup'){const d=e.clientX-tira.x;if(Math.abs(d)>50)ir(lim(Math.round(pos)-Math.sign(d),0,N))}tira=null;fijo.classList.remove('agarrado');pide()};
fijo.addEventListener('pointerup',suelta);fijo.addEventListener('pointercancel',suelta);
function giroPinta(){
  if(!GIRO.ok)return;
  // al irse a otro coche, el Roma vuelve a su sitio
  if(!tira&&pos>1.3&&gx%72){gx=0;gv=0}
  const im=GIRO.en(gx,true);if(!im)return;
  if(gx!==0||!giro.hidden){giro.hidden=false;giro.previousElementSibling.style.visibility='hidden';pinta(giro,im)}
}

/* ---------- túnel ---------- */
const tunel=$('#tunel'),film=$('#film'),actos=$$('.actos>div');
function tunelPinta(){
  const h=innerHeight,r=tunel.getBoundingClientRect();if(r.top>h||r.bottom<0)return;
  TUNEL.carga(()=>pide());
  const x=lim((scrollY-tunel.offsetTop+h*.25)/(tunel.offsetHeight-h*.9)),im=TUNEL.en(x*60);
  if(im){const W=film.clientWidth,H=film.clientHeight,d=Math.min(devicePixelRatio||1,chico?1.5:1.25),w=W*d|0,g=H*d|0,c=film.getContext('2d');
    if(film.width!==w||film.height!==g){film.width=w;film.height=g;film._u=0}
    if(film._u!==im){film._u=im;const e=Math.max(w/im.naturalWidth,g/im.naturalHeight),a=im.naturalWidth*e,b=im.naturalHeight*e;c.drawImage(im,(w-a)/2,(g-b)*.6,a,b)}}
  const y=lim((scrollY-tunel.offsetTop)/(tunel.offsetHeight-h))*4;
  actos.forEach((a,i)=>{const u=y-i,o=i===3?lim((u+.12)*5):lim((i?u:u+.3)*6)*lim((.92-u)*6);a.style.opacity=o;a.style.transform=`translateY(${(1-lim(o))*(u>.5&&i<3?-24:24)}px)`;a.style.visibility=o?'visible':'hidden'});
}

/* ---------- la trazada ---------- */
const svg=$('#traza'),[halo,via]=$$('path',svg),cabeza=$('circle',svg);let LT=[],LL=0,Y0=0;
function traza(){
  const L=$('#lienzo').getBoundingClientRect(),P=$$('.t').map(t=>{const r=t.getBoundingClientRect();return[r.left-L.left,r.top-L.top,t.classList.contains('fin')]});
  svg.setAttribute('height',$('#lienzo').offsetHeight);
  let d=`M${P[0][0]} ${P[0][1]}`;
  for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[x,y,f]=P[i];if(f)d+=`L${x} ${y}`;else{const k=Math.min((y-b)*.5,Math.max(180,Math.abs(x-a)*.42));d+=`C${a} ${b+k} ${x} ${y-k} ${x} ${y}`}}
  halo.setAttribute('d',d);via.setAttribute('d',d);LL=via.getTotalLength();LT=[];
  for(let i=0;i<=400;i++){const p=via.getPointAtLength(LL*i/400);LT.push([p.x,p.y])}Y0=P[0][1];
  for(const p of[halo,via])p.style.strokeDasharray=LL+' '+LL;
}
function trazaPinta(){
  if(!LL)return;const fin=document.documentElement.scrollHeight-innerHeight-scrollY;
  const y=scrollY-$('#lienzo').offsetTop+innerHeight*(fin<innerHeight*.6?mez(1.1,.62,fin/(innerHeight*.6)):.62);
  let i=LT.findIndex(p=>p[1]>=y);if(i<0)i=400;
  // el último tramo es horizontal: subraya el logo al llegar al final
  const u=LT[400][1]-3,j=LT.findIndex(p=>p[1]>=u);if(i>=j)i=Math.round(mez(j,400,lim(1-fin/(innerHeight*.35))));
  const l=LL*i/400;for(const p of[halo,via])p.style.strokeDashoffset=LL-l;
  cabeza.setAttribute('cx',LT[i][0]);cabeza.setAttribute('cy',LT[i][1]);cabeza.style.opacity=y>Y0?1:0;
}

/* ---------- bucle: solo pinta cuando algo cambia ---------- */
let cola=0;
function pide(){if(!cola)cola=requestAnimationFrame(cuadro)}
function cuadro(){cola=0;
  if(!tira&&Math.abs(gv)>.02){gx+=gv;gv*=.94;pide()}
  salonPinta();giroPinta();tunelPinta();trazaPinta()}
addEventListener('scroll',pide,{passive:true});
let rz;const mide=()=>{colocaMuros();traza();pide()};addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{mide();caja.open&&R.s&&ajusta()},120)});
new ResizeObserver(()=>{clearTimeout(rz);rz=setTimeout(mide,60)}).observe($('#flota'));

/* ---------- buscador ---------- */
const TIPOS=[['','Todo'],['d','Deportivo'],['s','SUV'],['c','Descapotable'],['b','Berlina o familiar']];
const marcas=[...new Set(FLOTA.map(f=>f.m))];
const Q={m:'',t:'',tope:1900,o:0,todo:false};
$('#marcas').innerHTML=['',...marcas].map(m=>`<button type="button" data-m="${m}" aria-pressed="${!m}">${m||'Todas'}<sup>${m?FLOTA.filter(f=>f.m===m).length:FLOTA.length}</sup></button>`).join('');
$('#tipos').innerHTML=TIPOS.map(([k,n])=>`<button type="button" data-t="${k}" aria-pressed="${!k}">${n}</button>`).join('');
function busca(){
  let r=FLOTA.filter(f=>(!Q.m||f.m===Q.m)&&(!Q.t||f.t.includes(Q.t))&&(f.p||1900)<=Q.tope);
  if(Q.o)r=[...r].sort((a,b)=>((a.p||9e3)-(b.p||9e3))*(Q.o==1?1:-1));
  const filtra=Q.m||Q.t||Q.tope<1900,ver=Q.todo||filtra?r:r.slice(0,movil()?6:9);
  $('#cuenta').textContent=r.length?(r.length===1?'Un coche te encaja.':filtra?`${r.length} coches te encajan.`:`${r.length} coches, todos nuestros.`):'Con esos filtros no queda ninguno. Sube un poco el precio o cambia de marca.';
  const viejos={};$$('#lista li').forEach(l=>viejos[l.dataset.k]=l.getBoundingClientRect());
  $('#lista').innerHTML=ver.map(f=>`<li data-k="${f.k}"><button type="button" data-coche="${f.k}"><span class="foto"><img src="assets/flota/${f.k}.webp" alt="" width="900" height="483" loading="lazy"></span><span class="dato"><b>${f.n}</b><span class="eu">${f.p?euro(f.p):'Consultar'}</span><span>${f.m}</span><span>${f.p?'al día, desde':''}</span></span></button></li>`).join('');
  $('#mas').hidden=ver.length===r.length;$('#mas').style.display=$('#mas').hidden?'none':'';
  if(!calma)$$('#lista li').forEach((l,i)=>{const a=viejos[l.dataset.k],b=l.getBoundingClientRect();
    if(a)l.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],{duration:560,easing:'cubic-bezier(.16,1,.3,1)'});
    else if(Object.keys(viejos).length)l.animate([{transform:'translateX(60px)',opacity:0},{transform:'none',opacity:1}],{duration:520,delay:Math.min(i,8)*35,fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'})});
}
const pulsa=(c,b)=>$$('button',c).forEach(x=>x.setAttribute('aria-pressed',x===b));
$('#marcas').onclick=e=>{const b=e.target.closest('button');if(b){Q.m=b.dataset.m;pulsa($('#marcas'),b);busca()}};
$('#tipos').onclick=e=>{const b=e.target.closest('button');if(b){Q.t=b.dataset.t;pulsa($('#tipos'),b);busca()}};
const tope=()=>{const v=Q.tope=+$('#tope').value;$('#topev').textContent=euro(v);$('#tope').style.setProperty('--v',(v-400)/15+'%')};
$('#tope').oninput=()=>{tope();busca()};$('#orden').onchange=e=>{Q.o=+e.target.value;busca()};$('#mas').onclick=()=>{Q.todo=true;busca()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-coche]');if(b)abre(b.dataset.coche)});

/* ---------- servicios ---------- */
const SV=[['Alquiler sin conductor','Para los que les gusta conducir.','Disfruta de cualquier vehículo de nuestra flota premium sin más límites que los que tú te pongas.','d-sin'],
['Alquiler con conductor','Un chófer a la altura de la situación.','Si prefieres el confort sin complicaciones, tú vas detrás y nosotros nos ocupamos del camino.','d-con'],
['Eventos','Momentos únicos que requieren coches únicos.','Celebraciones, bodas, eventos corporativos, exposiciones. Toda la flota está disponible.','d-eventos'],
['Rutas','Para regalar o para disfrutar en solitario, tú eliges.','Rutas en grupo por los paisajes más emblemáticos de cada zona. Desde Madrid, los puertos de Canencia, la Morcuera y Navacerrada.','d-rutas'],
['Servicios personalizados','Diseñamos tu experiencia al volante de principio a fin.','Estamos abiertos a cualquier tipo de petición. Pregunta sin compromiso.','d-medida']];
$('#serv').innerHTML=SV.map((s,i)=>`<div><button type="button" id="sb${i}" aria-expanded="${!i}" aria-controls="sp${i}">${s[0]}<i></i></button><div class="cae${i?'':' ab'}" id="sp${i}" role="region" aria-labelledby="sb${i}"><p><span><b>${s[1]}</b>${s[2]}</span></p></div></div>`).join('');
$('#lamina').innerHTML=SV.map((s,i)=>`<img src="assets/img/${s[3]}.webp" alt="" loading="lazy"${i?'':' class="va"'}>`).join('');
$$('#serv button').forEach((b,i)=>b.onclick=()=>{$$('#serv button').forEach((x,j)=>{x.setAttribute('aria-expanded',i===j);x.parentNode.lastElementChild.classList.toggle('ab',i===j);$$('#lamina img')[j].classList.toggle('va',i===j)})});

/* ---------- destinos ---------- */
const [mx,my]=MAPA.c.Madrid,CI={Madrid:'Nuestra casa. Aquí está la flota y aquí puedes alquilar desde un solo día.',Marbella:'De la puerta de tu casa a Puerto Banús.',Ibiza:'El coche cruza el mar antes que tú.',Valencia:'Llega contigo a la costa.',Barcelona:'Donde lo quieras: hotel, oficina o aeropuerto.'};
$('#mapa').innerHTML=`<defs><pattern id="celosia" width="13" height="19" patternUnits="userSpaceOnUse"><path d="M0 0l13 19M13 0L0 19" stroke="#8d8f93" stroke-width=".9" fill="none"/></pattern></defs><path class="pt" d="${MAPA.pt}"/><path class="es" d="${MAPA.es}"/>`+
 Object.entries(MAPA.c).filter(([n])=>n!=='Madrid').map(([n,[x,y]])=>{const cx=(mx+x)/2+(y-my)*.24,cy=(my+y)/2-(x-mx)*.24;return`<path class="ruta" pathLength="1" data-c="${n}" d="M${mx} ${my}Q${cx} ${cy} ${x} ${y}"/>`}).join('')+
 Object.entries(MAPA.c).map(([n,[x,y]])=>`<circle class="punto" data-c="${n}" cx="${x}" cy="${y}" r="7"/><text x="${x+(n==='Barcelona'?-12:12)}" y="${y+(n==='Barcelona'?26:-10)}"${n==='Barcelona'?' text-anchor="end"':''}>${n}</text>`).join('');
$('#ciudades').innerHTML=Object.keys(MAPA.c).map(n=>`<button type="button" data-c="${n}">${n}</button>`).join('');
let ciudad='Madrid';
function elige(n){ciudad=n;$$('#ciudades button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===n));$$('#mapa [data-c]').forEach(p=>p.classList.toggle('va',p.dataset.c===n||p.classList.contains('punto')&&p.dataset.c==='Madrid'));
  $('#cinfo').textContent=CI[n]+(n==='Madrid'?'':' Fuera de Madrid, el alquiler mínimo es de tres días.')}
$('#ciudades').onclick=e=>{const b=e.target.closest('button');if(b)elige(b.dataset.c)};
if(matchMedia('(hover:hover)').matches)$('#ciudades').addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b)elige(b.dataset.c)});
elige('Madrid');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>ciudad==='Madrid'&&elige('Marbella'),500)}},{threshold:.5}).observe($('#mapa'));

/* ---------- el desvelado ---------- */
const caja=$('#caja'),cv=$('#cv'),cimg=$('#cimg'),R={};let anim=0,cg=0,ct=0,dt=null,espera=0,fase='';
const cvGiro=()=>{pinta(cv,GIRO.en(cg,true));const f=((Math.round(cg)%72)+72)%72;$$('#vistas [data-f]').forEach(b=>b.classList.toggle('va',Math.min(Math.abs(b.dataset.f-f),72-Math.abs(b.dataset.f-f))<3))};
function mueve(de,a,ms,f,fin,cur=suave){cancelAnimationFrame(anim);const t0=performance.now();(function p(t){const u=lim((t-t0)/ms);f(mez(de,a,cur(u)));if(u<1)anim=requestAnimationFrame(p);else fin&&fin()})(t0)}
function abre(k,meses){
  const f=flota[k],s=SALON.find(x=>x.k===k);R.f=f;R.s=s;R.meses=meses;
  $('#cnom').textContent=s?s.apodo:f.n;$('#cfra').textContent=s?`${f.m} ${f.n}. ${s.frase}`:f.m+', de la flota propia de GT Corsa.';
  $('#cdat').innerHTML=(s?[['Potencia',s.cv+' CV'],['0 a 100',s.s+' s'],['Motor',s.motor],['Plazas',s.pl],['Incluidos','250 km al día'],['Fianza',euro(s.fi)]]:[['Por día',f.p?'Desde '+euro(f.p):'A consultar'],['Marca',f.m]]).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#cmuro').textContent=s?s.apodo:'';$('#cfoto').hidden=!!s;if(!s)$('#cfoto img').src=`assets/flota/grande/${k}.webp`,$('#cfoto img').classList.add('apagado'),$('#cfoto img').alt=f.m+' '+f.n;
  const roma=k==='roma';$('#vistas').hidden=!roma;cv.hidden=!roma;cimg.hidden=!s||roma;$('#caja .coches').style.display=s?'':'none';
  $('#caja .escena').style.opacity=s?1:0;$('#espera').style.display=roma?'':'none';$('#cmuro').classList.add('no');$('#cmsg').textContent='';
  $('#cciu').value=ciudad;R.dias=1;cuenta();
  caja.classList.add('oscura');if(!caja.open)caja.showModal();if(s)ajusta();caja.scrollTop=0;document.body.classList.add('quieto');
  if(roma)tapa();else if(s){cimg.src=`assets/img/${k}.webp`;cimg.classList.add('apagado');setTimeout(()=>{cimg.classList.remove('apagado');destapado()},500)}else{const m=$('#cfoto img'),v=()=>setTimeout(()=>{m.classList.remove('apagado');destapado()},350);m.decode().then(v,v)}
}
// el nombre cabe siempre en la pared que deja libre el panel
function ajusta(){const m=$('#cmuro'),e=$('#caja .escena'),ph=movil(),W=e.offsetWidth,ce=ph?1:Math.min(1,(innerWidth-400)/(W*.8));e.style.setProperty('--ce',ce);e.style.setProperty('--cy',-Math.max(0,innerHeight-e.offsetHeight*ce)*.38+'px');
  m.style.cssText='font-size:100px;width:max-content;right:auto';const w=m.offsetWidth;m.style.cssText='';
  m.style.fontSize=Math.min(W*.15,100*(ph?innerWidth*.92:(innerWidth-400)*.9/ce)/w)+'px'}
function tapa(){fase='seda';ct=0;caja.classList.add('oscura');$('#cmuro').classList.add('no');cv._u=0;GIRO.carga();
  const c=()=>{if(fase==='seda')pinta(cv,SEDA.en(ct))};SEDA.carga(c);c();
  clearTimeout(espera);const intenta=()=>{if(fase!=='seda'||dt)return;if(SEDA.ok<SEDA.n*.9)espera=setTimeout(intenta,200);else desvela()};espera=setTimeout(intenta,1900)}
function desvela(){mueve(ct,55,(55-ct)*(calma?14:52),v=>{ct=v;pinta(cv,SEDA.en(v));if(v>40)destapado()},()=>{fase='giro';cg=0;cvGiro()},u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2)}
function destapado(){caja.classList.remove('oscura');$('#cmuro').classList.remove('no')}
const esc=$('#caja .escena');
esc.addEventListener('pointerdown',e=>{if(cv.hidden)return;esc.setPointerCapture(e.pointerId);if(fase==='seda'&&ct>1&&!dt)return;dt={x:e.clientX,cg,ct};cancelAnimationFrame(anim)});
esc.addEventListener('pointermove',e=>{if(!dt)return;const d=(e.clientX-dt.x)/esc.offsetWidth;if(fase==='seda'){ct=lim(dt.ct+Math.abs(d)*120,0,55);pinta(cv,SEDA.en(ct))}else{cg=dt.cg-d*96;cvGiro()}});
const fuera=()=>{if(!dt)return;dt=null;if(fase==='seda')desvela()};esc.addEventListener('pointerup',fuera);esc.addEventListener('pointercancel',fuera);
$('#vistas').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('tapa'in b.dataset)return tapa();if(fase!=='giro')return;let a=+b.dataset.f,d=((a-cg)%72+108)%72-36;mueve(cg,cg+d,300+Math.abs(d)*32,v=>{cg=v;cvGiro()})};
function cuenta(){
  const c=$('#cciu').value,min=c==='Madrid'?1:3;R.dias=Math.max(min,R.dias);const n=R.dias,p=R.f.p;$('#cdias').textContent=n;
  $('#cmin').textContent=min>1?'Fuera de Madrid, el alquiler mínimo es de tres días.':'';
  $('#ctot').textContent=p?euro(p*n):'A consultar';
  $('#ccond').textContent=`Precio orientativo${p?`: ${euro(p)} por ${n===1?'un día':n+' días'}`:''}. El definitivo lo confirma GT Corsa al reservar.${R.s?` Por meses, desde ${euro(R.s.mes)}.`:''}`;$('#cmsg').textContent='';
}
$('#cciu').onchange=cuenta;$$('.dias button').forEach(b=>b.onclick=()=>{R.dias=lim(R.dias+ +b.dataset.d,1,30);cuenta()});
$('#cwa').onclick=()=>{const c=$('#cciu').value;$('#cmsg').textContent=`En la web real se abre WhatsApp con este mensaje: «Hola, me gustaría reservar el ${R.f.m} ${R.f.n} ${R.dias===1?'un día':R.dias+' días'}, con entrega en ${c==='Otro punto de España o Portugal'?'otro punto de España o Portugal':c}».`};
const cierra=()=>caja.close();$('#cierra').onclick=cierra;
caja.addEventListener('close',()=>{document.body.classList.remove('quieto');cancelAnimationFrame(anim);clearTimeout(espera);fase='';dt=null});
$('#reservar').onclick=()=>abre(SALON[activo].k);
$('[data-mes]').onclick=()=>{$('#habla [name=mensaje]').value='Me interesa un alquiler de larga duración.';$('#contacto').scrollIntoView({behavior:calma?'auto':'smooth'});setTimeout(()=>$('#habla [name=nombre]').focus({preventScroll:true}),900)};

/* ---------- contacto y menú ---------- */
$('#habla').onsubmit=e=>{e.preventDefault();$('#habla [role=status]').textContent='Esto es una maqueta: no se ha enviado nada. En la web real, el mensaje le llega al equipo de GT Corsa.'};
const menu=$('#menu'),ab=$('#abre'),pon=v=>{menu.classList.toggle('ab',v);ab.setAttribute('aria-expanded',v);document.body.classList.toggle('quieto',v)};
ab.onclick=()=>pon(!menu.classList.contains('ab'));menu.onclick=e=>{if(e.target.closest('a'))pon(false)};

/* ---------- arranque ---------- */
tope();busca();ficha(0);activo=0;colocaMuros();
if(!calma)escena.classList.add('enciende');
document.fonts.ready.then(mide);addEventListener('load',()=>{mide();setTimeout(()=>GIRO.carga(()=>pide()).then(()=>{
  // una pequeña invitación: el coche se mueve solo un momento
  if(!calma&&!tocado&&gx===0&&pos<1.05){const t0=performance.now();(function p(t){if(tira||tocado)return;const u=lim((t-t0)/1700);gx=u<1?Math.sin(u*Math.PI)*4:0;pide();if(u<1)requestAnimationFrame(p)})(t0)}
  SEDA.carga()}),700)});
pide();
})();
