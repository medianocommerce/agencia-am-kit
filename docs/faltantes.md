# Lo que falta: skills, agentes y herramientas

21 dic 2026. Ordenado por lo que más cambia el resultado. Los precios son aproximados y hay que confirmarlos al contratar.

## 1. Herramientas y cuentas (las tiene que abrir Manu)

| # | Qué | Para qué | Por qué hace falta | Coste aproximado |
| --- | --- | --- | --- | --- |
| 1 | **Clave de Google Places API** (proyecto de Google Cloud) | Prospección semanal y datos de la ficha de Google de cada cliente | La API oficial solo devuelve hasta 5 reseñas por negocio, pero es la vía permitida. Sin ella, el agente `prospector` no funciona | Tiene cuota gratuita mensual; por encima, pago por uso |
| 2 | **Acceso de gestor a la ficha de Google Business de cada cliente** | Todas sus reseñas, publicaciones y respuestas | Es la única forma limpia de tener el histórico completo de reseñas | Gratis |
| 3 | **Apify** (o Outscraper) | Reseñas completas de Google y datos públicos de Instagram, Facebook y TikTok de un negocio | Para investigar antes de tener acceso del cliente. Revisar sus condiciones y usarlo solo con datos públicos del negocio | Pago por uso, unos 30 a 50 $/mes |
| 4 | **DataForSEO** (o Semrush) | Volumen de búsqueda en España por palabra y zona, posiciones, competidores | Hoy el SEO se decide sin datos de demanda | DataForSEO pago por uso (decenas de €/mes); Semrush unos 140 $/mes |
| 5 | **Clave de ElevenLabs** | Voz del vídeo de 90 s que acompaña cada mockup, y voz del asistente si un cliente la quiere | Ya está la skill `elevenlabs-tts`; falta la cuenta | Desde unos 5 a 22 $/mes |
| 6 | **Clave de la API de Claude para los asistentes de las webs** (separada de vuestro plan) | El asistente de IA de cada web y el presupuestador conversacional | Cada cliente consume; hay que poner tope de gasto por clave | Por uso; un asistente de pyme suele ser pocos euros al mes |
| 7 | **Conector de Notion** | Leer los resúmenes de las llamadas de Adrián sin copiarlos a mano | Hoy los resúmenes están en Notion y Claude no los ve | Gratis |
| 8 | **Conector de Cloudflare nuevo** (`mcp.cloudflare.com`) | DNS, Workers, Access, WAF y analítica desde Claude | El conector actual de Workers está marcado como obsoleto y no toca DNS | Gratis |
| 9 | **Resend (cuenta de la agencia, plan Pro)** y **Brevo** | Correo automático (`mail.`) y newsletters (`news.`) de los clientes | Necesarias para la infraestructura estándar | Resend 20 $/mes; Brevo desde gratis |
| 10 | **Stripe, firma en línea (Docuseal) y programa de facturación** | Cobrar, firmar contratos y facturar desde la propuesta | Sin ellas, el cierre depende de Adrián a mano | Stripe por transacción; Docuseal tiene versión gratuita |
| 11 | **Número 400** | Llamadas comerciales legales desde octubre de 2026 | Obligatorio para llamadas comerciales | Según operador |
| 12 | **Organización de GitHub de la agencia** | Un repositorio por cliente y el kit como plantilla | Separar Palanca de la agencia | Gratis |

## 2. Skills que faltan

Hecho el 21 dic: 103 skills externas (SEO, GEO, blog, Three.js, Cloudflare, ElevenLabs, superpowers, Anthropic) y tres propias nuevas: `crm-agencia` (con `herramientas/crm-esquema.sql`), `informe-mensual-cliente` y `fotografia-cliente`. Quedan:

| # | Skill | Qué haría | Estado |
| --- | --- | --- | --- |
| 1 | **plantilla-web-agencia** (repositorio base en Astro con escena 3D) | Web vacía con todo montado: rutas, escena 3D ligera con imagen de respaldo, presupuestador, asistente, formularios, `_headers`, `wrangler.jsonc`, datos estructurados, páginas legales con `PENDIENTE DEL CLIENTE` | **La más importante.** En parte: InSol está aprobada y ya salió de ella el motor de la portada (`plantillas/historia-con-scroll/`). Falta sacar el resto: presupuestador, asistente, barra del móvil, formularios y páginas legales |
| 2 | **referencias-negocio-local** | Biblioteca de webs 3D excelentes de negocios locales (energía, clínicas, reformas, restaurantes) | Se empieza con los vídeos de referencia de Manu del hilo de InSol. 21st Sites casi solo tiene empresas de software |
| 3 | **Remotion** (vídeo con código) | Vídeos de demo y piezas de redes renderizadas | Sin licencia en su repositorio: se instala en el ordenador con `npx skills add remotion-dev/skills` |
| 4 | Plugins de Anthropic: `security-guidance`, `pr-review-toolkit`, `hookify`, `code-review` | Revisión de seguridad continua y hooks en lenguaje normal | En Claude Code: `/plugin install <nombre>@claude-plugins-official` |

## 3. Agentes

El kit trae 21. El 22 dic se añadieron `presencia-digital` (ficha de Google, Maps y respuestas de los asistentes de IA) y `revisor-movil`. Los cuatro añadidos el 21 dic: `experiencia-3d` (escenas Three.js con respaldo y rendimiento), `contenido` (artículos y redes del plan mensual), `video` (vídeo de 90 s de cada demo, con voz) y `administracion` (facturas, cobros, renovaciones y fin de permanencia). No se añaden colecciones de cientos de agentes: repiten lo que hay y llenan el contexto (lección de Palanca).

## 4. Lo que tenéis que hacer vosotros

- Manu: abrir las cuentas 1, 5, 6, 8, 9 y 12 y conectar Notion. Copiar el kit a una carpeta fuera de OneDrive y abrirla en Claude Code (ver `LEEME.md`).
- Adrián: pedir a cada cliente que acepte el acceso de gestor a su ficha de Google en cuanto firme.
- Los dos: contratar el número 400 y consultar al abogado antes de seguir con las llamadas.
