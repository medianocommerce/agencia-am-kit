<!-- Generado por herramientas/proceso.py desde proceso.json. No editar a mano. -->

# Proceso de una web, de principio a fin

Pasos por persona: Claude 31, Adrián 8, Cliente 6, Manu 9.

## Encontrar clientes

Cada semana, una lista corta de negocios a los que sí les compensa.

### Buscar negocios candidatos (Claude)

Saca negocios de un sector y una zona, mira su web y los ordena por lo que pueden ganar con una nueva.

- Entrega: Lista de la semana con el motivo de cada uno
- Agentes: `prospector`
- Skills: `/prospectar-negocios`, `/capturar-web-actual`
- Herramientas: Google Places (falta la clave)
- Todavía falta: La clave de Google Places. Hasta entonces la lista se hace a mano, con búsquedas.

- [ ] Sociedad o autónomo, anotado
- [ ] Un fallo medido de su web por negocio
- [ ] Ningún dato que no sea público

### Elegir a quién llamar (Adrián)

Tacha los que no encajan y ordena el resto. Nadie recibe nada sin pasar por aquí.

- Entrega: Lista final de llamadas

### Llamar y preguntar (Adrián)

Qué vende más, qué le falla de su web, qué le gustaría que hiciera y por dónde prefiere que le escribas. Ofrece enseñarle cómo quedaría.

- Entrega: Resumen de la llamada en el chat del proyecto

- [ ] Qué pidió, con sus palabras
- [ ] Canal que prefiere: correo o WhatsApp
- [ ] Quién decide
- [ ] Fecha para volver a hablar
- [ ] Antes de llamar: número 400 y reglas del plan de negocio

### Dice que quiere verla (Cliente)

La web de muestra completa solo se hace si el cliente ha dicho que quiere verla. A los demás se les deja apuntados.

- Entrega: Un sí a ver la muestra

- [ ] Acepta recibirla y dice por qué canal

## Arrancar el proyecto

Lo único que Claude no puede hacer bien solo: ver la web actual entera y saber qué te gusta.

### Grabar su web en vídeo (Manu)

Graba la pantalla recorriendo la web actual del cliente entera y súbela al chat. Es la única forma de no dejarnos nada: menús, páginas interiores y lo que se mueve.

- Entrega: Vídeo en el chat del proyecto
- Críticas que previene: 23 (web actual a medias)

- [ ] Portada de arriba abajo, despacio
- [ ] Cada opción del menú y cada servicio
- [ ] Formularios y calculadoras, abiertos y sin enviar
- [ ] Galerías, ventanas y desplegables, abiertos
- [ ] La portada y el menú también desde el móvil

### Mandar referencias (Manu)

Dos o tres webs o vídeos que te gusten para este negocio, y lo que no quieres ver. Si no mandas nada, Claude las busca y te las enseña en la primera validación.

- Entrega: Enlaces o capturas en el chat
- Críticas que previene: 1 (una web normal con un vídeo arriba)

### Abrir la ficha del cliente (Claude)

Crea la carpeta, el registro de avance y la lista de lo que tendrá que aportar el cliente. Avisa a los dos de que ha empezado.

- Entrega: clientes/<cliente>/ con progreso.md y pendientes.md
- Skills: `/proceso-web`, `/pendientes-del-cliente`
- Críticas que previene: 25 (tener que preguntar cómo va)

## Investigar y decidir el mensaje

Nada se diseña hasta saber qué hace el negocio, qué dicen sus clientes y qué va a decir la web.

### Leer su web y su negocio (Claude)

Pasa tu vídeo a láminas, copia los textos y fotos de cada página, y reúne reseñas, redes, directorios y competidores. Todo con su fuente.

- Entrega: investigacion/: dossier, fuentes, inventario de páginas, reseñas
- Agentes: `investigacion`
- Skills: `/leer-grabacion-web`, `/investigar-negocio`, `/capturar-web-actual`, `/customer-research`, `/competitor-profiling`
- Herramientas: leer-grabacion.py
- Críticas que previene: 12 (mensajes genéricos), 23 (web actual a medias)

- [ ] Cada página del vídeo está en el inventario
- [ ] Las frases propias del negocio, copiadas tal cual
- [ ] Reseñas exactas, con autor y fecha
- [ ] Lo que falta, en pendientes.md

### Mirar Google, Maps y ChatGPT (Claude)

Comprueba si el negocio sale en Google, en Maps y en las respuestas de los asistentes de IA, y convierte cada hueco en un servicio que se le puede ofrecer.

- Entrega: investigacion/presencia.md, con los servicios extra y su prueba
- Agentes: `presencia-digital`
- Skills: `/auditar-presencia`, `/geo-audit`, `/seo-local`, `/seo-maps`, `/ai-seo`
- Críticas que previene: 24 (no proponer más servicios)

- [ ] Ficha de Google: existe, completa, reclamada
- [ ] Cinco búsquedas reales de su zona, con captura
- [ ] Cinco preguntas a asistentes de IA, con respuesta
- [ ] Tres a cinco servicios extra, ordenados por valor

### Decidir qué cuenta la web (Claude)

A quién le habla, sus diez dudas, qué promete sin exagerar, qué pruebas tiene, qué páginas lleva y qué se le pide al visitante.

- Entrega: estrategia.md
- Agentes: `estrategia`
- Skills: `/consejo-de-fundadores`, `/offers`, `/cro`, `/marketing-psychology`, `/site-architecture`
- Críticas que previene: 12 (mensajes genéricos)

- [ ] Una sola acción principal
- [ ] Las palabras del cliente, no las nuestras
- [ ] Cada página de la web actual tiene sitio en la nueva

## Elegir el estilo

El sitio barato para equivocarse. En InSol hicimos tres estilos enteros; aquí se decide con tres imágenes.

### Inventar el concepto (Claude)

Qué objeto del oficio protagoniza toda la web, en qué se va transformando, qué toca el visitante y con qué técnica se hace. Tres conceptos distintos, puntuados, y uno elegido.

- Entrega: direccion/concepto.md
- Agentes: `experiencia-3d`, `direccion-de-arte`
- Skills: `/idear-concepto`, `/blender-higgsfield`
- Herramientas: Sin créditos
- Críticas que previene: 1 (una web normal con un vídeo arriba), 27 (una demo correcta pero corriente)

- [ ] El protagonista llega hasta la última pantalla
- [ ] Sin textos se entiende a qué se dedica
- [ ] Hay algo que el cliente final quiere tocar
- [ ] Trece puntos o más de dieciséis
- [ ] No repite el concepto de otra web nuestra

### Hacer la prueba de estilo (Claude)

Una propuesta defendida, no tres para elegir: idea visual en una frase, cómo sube la marca del cliente, tipografía gratuita, colores con un solo acento y tres imágenes de muestra. Se ve ya en ordenador y en móvil.

- Entrega: direccion/: lámina de estilo y direccion.md
- Agentes: `direccion-de-arte`, `marca-movimiento`
- Skills: `/prueba-de-estilo`, `/frontend-design`, `/impeccable`, `/design-taste-frontend`, `/hallmark`, `/audit-ai-design-slop`
- Herramientas: Higgsfield: unos 3 créditos, 21st.dev para referencias
- Críticas que previene: 2 (parece hecho por ia), 4 (trozos de diapositiva), 5 (letra anticuada o sin carácter), 7 (la marca del cliente, perdida), 8 (dibujo infantil), 10 (color sin intención)

- [ ] No parece foto de IA, plastilina ni diapositiva
- [ ] La letra tiene carácter y es gratuita
- [ ] Se reconoce la marca del cliente sin leer el nombre
- [ ] Un solo color para las acciones
- [ ] No se parece a la web del cliente anterior

### Validar la dirección (Manu · VALIDACIÓN)

Miras la lámina, el mensaje en cinco líneas y los créditos que se van a gastar. Un sí abre todo lo demás.

- Entrega: Sí, o qué cambiar
- Si la respuesta es no: Vuelve a la prueba de estilo. Cuesta unos 3 créditos, no 60. (paso `lamina`)

- [ ] ¿Es este negocio y no otro?
- [ ] ¿Te gusta la letra?
- [ ] ¿Te gusta el estilo del dibujo?
- [ ] ¿El mensaje es lo que venderías tú?
- [ ] ¿De acuerdo con los créditos?

## Construir la portada

La historia que avanza con el scroll. Primero en imágenes fijas, después en movimiento.

### Escribir el guion (Claude)

De cinco a siete paradas, una idea por parada: quién es, qué hace, cómo lo hace y qué pasa después. Con el texto y lo que se ve en cada una.

- Entrega: historia/guion.md y guion.json
- Agentes: `experiencia-3d`, `textos`
- Skills: `/historia-con-scroll`, `/copywriting`, `/unslop`
- Críticas que previene: 1 (una web normal con un vídeo arriba)

- [ ] Cada servicio importante tiene su parada
- [ ] Titulares de siete palabras o menos
- [ ] Se entiende solo con las imágenes

### Montarla en imágenes fijas (Claude)

Genera las imágenes clave, todas a partir de la primera, y monta la portada de verdad, con logo y menú fijos, en ordenador y en móvil. Aún sin los clips, que son lo caro.

- Entrega: Enlace privado con la portada navegable
- Agentes: `marca-movimiento`, `interfaz`
- Skills: `/historia-con-scroll`, `/emil-mobile-native`
- Herramientas: Higgsfield: unos 5 créditos, fotogramas.py
- Críticas que previene: 1 (una web normal con un vídeo arriba), 3 (logo y menú que desaparecen), 8 (dibujo infantil)

- [ ] El objeto es el mismo en todas las imágenes
- [ ] Texto y dibujo no se pisan en ningún ancho
- [ ] Logo y menú, siempre visibles

### Validar la portada en fijo (Manu · VALIDACIÓN)

La recorres en tu móvil y en tu ordenador. Todavía no se mueve entre paradas: miras si la historia se entiende y si el estilo aguanta.

- Entrega: Sí, o qué parada cambiar
- Si la respuesta es no: Se rehace la imagen de esa parada. Menos de 1 crédito cada una. (paso `fijas`)

- [ ] ¿Se entiende qué hace la empresa sin leer?
- [ ] ¿Sobra o falta alguna parada?
- [ ] ¿Se ve bien en tu móvil?

### Darle movimiento (Claude)

Genera los clips entre paradas y los une al scroll. La historia funciona también en móviles lentos y con las animaciones del sistema apagadas.

- Entrega: Portada terminada
- Agentes: `experiencia-3d`, `marca-movimiento`
- Skills: `/historia-con-scroll`, `/emil-choreograph`, `/emil-animation-performance`, `/optimize-web-animations`
- Herramientas: Higgsfield: unos 53 créditos, fotogramas.py
- Críticas que previene: 1 (una web normal con un vídeo arriba), 18 (efectos solo en el ordenador)

- [ ] Sin saltos entre paradas
- [ ] Fluida en móvil
- [ ] Con «reducir movimiento» sigue contando la historia

## Construir el resto de la web

La portada pone el listón y ninguna página puede bajar de ahí.

### Escribir los textos (Claude)

Todas las páginas con la voz del negocio y sus frases de siempre. Nada inventado y nada de frases que valgan para cualquiera.

- Entrega: textos/, un archivo por página
- Agentes: `textos`
- Skills: `/copywriting`, `/copy-editing`, `/unslop`, `/seo-local-es`
- Críticas que previene: 4 (trozos de diapositiva), 12 (mensajes genéricos)

- [ ] Cada dato tiene fuente
- [ ] Los lemas del cliente aparecen con gusto
- [ ] Botones que dicen qué pasa después

### Montar las páginas interiores (Claude)

Mismo papel, misma línea y mismo lenguaje hasta el pie. Cada servicio lleva su propio dibujo animado y cada sección tiene una forma distinta.

- Entrega: Web navegable completa
- Agentes: `interfaz`, `marca-movimiento`
- Skills: `/mockup-cliente`, `/impeccable`, `/design-taste-frontend`, `/hallmark`, `/emil-animate`, `/emil-fix-layout-shift`
- Herramientas: Higgsfield: unos 67 créditos con siete servicios, trazos.py, 21st.dev
- Críticas que previene: 7 (la marca del cliente, perdida), 9 (servicios sin imagen propia), 10 (color sin intención), 11 (el nivel cae tras la portada), 18 (efectos solo en el ordenador)

- [ ] Tapa el logo: se sigue sabiendo de quién es
- [ ] Hay profundidad después de la portada
- [ ] Un dibujo por servicio
- [ ] Cada efecto del ordenador tiene su versión en el móvil

### Preparar sus fotos (Claude)

Solo las buenas, en dos formatos fijos y mejoradas sin añadir ni quitar nada. Las malas se cambian por dibujos.

- Entrega: Galería con «Obra real de…»
- Agentes: `marca-movimiento`
- Skills: `/fotografia-cliente`
- Herramientas: Higgsfield: 0,75 créditos por foto
- Críticas que previene: 6 (fotos del cliente mal usadas)

- [ ] Cada foto, comparada con su original
- [ ] Vertical 4:5 o apaisada 5:4
- [ ] Ninguna imagen generada se hace pasar por un trabajo real

### Hacer la herramienta de precio (Claude)

Tarjetas con dibujo, varios servicios a la vez, reguladores cómodos y un resguardo que suma. Siempre como precio orientativo.

- Entrega: Presupuestador funcionando
- Agentes: `desarrollo`, `interfaz`
- Skills: `/presupuestador-instantaneo`, `/emil-gestures`, `/cro`
- Críticas que previene: 16 (páginas que no caben), 17 (herramienta de precio fea), 22 (solo se podía elegir un servicio)

- [ ] Se pueden elegir varios servicios
- [ ] Cabe entera en el móvil
- [ ] Da gusto usarla
- [ ] Pone «orientativo» junto al precio

### Conectar el asistente (Claude)

Contesta solo con lo que sabe del negocio, dice que es automático y pasa a una persona cuando no sabe. En la muestra lleva respuestas preparadas.

- Entrega: Asistente en modo demostración
- Agentes: `desarrollo`
- Skills: `/asistente-ia-web`, `/claude-api`
- Críticas que previene: 14 (asistente que se rompe con el teclado)

- [ ] Con el teclado del móvil abierto se ve lo que escribes
- [ ] No tapa botones
- [ ] No promete precios ni plazos

### Prepararla para Google y ChatGPT (Claude)

Una página por servicio, títulos, datos que leen los buscadores, respuestas claras que un asistente de IA pueda citar y redirecciones desde la web antigua.

- Entrega: informes/seo-<fecha>.md
- Agentes: `seo-local`
- Skills: `/seo-local-es`, `/seo-technical`, `/seo-schema`, `/geo-llmstxt`, `/geo-citability`, `/ai-seo`
- Críticas que previene: 24 (no proponer más servicios)

- [ ] Cada dirección antigua lleva a una nueva
- [ ] Datos estructurados válidos
- [ ] La respuesta va en las dos primeras frases

## Revisar antes de enseñártela

Quien revisa nunca es quien lo hizo. Hasta que esto no sale limpio, no te llega.

### Pasar los comprobadores (Claude)

Dos programas recorren todas las páginas en ordenador y móvil buscando lo que ya criticaste una vez.

- Entrega: FALLOS: 0 en los dos
- Agentes: `calidad`
- Skills: `/revision-antes-de-manu`, `/playwright-cli`, `/wq-web-quality-audit`, `/accessibility-scan`
- Herramientas: qa-criticas.py, qa-maquetacion.py
- Críticas que previene: 13 (móvil con aspecto viejo), 14 (asistente que se rompe con el teclado), 15 (dibujos que faltan en el móvil), 16 (páginas que no caben), 18 (efectos solo en el ordenador), 20 (tu nombre o la herramienta, a la vista), 21 (se ve la versión vieja)

- [ ] Nada se sale de la pantalla de 320 a 1920 px
- [ ] Nada se ve en el ordenador y falta en el móvil
- [ ] Sin frases de plantilla
- [ ] Sin errores

### Revisarla solo en el móvil (Claude)

Un revisor que no abre el ordenador: barra de abajo, teclado, dedo, gestos y cada página de arriba abajo.

- Entrega: informes/movil-<fecha>.md
- Agentes: `revisor-movil`
- Skills: `/emil-mobile-native`, `/emil-break-ui`, `/emil-interrupt-ui`
- Críticas que previene: 13 (móvil con aspecto viejo), 14 (asistente que se rompe con el teclado), 15 (dibujos que faltan en el móvil), 16 (páginas que no caben), 18 (efectos solo en el ordenador)

- [ ] Los botones de abajo parecen de una app de hoy
- [ ] Todo se alcanza con el pulgar
- [ ] Cada dibujo y cada efecto están

### Criticar el diseño (Claude)

Nota de 1 a 10 en idea, letra, composición, color, imagen, movimiento y texto, y repaso de tus críticas una a una. Menos de 8 en algo, se devuelve.

- Entrega: informes/direccion-de-arte-<fecha>.md
- Agentes: `direccion-de-arte`
- Skills: `/impeccable`, `/audit-ai-design-slop`, `/unslop`, `/emil-emil-design-eng`
- Críticas que previene: 2 (parece hecho por ia), 4 (trozos de diapositiva), 5 (letra anticuada o sin carácter), 8 (dibujo infantil), 11 (el nivel cae tras la portada)

- [ ] Al lado de la web de InSol no pierde
- [ ] Ninguna de tus 27 críticas se repite

### Revisar lo legal y la seguridad (Claude)

Ningún texto legal redactado por nosotros, ningún dato inventado, ninguna promesa, ninguna clave a la vista.

- Entrega: Dos informes en verde
- Agentes: `revisor-frontera`, `revisor-seguridad`
- Skills: `/pendientes-del-cliente`, `/security-review`

- [ ] Los huecos legales dicen «Pendiente del cliente»
- [ ] Los precios dicen «orientativo»

### Corregir (Claude)

Arregla quien lo hizo y vuelve a mirar quien lo devolvió. Como mucho dos rondas; si no llega, se replantea la idea y se te avisa.

- Entrega: Todos los informes cerrados
- Agentes: `interfaz`, `desarrollo`
- Skills: `/verification-before-completion`

### Validar la web entera (Manu · VALIDACIÓN)

Te llega el enlace, lo que se comprobó y lo que quedó dudoso. La usas como un cliente: en tu móvil, pidiendo precio y preguntando al asistente.

- Entrega: Sí, o una lista de cambios
- Si la respuesta es no: Un retoque se queda en retoque: no se rediseña lo que ya te gustaba. Cada crítica nueva se apunta para siempre. (paso `corregir`)
- Críticas que previene: 26 (un retoque que acaba en rediseño)

- [ ] Recórrela entera en tu móvil
- [ ] Pide un precio de principio a fin
- [ ] Escribe al asistente
- [ ] Entra en dos servicios al azar

## Enseñarla al cliente

Una copia protegida, un correo de Adrián y una reunión preparada.

### Preparar la copia para enseñar (Claude)

Etiqueta de maqueta, fecha de caducidad, oculta a Google, formularios que no envían y ningún rastro de herramientas.

- Entrega: Zip listo para subir
- Agentes: `lanzamiento`
- Skills: `/preparar-maqueta-cliente`
- Herramientas: preparar-maqueta.py, qa-criticas.py --maqueta
- Críticas que previene: 19 (riesgo al enviarla antes), 20 (tu nombre o la herramienta, a la vista), 21 (se ve la versión vieja)

- [ ] Caduca después de la reunión
- [ ] La dirección no lleva tu nombre
- [ ] Una versión nueva se ve al momento

### Subirla a Cloudflare (Manu)

Arrastras el zip al proyecto de Pages del cliente. En cuanto des el acceso a Cloudflare, este paso lo hace Claude.

- Entrega: Dirección <cliente>-maqueta.pages.dev
- Todavía falta: El acceso de Claude a tu Cloudflare, para que este paso deje de ser tuyo.
- Críticas que previene: 20 (tu nombre o la herramienta, a la vista)

- [ ] La primera vez se crea el proyecto
- [ ] Después, siempre el mismo proyecto: así no cambia el enlace

### Preparar correo y reunión (Claude)

Borrador del correo para Adrián, guion de la reunión, respuestas a las pegas y propuesta con precios.

- Entrega: Borradores para Adrián
- Agentes: `ventas`
- Skills: `/propuesta-y-onboarding`, `/sales-enablement`, `/consejo-de-fundadores`
- Críticas que previene: 24 (no proponer más servicios)

- [ ] Dice qué es de ejemplo y qué falta
- [ ] Propone una fecha
- [ ] Incluye los servicios extra que salieron en la revisión de Google y ChatGPT

### Dar el sí para enviarla (Manu · VALIDACIÓN)

Nada sale hacia el cliente sin tu sí. Abres el enlace una vez en el móvil y lo das.

- Entrega: Sí por escrito
- Si la respuesta es no: Se corrige y se vuelve a subir en la misma dirección. (paso `empaquetar`)
- Críticas que previene: 19 (riesgo al enviarla antes)

### Enviar y convocar (Adrián)

Manda el correo por la mañana y cierra la fecha. Si a los tres días no contesta, llama.

- Entrega: Reunión en el calendario

### Enseñarla y hablar de precio (Adrián)

Se enseña siempre la versión completa. Si hay que bajar, se quita algo; no se rebaja lo mismo. Con la herramienta de precios se arma el paquete delante del cliente.

- Entrega: Resumen: qué le gusta, qué no, qué paquete
- Skills: `/propuesta-y-onboarding`
- Herramientas: Presentación de presupuesto, Herramienta de precios

- [ ] Qué cambiaría, con sus palabras
- [ ] Qué vale para él un cliente nuevo
- [ ] Si es mucho de golpe: cuota mensual o plazos

### Decide (Cliente · DECISIÓN)

Sí: firma. Quiere cambios: entran en la ronda de revisión. No: se apaga la maqueta y se le vuelve a llamar a los seis meses.

- Entrega: Sí, cambios o no

## Firmar y recoger lo que falta

El mismo día del sí sale todo. La web no se publica hasta que el cliente trae lo suyo.

### Mandar contrato y bienvenida (Adrián)

Contrato desde la plantilla del abogado, primera factura, paquete de bienvenida y lista de lo que necesitamos.

- Entrega: Enviado el mismo día
- Skills: `/propuesta-y-onboarding`
- Herramientas: Paquete de bienvenida, Tarjeta de contacto
- Todavía falta: La plantilla de contrato del abogado. No consta que exista todavía.

- [ ] El paquete y la forma de pago, por escrito
- [ ] Quién contesta dudas y por dónde

### Firma y hace el primer pago (Cliente)

Hasta aquí no se sigue trabajando.

- Entrega: Contrato firmado y pago recibido

### Entrega lo suyo (Cliente)

Lo que nosotros no podemos inventar ni redactar.

- Entrega: pendientes.md a cero
- Críticas que previene: 6 (fotos del cliente mal usadas)

- [ ] Aviso legal, privacidad y cookies, de su asesor
- [ ] Tarifas reales para la herramienta de precio
- [ ] Fotos originales y logo
- [ ] Acceso al dominio, a la web actual y a la ficha de Google
- [ ] Correo que recibe los avisos

### Perseguir lo que falta (Adrián)

Claude le dice cada semana qué falta y qué bloquea; Adrián lo pide.

- Entrega: Nada pendiente que bloquee
- Agentes: `ventas`
- Skills: `/pendientes-del-cliente`

### Meterlo en la web (Claude)

Cambia ejemplos por datos reales, aplica los cambios de la reunión y vuelve a pasar todas las revisiones.

- Entrega: Web definitiva en una dirección de pruebas
- Agentes: `desarrollo`, `interfaz`, `calidad`
- Skills: `/revision-antes-de-manu`
- Herramientas: qa-criticas.py, qa-maquetacion.py

- [ ] No queda ningún «pendiente»
- [ ] Las tarifas dejan de ser estimadas
- [ ] El asistente funciona de verdad, con tope de gasto

### La revisa (Cliente)

Hasta dos rondas de cambios. Lo que no estaba en el paquete se presupuesta aparte.

- Entrega: Visto bueno por escrito

## Publicar

El único paso que no se deshace fácil: por eso lleva tu sí y una lista propia.

### Ensayar la publicación (Claude)

Copia los registros del dominio, prueba correos, redirecciones y formularios, y deja escrito cómo volver atrás.

- Entrega: informes/lanzamiento-<fecha>.md
- Agentes: `lanzamiento`, `revisor-seguridad`
- Skills: `/lanzamiento-web`, `/cf-cloudflare`, `/cf-wrangler`
- Críticas que previene: 21 (se ve la versión vieja)

- [ ] Los registros de correo del cliente, copiados
- [ ] Un presupuesto y un mensaje de prueba llegan
- [ ] Estilos y scripts con huella de versión
- [ ] Se puede volver a la web antigua

### Dar el sí al dominio real (Manu · VALIDACIÓN)

Con el informe delante y el pago que toque ya cobrado.

- Entrega: Sí por escrito
- Si la respuesta es no: Se queda en la dirección de pruebas hasta resolverlo. (paso `ensayo`)

- [ ] Textos legales del cliente, puestos
- [ ] Tarifas reales, puestas
- [ ] Pago recibido
- [ ] Visto bueno del cliente

### Publicar y avisar a Google (Claude)

Cambia el dominio, quita el «no indexar», da de alta la web en Google y Bing y comprueba todo en la dirección real.

- Entrega: Web publicada y comprobada
- Agentes: `lanzamiento`, `seo-local`
- Skills: `/lanzamiento-web`, `/seo-local-es`, `/seo-google`
- Herramientas: Resend, Search Console
- Todavía falta: Las cuentas de Resend y de Search Console.

- [ ] El correo del cliente sigue funcionando
- [ ] Las direcciones antiguas llevan a las nuevas
- [ ] La maqueta, apagada

### Entregarla (Adrián)

Llamada corta: cómo se usa, qué incluye su plan y a quién llamar. Es el momento de pedir una reseña y un contacto.

- Entrega: Cliente con plan mensual
- Herramientas: Servicios extra de la revisión de presencia
- Críticas que previene: 24 (no proponer más servicios)

## Cada mes

Aquí está el ingreso que se repite.

### Vigilar y mantener (Claude)

Comprueba que la web, los formularios y el correo funcionan, y hace los cambios pequeños del plan.

- Entrega: Incidencias resueltas y horas apuntadas
- Agentes: `mantenimiento`, `revisor-seguridad`
- Skills: `/wq-web-quality-audit`, `/seo-audit`

### Preparar el contenido (Claude)

Artículos, publicaciones de la ficha de Google y piezas de redes, según el plan contratado.

- Entrega: Piezas del mes, listas para aprobar
- Agentes: `contenido`, `video`
- Skills: `/blog-write`, `/social`, `/image`

### Aprueba el contenido (Cliente)

Nada se publica en su nombre sin su visto bueno.

- Entrega: Visto bueno a cada pieza

### Hacer el informe (Claude)

Una página: contactos recibidos, de dónde vienen, qué se hizo y qué se propone.

- Entrega: informes/mes-<aaaa-mm>.md
- Agentes: `mantenimiento`, `seo-local`
- Skills: `/informe-mensual-cliente`, `/seo-google`

### Llamar y proponer (Adrián)

Comenta el informe y ofrece una sola cosa nueva, la que más le haría ganar.

- Entrega: Ampliación o próxima fecha
- Agentes: `ventas`
- Skills: `/churn-prevention`, `/offers`
- Críticas que previene: 24 (no proponer más servicios)

### Llevar las cuentas (Claude)

Facturas, pagos que faltan, fines de permanencia, renovaciones y gasto frente a ingresos.

- Entrega: Informe de los lunes
- Agentes: `administracion`
- Skills: `/crm-agencia`

### Mirar los lunes (Manu)

Lees el informe y decides qué se cobra, qué se para y qué se sube de precio.

- Entrega: Decisiones de la semana

### Aprender del proyecto (Claude)

Cada crítica nueva se convierte en regla y, si se puede, en comprobación automática. El siguiente cliente ya empieza con ella.

- Entrega: criticas-de-manu.md al día
- Agentes: `calidad`
- Skills: `/proceso-web`, `/skill-creator`

## Coste de imágenes y vídeo

| Partida | Detalle | Créditos |
|---|---|---|
| Prueba de estilo | 3 a 4 imágenes | 3 |
| Portada en imágenes fijas | 7 imágenes | 5,25 |
| Movimiento de la portada | 6 clips | 52,5 |
| Dibujos de servicio | 7 dibujos y 7 clips | 66,5 |
| Fotos del cliente | 16 fotos | 12 |
| **Total de una pasada limpia** | | **139,25** |

Tope por web: 180 créditos. Pasarse se pregunta a Manu.
