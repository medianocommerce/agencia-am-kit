# Kit de la Agencia A&M

Creado el 21 dic 2026 a partir de todo lo reutilizable de Palanca. Es una carpeta de proyecto de Claude Code: se abre y los agentes, las skills, los hooks y las reglas se cargan solos.

## Qué hay

| Carpeta o archivo | Qué es | Origen |
| --- | --- | --- |
| `CLAUDE.md` | Las 10 reglas de la agencia y cómo se trabaja un cliente | Nuevo, con las reglas de maquetación de Palanca |
| `.claude/agents/` | 21 agentes: prospector, investigacion, presencia-digital, estrategia, textos, direccion-de-arte, interfaz, experiencia-3d, marca-movimiento, desarrollo, seo-local, contenido, video, revisor-movil, revisor-frontera, revisor-seguridad, calidad, lanzamiento, ventas, mantenimiento, administracion | 8 adaptados de Palanca, 13 nuevos |
| `.claude/skills/` | 385 skills: las 261 de Palanca (diseño, movimiento, Emil Kowalski, Meng To, taste, impeccable, hallmark, unslop, marketing de coreyhaines31, calidad web de Addy Osmani, accesibilidad de AccessLint, ElevenLabs, Supabase, Playwright), 21 propias de la agencia y 103 externas de GitHub (SEO, GEO, blog, Three.js, Cloudflare, ElevenLabs, superpowers, Anthropic), con licencia en `_externas-21dic.md` | Palanca + nuevas + GitHub |
| `.claude/settings.json` | Qué skills se ven siempre (52, más las 7 del proceso) y los hooks | Nuevo |
| `.claude/hooks/` | `guarda-claves.py` (no se escriben claves) y `frontera-legal.py` (no se redactan textos legales ni se añaden promesas) | El primero de Palanca, el segundo nuevo |
| `herramientas/qa-maquetacion.py` | Comprobador de maquetación a 390 y 1280 px para cualquier web | Generalizado desde Palanca |
| `docs/proceso/` | El proceso de una web de principio a fin: `proceso.json` es el original; `PROCESO.md`, `criticas-de-manu.md` y `mapa.html` se generan con `python3 herramientas/proceso.py` | Aprendido en InSol |
| `herramientas/qa-criticas.py` | Busca en una web las críticas de Manu que se pueden medir, a 1280, 390 y 320 px | Nuevo |
| `herramientas/leer-grabacion.py`, `fotogramas.py`, `trazos.py`, `preparar-maqueta.py` | Grabación a pantallas, clips a portada con scroll, dibujos que se trazan y copia protegida para el cliente | Generalizado desde InSol |
| `plantillas/historia-con-scroll/` | Motor de la portada que avanza con el scroll, con un ejemplo | Extraído de InSol |
| `docs/liston-de-calidad.md` | Qué separa una web de 500 € de una de 20.000 € y las señales de página hecha por IA | Palanca |
| `docs/inspiracion/` | Repositorio de inspiración: fuentes, 41 referencias con técnica y 35 miniaturas | Palanca + 6 nuevas |
| `docs/marcos/` | Consejo de fundadores (Hormozi, Gadzhi, Graham, Altman, Musk), Sutherland y Starter Story, con fuentes | Palanca, íntegros |
| `docs/faltantes.md` | Skills, agentes y herramientas que faltan | Nuevo |
| `clientes/` | Una carpeta por cliente | Vacía |

## Skills propias de la agencia

`investigar-negocio`, `capturar-web-actual`, `mockup-cliente`, `presupuestador-instantaneo`, `asistente-ia-web`, `pendientes-del-cliente`, `seo-local-es`, `lanzamiento-web`, `consejo-de-fundadores`, `propuesta-y-onboarding`, `prospectar-negocios`.

## Instalación en el portátil de Manu

1. Descomprime `kit-agencia-am.zip` en `C:\Users\manum\Proyectos\agencia-am` (fuera de OneDrive: miles de archivos).
2. `git init` y súbelo a un repositorio privado de la organización de la agencia.
3. gstack se instala una vez por ordenador, como en Palanca: `instalar-skills-en-este-ordenador.bat` de la carpeta PALANCA, o descomprime `gstack.zip` en `C:\Users\manum\.claude\skills\gstack`.
4. Abre la carpeta en Claude Code y acepta el aviso de confianza.
5. Comprueba: `/agents` (21), `/skills` (385, 59 visibles), `/mcp` (Higgsfield, 21st, Supabase, Cloudflare, Gmail, Drive).
6. Requisitos: Node 22, Python 3.12 y `pip install playwright` + `python -m playwright install chromium`.

## Primer mensaje para un cliente nuevo

«Cliente nuevo: <nombre>, <web>. Crea `clientes/<nombre>/` y sigue el orden de CLAUDE.md, empezando por el agente investigacion. Para antes de diseñar y enséñame estrategia.md.»


## Lo que necesitan las herramientas

Python 3 con `playwright` y `pillow` (`pip install playwright pillow`), Chromium (si no está en `/opt/pw-browsers/chromium`, su ruta en la variable `CHROMIUM`), `ffmpeg` y Node con `npx` para compactar el código.
