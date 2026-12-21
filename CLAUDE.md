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
8. **Gasto con cabeza.** Antes de generar imágenes o vídeo con Higgsfield, o de usar `create` de 21st, se calcula el coste y se pregunta a Manu. Nunca lotes sin pedirlo.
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
  pendientes.md       lo que debe aportar el cliente (legal, tarifas, fotos, accesos)
  web/                el código de la web (Astro o HTML estático)
  informes/           críticas, QA y partes de cierre
```

Orden: `investigacion` → `estrategia` → `textos` y `direccion-de-arte` (plan visual) → `interfaz` + `experiencia-3d` + `marca-movimiento` + `desarrollo` → `seo-local` → revisores (`revisor-frontera`, `revisor-seguridad`, `direccion-de-arte`, `calidad`) → máximo dos rondas de correcciones → `video` (recorrido de 90 s) → Manu → `lanzamiento`. Después, `contenido`, `mantenimiento` y `administracion` cada mes.

Cada entrega es un archivo, no un mensaje. El orquestador lleva `clientes/<cliente>/progreso.md` con qué se hizo y qué sigue.

## Listón de diseño

- `docs/liston-de-calidad.md` manda. Si una página parece una plantilla o «hecha por IA», se devuelve aunque pase todos los comprobadores.
- Referencias en `docs/inspiracion/`: se toma técnica y nivel, nunca marca ni efecto firma.
- Antes de publicar: `python3 herramientas/qa-maquetacion.py clientes/<cliente>/web/dist` con `FALLOS: 0`, y las comprobaciones de `calidad`.
- Las reglas de maquetación de Palanca siguen valiendo: nada más ancho que su tarjeta (`minmax(0, 1fr)`, `box-sizing: border-box`), ninguna barra fija tapa un botón, pestañas que caben en 390 px, lo pegajoso con fondo opaco, contraste propio en casillas y opciones.

## Infraestructura estándar

Web estática en Cloudflare, datos en Supabase (UE, RLS en todas las tablas), correo con Resend. Subdominios: `staging.` (pruebas, protegido y `noindex`), `mail.` (correo automático), `news.` (marketing). Detalle en la skill `lanzamiento-web`.

## Skills

378 skills: 261 heredadas de Palanca, 14 propias de la agencia y 103 externas elegidas en GitHub (SEO, blog, 3D, Cloudflare, ElevenLabs, vídeo), con origen y licencia en `.claude/skills/_externas-21dic.md`. Solo se ven las de `.claude/settings.json`; el resto se llama con `/nombre`. El catálogo heredado está en `docs/skills-catalogo-palanca.md`. Las skills de marketing de coreyhaines31 están pensadas para EE. UU.: aquí mandan estas reglas y el castellano de España.
