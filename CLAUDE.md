# Agencia A&M: reglas para Claude

Agencia de webs para negocios en España. Socios: Manu (producto, herramientas y calidad) y Adrián (ventas). Claude hace casi todo el trabajo con los agentes de `.claude/agents/`. El plan de negocio completo está en el documento «Plan de negocio: Agencia A&M».

## Reglas que no se rompen

1. **Nunca redactamos textos legales del cliente**: aviso legal, privacidad, cookies, condiciones de venta o de uso, devoluciones, desistimiento. Se deja la página con el aviso `PENDIENTE DEL CLIENTE` y se apunta en `clientes/<cliente>/pendientes.md`. El cliente los trae de su asesor o de un proveedor especializado. Lo vigila el hook `frontera-legal.py`.
2. **Nada inventado.** Ni reseñas, ni testimonios, ni cifras, ni años de experiencia, ni certificaciones, ni premios, ni fotos de personas «del equipo». Todo dato sale de una fuente que se cita en `clientes/<cliente>/investigacion/fuentes.md`. Lo que falte, se marca como pendiente y se pone un texto de ejemplo claramente señalado.
3. **Reseñas reales y con permiso.** Se pueden mostrar reseñas públicas de Google con su autor, fecha y enlace a la ficha, o con el widget oficial. Nunca se editan ni se eligen solo las de 5 estrellas sin decirlo.
4. **Sin promesas.** Ni posiciones en Google, ni «nº 1», ni «garantizado», ni ahorros que el cliente no haya demostrado.
5. **Presupuestos orientativos.** Toda herramienta de presupuesto dice que el precio es una estimación y que el definitivo lo da el cliente tras la visita. Las tarifas las pone el cliente; si no las ha dado, se usan estimaciones señaladas como tales.
6. **Asistentes de IA con límites**: responden solo con la información de la web y de la ficha del cliente, dicen que son un asistente automático, no dan consejo legal, fiscal ni médico, y pasan a una persona cuando no saben.
7. **Claves fuera del código.** Nunca se escriben en archivos del repositorio. Lo vigila `guarda-claves.py`.
8. **Gasto con cabeza.** El gasto de Higgsfield de cada web se aprueba una vez, en la validación de la dirección, con un tope de 180 créditos. Dentro del tope no se vuelve a preguntar; para pasarse, sí. Fuera de una web aprobada, y para `create` de 21st, se calcula el coste y se pregunta a Manu.
9. **Quien puntúa nunca es quien hizo el trabajo.** `calidad` y `direccion-de-arte` revisan trabajo ajeno.
10. **Nada se publica en el dominio real sin el sí de Manu.** Los mockups viven en direcciones privadas y no indexables.

## Qué vendemos

Webs de nivel 3D, lo más moderno del mercado: Web 3D 2.000 €, con asistente de IA y presupuestador 3.000 €, Completa con SEO 5.000 € (sin IVA). La demo siempre es la Completa. Detalle en `/propuesta-y-onboarding`.

## Cómo se trabaja un cliente

Cada cliente tiene su carpeta `clientes/<cliente>/`:

```
clientes/<cliente>/
  investigacion/      dossier.md, fuentes.md, capturas/, textos-originales/, resenas.json
  estrategia.md       oferta, mensaje, estructura (agente estrategia)
  direccion/          lámina de estilo y direccion.md
  historia/           guion, imágenes clave y clips de la portada
  progreso.md         en qué paso va, créditos gastados
  pendientes.md       lo que debe aportar el cliente (legal, tarifas, fotos, accesos)
  web/                el código de la web (Astro o HTML estático)
  informes/           críticas, QA y partes de cierre
```

**Toda web sigue `/proceso-web`**, de principio a fin. Los pasos, con sus agentes, skills y listas, están en `docs/proceso/PROCESO.md`; el nivel de InSol es el mínimo. En corto:

1. Manu graba la web actual y manda referencias → `investigacion` + `presencia-digital` → `estrategia`.
2. Concepto propio del negocio (`/idear-concepto`, también en las demos rápidas) → lámina de estilo (`/prueba-de-estilo`) → **validación 1: dirección y créditos**.
3. Guion e imágenes fijas (`/historia-con-scroll`) → **validación 2: portada en fijo** → clips y movimiento.
4. `textos`, `interfaz`, `marca-movimiento`, `desarrollo`, `seo-local`.
5. `/revision-antes-de-manu`: comprobadores, `revisor-movil`, `direccion-de-arte`, `revisor-frontera`, `revisor-seguridad`, `calidad`. Máximo dos rondas → **validación 3: web entera**.
6. `/preparar-maqueta-cliente` y material de `ventas` → **validación 4: enviar** → Adrián la enseña y cierra.
7. Datos reales del cliente, revisión del cliente, ensayo → **validación 5: publicar** → `lanzamiento`.
8. Cada mes: `mantenimiento`, `contenido`, `administracion`.

`docs/proceso/criticas-de-manu.md` recoge lo que Manu ya ha tenido que decir. Repetir una de esas es un fallo grave; una crítica nueva se añade el mismo día.

Cada entrega es un archivo, no un mensaje. La sesión principal lleva `progreso.md`.

## Listón de diseño

- `docs/liston-de-calidad.md` manda. Si una página parece una plantilla o «hecha por IA», se devuelve aunque pase todos los comprobadores.
- El nivel de una demo es `demos/peluqueria-raiz/`: cero créditos, un protagonista de principio a fin. Técnicas y puntos de partida por sector en `docs/inspiracion/biblioteca-3d.md`.
- Referencias en `docs/inspiracion/`: se toma técnica y nivel, nunca marca ni efecto firma.
- Antes de enseñar o publicar: `qa-criticas.py` y `qa-maquetacion.py` de `herramientas/` con `FALLOS: 0`, y las comprobaciones de `calidad`.
- Las reglas de maquetación de Palanca siguen valiendo: nada más ancho que su tarjeta (`minmax(0, 1fr)`, `box-sizing: border-box`), ninguna barra fija tapa un botón, pestañas que caben en 390 px, lo pegajoso con fondo opaco, contraste propio en casillas y opciones.

## Infraestructura estándar

Web estática en Cloudflare, datos en Supabase (UE, RLS en todas las tablas), correo con Resend. Subdominios: `staging.` (pruebas, protegido y `noindex`), `mail.` (correo automático), `news.` (marketing). Detalle en la skill `lanzamiento-web`.

## Skills

389 skills: 261 heredadas de Palanca, 23 propias de la agencia y 105 externas elegidas en GitHub (SEO, blog, 3D, Cloudflare, ElevenLabs, vídeo), con origen y licencia en `.claude/skills/_externas-21dic.md` y `_externas-23dic.md`. Solo se ven las de `.claude/settings.json`; el resto se llama con `/nombre`. El catálogo heredado está en `docs/skills-catalogo-palanca.md`. Las skills de marketing de coreyhaines31 están pensadas para EE. UU.: aquí mandan estas reglas y el castellano de España.
