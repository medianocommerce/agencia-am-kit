# Consejo de fundadores y equipo de agentes para Palanca (19 dic 2026)

Pedido de Manu (19 dic): buscar el mejor consejo de Hormozi, Gadzhi, Musk, Altman y Y Combinator, y con él diseñar el mejor equipo de agentes y skills para terminar Palanca y llegar a más de 100.000 usuarios de pago antes de 2028.

Reglas que este documento respeta: precios sin tocar (19,90 €, 49,90 €, empresas 199/599/699 € + IVA), frontera legal de `CLAUDE.md`, nada de cifras, ahorros ni testimonios inventados. La garantía de devolución sigue fuera hasta que la revise el abogado.

**Sobre las fuentes.** Paul Graham, YC, Altman, Musk (entrevista) y Anthropic se leyeron en la fuente original. Los libros de Hormozi no se pueden leer en línea: se usan su página oficial de cursos y resúmenes de terceros, marcados como tales. De Iman Gadzhi no encontré transcripciones fiables de sus vídeos; uso lo que se ve de su negocio (su app oficial) y lo digo. No hay citas literales de más de 15 palabras.

---

## Parte 1. Del consejo a decisiones para Palanca

### La cuenta que lo ordena todo

- 100.000 usuarios de pago en unas 52 semanas de 2027 piden crecer cada semana un 9,3 % si se empieza con 1.000 clientes, o un 14,2 % si se empieza con 100. Es aritmética: (100.000 / inicio)^(1/52) − 1.
- Paul Graham llama «buen» crecimiento a un 5-7 % semanal durante YC, y «excepcional» a un 10 % ([Startup = Growth, 2012](https://paulgraham.com/growth.html)).
- Conclusión: la meta pide un crecimiento excepcional sostenido. Todo lo que sigue sirve a una sola cifra semanal: **clientes de pago nuevos por semana**, medida cada lunes en el informe que ya existe.

### Los 16 principios

Formato: idea · fuente · decisión en Palanca · riesgo legal.

#### Hormozi

**1. Ecuación de valor.**
- Idea: el valor percibido sube con el resultado soñado y la probabilidad percibida de lograrlo, y baja con el tiempo de espera y el esfuerzo. Hormozi dice que bajar el denominador (tiempo y esfuerzo) es la ventaja más fuerte. Fuente: módulo oficial «The Value Equation» ([acquisition.com](https://www.acquisition.com/offers-oo)); detalle en resúmenes ([Margin Notes](https://margin-notes-site.pages.dev/p/book/100m-offers.html), [Entrepreneur, 2023](https://entrepreneur.com/growing-a-business/5-steps-to-build-your-irresistible-offer-and-attract/444524)).
- Decisión:
  - Resultado soñado, sin prometer ahorro: «llegar a la renovación sabiendo qué pedir y antes de tu día límite».
  - Probabilidad percibida: enseñar el informe de ejemplo real (`app.html?demo=informe`) y la cita de la ley (art. 22 LCS) justo al lado del precio.
  - Tiempo: decir cuánto tarda la lectura, solo si se mide en `supabase` (cifra real, no estimada).
  - Esfuerzo: cada pieza de la versión completa se presenta como «lo que ya no tienes que hacer tú»: la carta escrita, el guion de la llamada, el plazo calculado.
- Riesgo legal: «resultado» nunca es ahorro ni cambio de aseguradora.

**2. Oferta «Grand Slam»: lista de problemas → solución → recortar y apilar.**
- Idea: se listan todos los problemas del cliente antes, durante y después de comprar; cada uno tiene su solución; se quita lo caro y poco valioso y se apila el resto con nombre propio. Fuente: [Margin Notes](https://margin-notes-site.pages.dev/p/book/100m-offers.html); módulo oficial «Grand Slam Offer Framework» ([acquisition.com](https://www.acquisition.com/offers-oo)).
- Decisión: la sección de precios no enseña una lista de funciones. Enseña seis problemas con su pieza (oferta propuesta, más abajo). La tabla de dudas de `marketing` ya tiene los problemas en palabras de conductores (Rankia, BMW FAQ): se usan esos.
- Riesgo legal: ninguna pieza puede ser «elegimos la mejor oferta».

**3. Bonos que contestan una objeción cada uno.**
- Idea: cada bono contesta una objeción concreta y se presenta por separado. Fuente: resumen de [Mika Langmann](https://mikalangmann.beehiiv.com/p/alex-hormozi-creates-irresistible-offers-c28b).
- Decisión: los bonos son piezas que ya incluye la versión completa (llamada, correos, ofertas, gestiones, papeles; decisión de Manu del 16 dic). Se nombran, y cada uno lleva debajo la objeción que contesta.
- Riesgo legal: Hormozi pone un precio a cada bono. **Palanca no**: sería una cifra inventada. Se cambia el euro por el trabajo ahorrado, descrito con hechos («la carta, escrita; tú la firmas»).

**4. Garantías.**
- Idea: hay cuatro tipos: incondicional, condicional, sin garantía («venta final») y de servicio (seguir dando el servicio hasta el resultado). Fuente: [Margin Notes](https://margin-notes-600.pages.dev/frameworks/four-guarantee-types).
- Decisión: la de devolución sigue fuera (lo pidió el abogado). Propongo al despacho una **garantía de servicio**, que no devuelve dinero: «Si esta renovación no llegas a usar la llamada o la carta, siguen en tu cuenta para la siguiente». Mientras no conteste, se usan solo las tres frases que ya están en los textos legales: pago único de 12 meses, «no se renueva solo» y «lo que hayas abierto gratis se queda» (`marca/legal.py`, líneas 119-122, según `docs/proyecto/critica-marketing-portada-2026-12-16.md`).
- Riesgo legal: **alto**. Cualquier garantía nueva va a `docs/proyecto/preguntas-abiertas.md` y espera el sí del despacho y de Manu.

**5. Escasez y urgencia, solo si son verdad.**
- Idea: la urgencia limita *cuándo* se compra; la escasez, *cuántos*. La forma más ética es decir con honradez cuánto queda. Fuente: [Mika Langmann](https://mikalangmann.beehiiv.com/p/alex-hormozi-creates-irresistible-offers-c28b).
- Decisión: Palanca tiene una urgencia real que nadie se inventa: **el día límite de cada conductor**. Por ley, el tomador avisa por escrito con al menos un mes (Ley 50/1980, art. 22.2, verificado en fuente oficial por `seguros` el 16 dic: `docs/proyecto/investigacion-seguros-dudas-portada-2026-12-16.md`). El botón de compra dice «Prepárala antes del 14 de febrero» con la fecha calculada de su póliza. No hay cuentas atrás genéricas ni «quedan 3 plazas».
- Riesgo legal: no prometer que «aún puedes irte» si el plazo pasó (zona gris anotada por `seguros`).

**6. El nombre de la oferta (fórmula MAGIC).**
- Idea: el nombre combina 3 a 5 piezas: motivo, destinatario, objetivo, plazo y una palabra de «contenedor» que la distingue de un producto genérico. Fuente: [Shortform](https://www.shortform.com/blog/alex-hormozi-magic-formula/).
- Decisión: dejar de vender «versión completa» y vender un objeto con nombre. Propuesta: **«Kit de renovación 2027»** (contenedor, plazo). Subtítulo con el destinatario y el objetivo: «para quien tiene la carta de renovación en la mano y quiere llegar a su día límite sabiendo qué pedir». Lo decide `textos` con `/marketing-council`.
- Riesgo legal: bajo. El nombre no debe sonar a seguro ni a mediación.

**7. El imán de clientes ya existe: es la apertura gratuita.**
- Idea: el mejor imán resuelve gratis y entero un problema pequeño que destapa uno mayor. Hay tres tipos: el que destapa un problema, la muestra y el primer paso de un proceso de varios. Hormozi lo resume en regalar los secretos y vender la puesta en práctica. Fuente: [Margin Notes, $100M Leads](https://margin-notes-site.pages.dev/p/book/100m-leads.html).
- Decisión: la lectura gratuita es un imán de dos tipos a la vez: destapa problemas (franquicia, plazo, precio frente a la media) y es el primer paso. **No se recorta la apertura.** El informe gratis termina en el siguiente paso: «tu día límite es X; el kit te prepara la llamada y la carta».
- Riesgo legal: el informe no puede decir «deberías cambiar».

**8. Las cuatro vías y la regla de 100.**
- Idea: hay cuatro vías para conseguir clientes: contacto con conocidos, contenido, contacto en frío y anuncios. Primero se aumenta el volumen (100 acciones al día durante 100 días), luego se arregla el punto donde más gente se cae, y después se abren vías nuevas. Fuente: [Margin Notes, $100M Leads](https://margin-notes-site.pages.dev/p/book/100m-leads.html).
- Decisión:
  - Contenido: la vía principal para el particular. Cada cláusula que lee Palanca da un vídeo corto («qué significa "valor venal"»). Ya hay guiones en `marca/CALENDARIO-Y-GUIONES.md`.
  - Contacto en frío: solo para empresas (flotas), con los planes de 199/599/699 €.
  - Anuncios: más tarde, cuando se conozca el coste por cliente (principio 9).
  - La meta semanal de `marketing` es un número de piezas publicadas, no de ideas.
- Riesgo legal: no nombrar aseguradoras en publicidad (regla 3 de `CLAUDE.md`).

**9. Modelo de cobro: atraer, subir, retener; y la regla de los 30 días.**
- Idea: el modelo tiene cuatro partes: oferta de atracción, subida, bajada y continuidad. El beneficio de los primeros 30 días debe superar el doble de lo que cuesta conseguir y servir al cliente. Fuente: resumen de *$100M Money Models* ([jxnl.co, 2025](https://jxnl.co/writing/2025/08/20/the-100m-money-models-the-complete-report)).
- Decisión:
  - Atracción: la lectura gratis.
  - Subida: de un vehículo a familiar. Se propone que quien ya pagó 19,90 € pague solo la diferencia para pasar a 49,90 €. **Decide Manu**: no cambia precios, pero es una regla de cobro nueva.
  - Bajada: ninguna. No hay descuentos con precios fijados.
  - Continuidad: «no se renueva solo». Por eso hace falta un aviso con permiso: «te escribimos dos meses antes de tu próxima renovación», el mismo plazo que la ley da a la aseguradora (art. 22.3).
  - Techo de coste por cliente. Supuestos: precio sin IVA 16,45 €; comisión de pago aproximada de 1,5 % + 0,25 € = 0,55 € (`docs/proyecto/estrategia-de-precios-y-presupuesto.md`); unos 0,46 € de IA por lectura (mismo documento). Con esos datos sale un máximo de unos **6,7 € por cliente de un vehículo** y unos **15,7 € por cliente familiar**. Hay que rehacerlo con el coste real de la versión completa, que gasta más IA que una lectura.
- Riesgo legal: el aviso de renovación necesita consentimiento expreso (RGPD y LSSI). Lo confirma el despacho.

**10. Los clientes que traen clientes.**
- Idea: el crecimiento deja de ser lineal cuando otros traen clientes: clientes que recomiendan, afiliados, agencias. Fuente: [Margin Notes, $100M Leads](https://margin-notes-site.pages.dev/p/book/100m-leads.html).
- Decisión: el paquete familiar *es* el programa de recomendación. Quien lo compra invita a sus 4 vehículos restantes (padres, pareja, hijo con coche nuevo). La pantalla de después de pagar dice «Añade los coches de tu familia». Afiliados: los creadores de `palanca-recopilacion-03-creadores.md`, con un código. La comisión de afiliado la **decide Manu**.
- Riesgo legal: un afiliado que habla de seguros puede parecer distribución. Pregunta para el abogado: ¿puede un creador cobrar por traer clientes a un software de información?

#### Iman Gadzhi (desde lo que se ve de su negocio)

**11. Contenido gratis arriba, un producto barato y claro abajo, con un año más barato que doce meses.**
- Idea: su app oficial (Educate IO) vende formación con comunidad y llamadas semanales por suscripción. Doce meses cuestan bastante menos que doce mensualidades, y hay una garantía de 72 horas. Fuente: [App Store, Digital Launchpad](https://apps.apple.com/app/digital-launchpad/id6451042609). La entrada es su contenido gratis en YouTube. No he podido verificar frases suyas: es una lectura de su modelo, no una cita.
- Decisión: Palanca ya cobra por año, y eso encaja. Lo que se copia es la claridad: **un producto principal por perfil**. Particular: kit de un vehículo o familiar. Empresas: sus tres planes. Nada de extras sueltos. Su lección de contenido refuerza el principio 8.
- Riesgo legal: ninguno nuevo.

#### Y Combinator y Paul Graham

**12. Hacer cosas que no escalan.**
- Idea: los usuarios no llegan solos; hay que ir a buscarlos uno a uno, y tratar a los primeros casi como un consultor para darles una experiencia excelente. Graham escribe: «You can't wait for users to come to you». Fuente: [Do Things That Don't Scale, 2013](https://paulgraham.com/ds.html); lista de YC ([Ralston, 2017](https://www.ycombinator.com/blog/ycs-essential-startup-advice/)).
- Decisión: Manu escribe en persona a los primeros 100 que suben una póliza («soy Manu; ¿qué te ha faltado?»). Los 20 primeros compradores reciben una llamada suya de 10 minutos, con permiso, el día que preparan su renovación.
- Riesgo legal: escribir a usuarios necesita base legal. Los datos de la póliza no se usan fuera de la app y nunca se copian a otro sitio.

**13. Hablar con usuarios y escribir código; nada más.**
- Idea: la lista de YC resume el trabajo en lanzar ya, construir algo que la gente quiera, escribir código y hablar con usuarios, y encontrar entre 10 y 100 clientes que adoren el producto. Fuente: [YC's Essential Startup Advice](https://www.ycombinator.com/blog/ycs-essential-startup-advice/).
- Decisión: cada comentario de usuario se convierte en una tarea con la etiqueta `comentario de usuario` en el tablero. El informe de los lunes cuenta cuántas se cerraron. Meta del primer mes: 10 compradores que dirían que lo recomiendan, preguntado a mano.
- Riesgo legal: los comentarios no se publican como testimonios sin permiso escrito.

**14. Vivo por defecto.**
- Idea: una empresa está «viva por defecto» si, con los gastos que tiene y los ingresos creciendo como hasta ahora, llega a ser rentable con el dinero que le queda. Contratar demasiado rápido es lo que más mata. Fuente: [Default Alive or Default Dead?, 2015](https://paulgraham.com/aord.html).
- Decisión: el informe de los lunes añade una línea: gasto fijo mensual (Supabase, Cloudflare, IA, Higgsfield) frente a ingresos. Antes de pagar suscripciones nuevas, se pregunta si mantienen a Palanca viva por defecto.
- Riesgo legal: ninguno.

#### Sam Altman

**15. Enfoque y un producto que se recomiende solo.**
- Idea: Altman escribe que el enfoque multiplica el trabajo («Focus is a force multiplier on work») y que el interés compuesto lo es todo ([How To Be Successful](https://blog.samaltman.com/how-to-be-successful)). En su Startup Playbook dice que el crecimiento sale de un gran producto y no de trucos, que es mejor algo que pocos adoran que algo que muchos aceptan, y que hay que hacer pocas cosas, rápido, y terminarlas ([playbook.samaltman.com](https://playbook.samaltman.com/)).
- Decisión: un solo perfil en la portada este trimestre, la persona con la carta de renovación en la mano. Empresas va en su página. Conductor novel y primera compra van después (orden de áreas del 16 dic). El producto se mide por recomendación: una pregunta al terminar el kit («¿se lo dirías a alguien?»).
- Riesgo legal: ninguno.

#### Elon Musk

**16. Primeros principios y el algoritmo de cinco pasos.**
- Idea: razonar desde los primeros principios y no por analogía ([entrevista APS, 2013](https://www.aps.org/apsnews/2013/10/profiles-in-versatility)). Su «algoritmo», según la biografía de Isaacson ([Farnam Street](https://fs.blog/elon-musk-the-algorithm/)): (1) cuestionar cada requisito y saber quién lo pidió; (2) borrar partes y procesos (si no tienes que reponer un 10 %, borraste poco); (3) simplificar; (4) acelerar; (5) automatizar, por ese orden.
- Decisión:
  - Primeros principios: lo que el conductor necesita de verdad son tres datos (precio, fecha límite, qué pedir) y una acción (la llamada o la carta). Todo lo que no lleva a eso sale de la portada.
  - Borrar antes de automatizar: antes de añadir agentes o skills, se quita lo que no se usa (punto 2 de la Parte 2). En el embudo, cada campo y cada paso antes de ver el informe tiene que justificarse.
  - Acelerar: ya se publica en 2 a 4 minutos desde `main`. El ciclo lento es el lector: se acelera con pruebas automáticas (agente `evaluador-lector`, Parte 2).
- Riesgo legal: borrar textos nunca puede quitar avisos legales obligatorios.

### Los 5 principios que más cambian Palanca

1. **Urgencia verdadera: el día límite de cada póliza como botón de compra** (principio 5). Ningún competidor puede copiarla sin leer la póliza.
2. **Oferta con nombre y piezas: «Kit de renovación 2027»** en lugar de «versión completa» (principios 2, 3 y 6).
3. **Probar el lector antes que nada** (16, con la probabilidad percibida del 1). Si los informes salen sin precio ni fecha, no hay oferta que valga.
4. **El familiar como motor de recomendación** y la subida pagando la diferencia (9 y 10).
5. **Una cifra semanal y cosas que no escalan**: Manu escribe a los primeros 100 (12 a 14).

### La oferta propuesta, estilo Hormozi y dentro de los límites

**Nombre:** Kit de renovación 2027.
**Para quién:** para quien tiene la carta de renovación en la mano.
**Promesa (sin ahorro):** llega a tu día límite sabiendo qué pedir, con la llamada y la carta preparadas.

| Problema del conductor (sus palabras, de la tabla de dudas) | Pieza del kit | Lo que ya no haces tú |
|---|---|---|
| «No entiendo lo que pone mi póliza» | Lectura en palabras sencillas (gratis en la apertura) | Leer 30 páginas de condiciones |
| «Ellos dicen que tengo que avisar con un mes» | Tu día límite calculado y aviso antes | Contar fechas |
| «Me toca estar llamando antes de cada renovación» | Guion de la llamada (modo llamada) | Pensar qué decir |
| «¿Y si quiero no renovar?» | Carta o correo redactado | Escribirla |
| «Me han dado otro presupuesto, ¿es igual?» | Comparación de cada presupuesto con tu lista (sin ordenar ni puntuar) | Mirar línea a línea |
| «¿Dónde guardé el papel?» | Tus papeles en la cuenta | Buscar en el correo |

**Precio:** 19,90 € al año por vehículo; 49,90 € el familiar, hasta 5 vehículos. Sin cambios.
**Lo que quita el miedo (ya está escrito en los textos legales):** pago único de 12 meses; no se renueva solo; lo que abriste gratis se queda.
**Garantía de servicio:** propuesta al despacho, no publicar hasta su sí.
**Urgencia:** la fecha límite de su propia póliza en el botón.

**Las tres opciones de la sección de precios** (lo que pidió la especialista de marketing):
1. Lectura gratis (la apertura).
2. **Kit, un vehículo, 19,90 €**: la opción destacada, porque casi todos los visitantes llegan con un solo coche o moto.
3. Kit familiar, 49,90 €: la opción que ancla el valor por vehículo.

La opción destacada se marca con diseño (columna más alta y botón principal), **no con «la más elegida»**. Esa etiqueta solo se pone cuando lo digan los datos de ventas.

---

## Parte 2. El mejor equipo de agentes y skills

### 2.1 Lo que dice Anthropic (lo que manda en el diseño)

- **Lo más simple que funcione.** Primero cadenas de pasos y rutas fijas; agentes autónomos solo si mejoran el resultado de forma medible ([Building effective agents, dic 2024](https://www.anthropic.com/engineering/building-effective-agents)).
- **Patrones útiles aquí:**
  - Orquestador con trabajadores.
  - Trabajos independientes en paralelo.
  - Uno genera y otro critica, en bucle ([misma fuente](https://www.anthropic.com/engineering/building-effective-agents)).
- **Delegar bien:** cada subagente recibe un objetivo, un formato de entrega, sus herramientas y sus límites. El trabajo se escribe en archivos y se pasa la ruta, para que no se pierda información de mano en mano ([Multi-agent research system, jun 2025](https://www.anthropic.com/engineering/multi-agent-research-system)).
- **Cuándo no conviene:** el multiagente gasta unas 15 veces más que un chat. Rinde poco cuando todos tocan el mismo contexto, como en la mayoría del código ([misma fuente](https://www.anthropic.com/engineering/multi-agent-research-system)).
- **Pruebas pequeñas y pronto:** unas 20 consultas reales bastan para empezar, con un juez que puntúa según una rúbrica ([misma fuente](https://www.anthropic.com/engineering/multi-agent-research-system)).
- **Trabajos largos** ([Effective harnesses, nov 2025](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)):
  - Una lista de funciones en JSON, todas en `passes: false`.
  - Un archivo de progreso.
  - Un commit por paso.
  - Una función cada vez.
  - Pruebas de punta a punta con navegador.
  - El fallo típico: dar el proyecto por terminado antes de tiempo.
- **Lo que no puede fallar va en un hook, no en `CLAUDE.md`:** el modelo puede saltarse una instrucción escrita; el arnés no puede saltarse un hook ni una regla de bloqueo. Un `Stop` hook que sale con código 2 devuelve a Claude al trabajo ([Best practices](https://code.claude.com/docs/en/best-practices); [Hooks](https://code.claude.com/docs/en/hooks-guide)).
- **Un revisor fresco sí mejora el resultado; delegar la misma tarea, no.** Al revisor se le pide que no comente estilo, porque si no, siempre encuentra algo ([Best practices](https://code.claude.com/docs/en/best-practices)).
- **Revisores de solo lectura** con `tools: Read, Grep, Glob`: el límite lo pone Claude Code, no la instrucción ([Best practices](https://code.claude.com/docs/en/best-practices); [Subagents](https://code.claude.com/docs/en/sub-agents)).
- **Agent teams** (experimental, `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`): conviene para investigar y revisar en paralelo, con 3 a 5 compañeros, cada uno dueño de sus archivos. No conviene para editar el mismo archivo. Los hooks `TaskCompleted` y `TeammateIdle` sirven de puertas de calidad ([Agent teams](https://code.claude.com/docs/en/agent-teams)).
- **Skills solo de fuentes de confianza**, auditando los archivos que traen ([Agent Skills, oct 2025](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)).

### 2.2 Lo que ya tiene el repositorio y lo que falta

Ya tiene:
- 9 fichas de agente (`.claude/agents/`).
- 234 skills, sobre todo de diseño y movimiento.
- 8 skills de marketing de coreyhaines31: `product-marketing`, `customer-research`, `site-architecture`, `copywriting`, `copy-editing`, `cro`, `marketing-council` y `marketing-psychology`.
- gstack en el portátil (`/office-hours`, `/autoplan`, `/review`, `/qa`, `/health`).
- `playwright-cli`, `supabase` y `qa.py`.

Faltan cinco cosas:
1. **Ningún hook.** `.claude/settings.json` solo tiene `skillOverrides`. La frontera legal y `qa.py` dependen de que el modelo se acuerde.
2. **Ninguna prueba automática del lector.** Los 11 informes reales salieron sin precio ni fecha (`docs/proyecto/estado-desarrollo-2026-12-16.md`).
3. **Ninguna revisión de seguridad** de la función de Supabase dentro de la sesión.
4. **Accesibilidad sin motor.** `calidad` la revisa a ojo.
5. **Marketing sin las skills de oferta, precio, recomendación, analítica ni SEO.** Son justo las de la Parte 1.

**Borrar antes de añadir** (principio 16): no se añaden colecciones de cientos de agentes, como wshobson/agents (202 agentes, [GitHub](https://github.com/wshobson/agents)). Repiten lo que hay, llenan la lista de descripciones (Claude Code avisa por encima de 15.000 tokens, [Subagents](https://code.claude.com/docs/en/sub-agents)) y confunden la elección de agente.

### 2.3 (a) El equipo para el fin de semana

**Estructura:** un orquestador y los 9 agentes que ya existen, sin agentes nuevos de producción. Se añaden **dos revisores de solo lectura y un evaluador**. Las fichas se escriben el sábado (tarea 0).

| Agente | Nuevo | Responsabilidad | Herramientas | Lo revisa |
|---|---|---|---|---|
| Orquestador (sesión principal, Fable 5.2) | — | Plan, lista de funciones en JSON, reparto, síntesis. No escribe pantallas | Todas | Manu |
| `marketing` | no | Oferta, nombre del kit, estructura de precios. Suma las skills `offers`, `pricing` y `referrals` | Lectura y escritura en `docs/` y `.agents/` | `direccion-de-arte` (gusto), `revisor-frontera` (legal) |
| `textos` | no | Texto completo de precios y carrusel | Ídem | `marketing`, `revisor-frontera` |
| `seguros` | no | La fuente de cada frase de ley (art. 22) | Web | `calidad` |
| `interfaz` | no | Sección de precios y carrusel en `docs/designs/maquetas/`, después en `site/` | Edición, en su worktree | `direccion-de-arte`, `calidad` |
| `marca-movimiento` | no | Movimiento del carrusel (desplazamiento lateral nativo, «reducir movimiento») | Edición, en su worktree | `calidad` |
| `servidor` | no | Arreglo del lector y de la función | Edición, `deno check` | `revisor-seguridad`, `evaluador-lector` |
| `evaluador-lector` | **sí** | 20 pólizas **sintéticas** con precio y fecha conocidos; mide si cada versión del lector los saca; informe aprobado o suspenso | Read, Bash (solo el script de pruebas) | Nadie lo supera: su resultado es la puerta del lector |
| `revisor-frontera` | **sí** | Palabras prohibidas, cifras sin fuente, ordenar o puntuar ofertas, garantías no aprobadas | Read, Grep, Glob | `calidad` |
| `revisor-seguridad` | **sí** | `/security-review` sobre la rama y lectura de RLS y claves en `supabase/` | Read, Grep, Glob, Bash de solo lectura | `calidad` |
| `direccion-de-arte` | no | Listón visual frente a las portadas del 13 y 14 dic | Lectura y capturas | — |
| `calidad` | no | Cierre. Junta los informes de los tres revisores y da «cerrada» o «devuelta» | Lectura, Playwright | Nunca su propio trabajo |

Modelos: el orquestador y los que crean, en el modelo principal. `revisor-frontera` en `haiku`: es buscar y comparar. Así lo aconseja la guía de [subagentes](https://code.claude.com/docs/en/sub-agents).

**Orden y paralelo** (sábado tarde a lunes por la mañana):

| Fase | En paralelo | Entrega en archivo | Puerta |
|---|---|---|---|
| 0. Montaje (1 h) | Orquestador solo | `docs/plan-lunes/funciones.json` (`passes: false`), `docs/plan-lunes/progreso.md`, hooks en una rama `app/hooks`, fichas de los 3 nuevos | Manu ejecuta los comandos de instalación (2.4) |
| 1. Tres pistas independientes | A) `marketing` + `textos` + `seguros`: mensaje de precios y carrusel. B) `servidor` + `evaluador-lector`: lector. C) `revisor-seguridad`: función actual | A: `.agents/product-marketing.md` y `docs/plan-lunes/mensaje-precios.md`. B: `docs/plan-lunes/evals-lector.md` con antes y después. C: `docs/plan-lunes/seguridad.md` | **Para y pregunta a Manu: aprobar el mensaje** (regla 1 de calidad) |
| 2. Diseño | `interfaz` y `marca-movimiento`, cada uno en su worktree (`claude -w`), en archivos distintos | Maqueta en `docs/designs/maquetas/` | — |
| 3. Crítica | `direccion-de-arte`, `marketing`, `calidad`, `revisor-frontera` (agent team de 4, solo lectura) | Un informe escrito cada uno | — |
| 4. Correcciones | Autores; máximo 2 rondas | Commits pequeños con `#tarea` | `calidad` da «cerrada» |
| 5. Publicar | Orquestador | PR, `/review`, publicación y `/qa` en vivo | **Para y pregunta a Manu: ver la única propuesta** |

**Cómo se pasan el trabajo:**
1. Cada entrega es un archivo del repositorio más un comentario en la tarea de GitHub con la ruta y el parte de cierre. Nada se pasa solo por chat (Anthropic: [multi-agent](https://www.anthropic.com/engineering/multi-agent-research-system)).
2. El orquestador solo marca `passes: true` en `funciones.json` con la prueba enlazada: salida de `qa.py`, informe del evaluador o captura.
3. `progreso.md` dice al final de cada sesión qué se hizo y qué sigue, para que la siguiente sesión arranque sin preguntar ([harnesses](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)).

**Hooks propuestos** (rama `app/hooks`, ninguno instalado todavía):

| Hook | Qué hace | Tipo |
|---|---|---|
| `PreToolUse` en `Edit\|Write` | Bloquea (código 2) la escritura en `.env*` y en archivos de claves | Comando |
| `PostToolUse` en `Edit\|Write` sobre `site/**` (sin `site/legal/`) | Busca «contratar», «te recomendamos», «asesor», «experto» y «comparador» y devuelve el aviso a Claude | Comando (`grep`) |
| `PreToolUse` en `Bash(git commit *)` | Si hay cambios de `site/` preparados, ejecuta `python3 marca/qa.py` y bloquea si no da `FALLOS: 0` | Comando |
| `TaskCompleted` | No deja cerrar una tarea sin `parte de cierre` en su entrega | Comando |
| `Stop` | Si se tocó `supabase/functions/`, ejecuta `deno check` | Comando |

Se usan hooks de comando, no de tipo `agent` (experimentales según la [guía de hooks](https://code.claude.com/docs/en/hooks-guide)).

**Cuándo se para y se pregunta a Manu** (además de lo que ya dice `CLAUDE.md`):
- Aprobar el mensaje de precios y el nombre del kit.
- Cualquier garantía, la regla de «pagar la diferencia», la comisión de afiliados o el aviso de renovación con consentimiento.
- Instalar plugins o skills (lo hace él, con los comandos de 2.4) y crear la clave de API para la Action de seguridad, que cuesta dinero.
- Añadir analítica o cualquier script de terceros (cookies). Se propone contar desde Supabase, sin terceros.
- Enviar algo al abogado o publicar el flujo de primera compra.
- Si `evaluador-lector` sigue en suspenso tras dos arreglos: no se abre el pago.

### 2.4 (b) Skills y plugins externos que sí aportan algo (9)

Nada instalado. Licencias leídas en la página de cada repositorio. Antes de instalar, se leen los archivos que traen, como pide Anthropic.

| # | Qué | Repo y licencia | Qué hace | Equipo | Comando |
|---|---|---|---|---|---|
| 1 | Skills de marketing que faltan | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), MIT | `offers`, `pricing`, `referrals`, `lead-magnets`, `free-tools`, `analytics`, `ab-testing`, `seo-audit`, `ai-seo`, `onboarding`, `emails`, `churn-prevention`. Ya tenemos 8 de sus 53 | marketing, textos, web | `npx skills add coreyhaines31/marketingskills --skill offers pricing referrals lead-magnets free-tools analytics ab-testing seo-audit ai-seo onboarding emails churn-prevention -a claude-code` |
| 2 | security-guidance (Anthropic) | [claude-plugins-official](https://github.com/anthropics/claude-plugins-official), Apache-2.0 | Revisa la seguridad de cada edición, de cada turno y de cada commit, con un revisor fresco. Acepta reglas propias en `.claude/claude-security-guidance.md` (claves, RLS, datos de pólizas) ([docs](https://code.claude.com/docs/en/security-guidance)) | servidor | `/plugin install security-guidance@claude-plugins-official` |
| 3 | Revisión de seguridad en cada PR | [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review), MIT | Action de GitHub que comenta vulnerabilidades en la línea exacta. En sesión se usa `/security-review`, que ya viene con Claude Code | servidor, calidad | `.github/workflows/security.yml` del README; necesita el secreto `CLAUDE_API_KEY` (**coste, pregunta a Manu**) |
| 4 | Accesibilidad con motor | [AccessLint/skills](https://github.com/AccessLint/skills), MIT | `scan`, `diff` (solo lo que introduce un cambio), `audit` WCAG y `fix` | calidad, interfaz | `claude plugin marketplace add accesslint/skills` y después `claude plugin install accesslint@accesslint` |
| 5 | Calidad web | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills), MIT | Core Web Vitals (LCP, INP, CLS), SEO y datos estructurados, buenas prácticas | web, calidad | `npx skills add addyosmani/web-quality-skills` |
| 6 | pr-review-toolkit (Anthropic) | [claude-plugins-official](https://github.com/anthropics/claude-plugins-official), Apache-2.0 | Seis revisores en paralelo sobre un PR: pruebas, fallos silenciosos, simplificación… ([resumen, dev.to](https://dev.to/wonderlab/one-open-source-project-a-day-no-70-claude-plugins-official-a-complete-tour-of-anthropics-4lgo)) | calidad | `/plugin install pr-review-toolkit@claude-plugins-official` |
| 7 | hookify (Anthropic) | [claude-plugins-official](https://github.com/anthropics/claude-plugins-official), Apache-2.0 | Crea hooks a partir de reglas en lenguaje normal. Sirve para convertir la frontera legal en hooks sin escribir JSON | orquestador | `/plugin install hookify@claude-plugins-official` |
| 8 | Superpowers, solo dos skills | [obra/superpowers](https://github.com/obra/superpowers), MIT | `systematic-debugging` (para el fallo del lector) y `verification-before-completion` (pruebas antes de decir «listo»). El paquete entero se dispara solo y choca con gstack: no se instala entero | servidor, todos | Probar primero en una rama: `npx skills add obra/superpowers --skill systematic-debugging verification-before-completion -a claude-code` (comando sin comprobar en este repositorio) |
| 9 | Trail of Bits, tres skills | [trailofbits/skills](https://github.com/trailofbits/skills), **CC-BY-SA-4.0** (si se modifican y se reparten, se comparten igual) | `insecure-defaults`, `supply-chain-risk-auditor` (dependencias npm) y `differential-review` | servidor | `/plugin marketplace add trailofbits/skills` y elegir esas tres en `/plugin menu` |

**Las tres que más aportan:** (1) las skills de oferta, precio y recomendación, porque son justo la Parte 1; (2) security-guidance más `/security-review`, porque la función guarda pólizas; (4) AccessLint, porque convierte la accesibilidad a ojo en una lista que se comprueba.

**Descartadas:** wshobson/agents y las listas de cientos de subagentes, porque repiten lo que hay y llenan el contexto.

---

## Lo que no se pudo comprobar

- El texto literal de los libros de Hormozi. Se usaron su página oficial y resúmenes de terceros.
- Frases de Iman Gadzhi. Solo se usó su app oficial.
- La lista oficial completa de plugins de claude-plugins-official. GitHub no dejó leer la carpeta; `pr-review-toolkit` y `hookify` salen de un resumen de terceros, y `security-guidance`, de la documentación oficial.
- Si `npx skills add` acepta `--skill` con obra/superpowers.
- El coste real de IA de la versión completa, necesario para el techo de coste por cliente.
