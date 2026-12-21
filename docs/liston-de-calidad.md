# Listón de calidad de la agencia

Heredado del listón de Palanca (16 dic 2026). Donde dice «Palanca», léase «la web del cliente». Las secciones de dirección de arte propias de Palanca (E, F y notas) se han quitado. Lo mantiene el agente `direccion-de-arte` con referencias reales que ha mirado.

## A. Qué separa una web de 500 € de una de 20.000 €

Son decisiones que se ven en la captura, no adjetivos.

| | 500 € | 20.000 € |
|---|---|---|
| Idea | Una plantilla con el texto cambiado: titular, texto, dos botones, imagen al lado | Una idea que solo vale para esta marca. En Palanca: un balancín que pesa tu precio |
| Primera pantalla | Explica el producto con una frase larga y una lista de ventajas | Se entiende sin leer el párrafo: titular de tres palabras y un objeto que lo demuestra |
| Tipografía | Un tamaño de titular para todo; el cuerpo a 14-15 px | Tres escalones muy separados (enorme, grande, lectura) y nada entre medias |
| Composición | Todo dentro de una columna de 1.200 px, centrado o partido en dos, sección tras sección | Bloques a sangre; las piezas pisan el titular, pero viven enteras dentro de su bloque (corregido el 16 dic, ver la nota del final) |
| Imagen | Imágenes dentro de cajas con esquinas redondas; maquetas de interfaz inventadas | Objetos sueltos, con la misma luz y el mismo material, a tamaño grande; el producto real, no un dibujo de él |
| Color | Un fondo neutro y un acento repartido por todas partes; degradados para «dar vida» | Pocos colores planos con un papel fijo cada uno; el acento aparece una vez por pantalla |
| Movimiento | Todo aparece con un fundido hacia arriba al hacer scroll; las tarjetas se levantan al pasar el ratón | Un momento orquestado con causa y efecto, y respuesta a lo que hace la persona. Lo demás, quieto |
| Texto | Titulares que son etiquetas («Precio de Palanca», «Preguntas sobre Palanca») | Titulares que dicen algo que solo esta marca diría («Una hoja bien leída mueve un seguro entero») |
| Repetición | Cada sección usa el mismo molde | Cada sección tiene una sola cosa memorable y una forma propia; las de apoyo son sobrias a propósito |
| Detalle | Selección de texto, foco, cursor de texto y cifras con los valores del navegador | Todo eso lleva la paleta; cifras tabulares; estados de pulsado, foco, error y vacío dibujados |
| Móvil | La versión de escritorio apilada; la ilustración se encoge o desaparece | Recompuesto: el objeto sigue siendo el protagonista a 390 px |
| Proceso | Tres variantes flojas «para elegir» | Una propuesta defendida |

## B. Qué está vigente en 2026 y qué ha quedado anticuado

Criterio propio, contrastado con las tendencias que publican Webflow y DesignRush para 2026 y con lo visto en 21st.

**Vigente**

- Efectos y estilo propios de la marca en lugar de efectos de catálogo (Webflow lo pone el primero de su lista).
- Sistema de color completo por bloques, no «un acento sobre gris».
- Tipografía como imagen: titulares a escala de cartel, con fuente variable (peso y anchura), que se miden con el contenedor (`cqw`).
- Scroll que guía: dos o tres escenas ligadas al scroll con sentido narrativo, no una página entera secuestrada.
- Interacción que usa el dato de la persona (una calculadora que es la propia ilustración).
- Oficio a la vista: ilustración con material reconocible (arcilla, papel, trazo a mano) frente al acabado liso genérico.
- Plataforma web nativa: animaciones ligadas al scroll en CSS, View Transitions entre páginas, `@starting-style`, curvas `linear()` para muelles, consultas de contenedor.
- Poco texto: titulares de siete palabras o menos y párrafos de dos frases.
- Rendimiento y accesibilidad como parte del diseño: primer fotograma completo sin script, «reducir movimiento» con estado final estable.

**Anticuado o quemado**

- El héroe partido de SaaS: texto a la izquierda, maqueta a la derecha, lista de ventajas con marcas de verificación debajo de los botones.
- Píldora o etiqueta encima del titular; puntos medios como separador universal; flecha «→» al final de cada enlace.
- Una palabra del titular resaltada (otro color, cursiva o caja de color) en todos los titulares.
- Rejilla de tarjetas iguales con icono, título y frase; bento por moda; tarjetas dentro de tarjetas.
- Degradados morado-azul, luces radiales detrás del contenido, cristal esmerilado, brillos y sombras difusas grises.
- Aparición con fundido y subida en cada sección; elevación de tarjetas al pasar el ratón; tarjeta que se inclina en 3D con el ratón.
- Marquesinas en bucle, puntos que laten, cursores falsos que parpadean, contadores que suben solos.
- Scroll suavizado por script que cambia la velocidad natural; secciones fijadas que retienen más de dos pantallas.
- Maquetas de interfaz inventadas, ventanas de navegador falsas, paneles con datos de mentira.
- Crema con serif de alto contraste y acento terracota: es hoy el aspecto generado más reconocible. Palanca usa crema, así que la crema nunca va sola: siempre junto a cobalto, tinta o butano a sangre y con Bricolage 800.
- Tres precios en tres tarjetas iguales con listas de verificación.

## C. Señales de página generada, prohibidas en Palanca

Lista única, sacada de `frontend-design`, `impeccable` (craft-floor), `audit-ai-design-slop`, `no-ai-design-slop` (catálogo de diez grupos), `unslop` (signs), `hallmark` (gates) y `emil-design-eng`. Si aparece una, se quita antes de enseñar nada.

**Composición**

1. Héroe partido con maqueta de producto flotando a la derecha.
2. El mismo molde (texto a un lado, panel al otro) en más de dos secciones.
3. Tarjeta dentro de tarjeta; marco beis con degradado que contiene una mini interfaz.
4. Tres o cuatro tarjetas iguales en fila.
5. Imágenes en cajas: toda pieza de arcilla va suelta, con fondo transparente.
6. Esquinas redondeadas en el arranque de cada sección («hojas» que suben).
7. Móvil que es el escritorio apilado; ilustración que desaparece o baja de 60 % del ancho.

**Tipografía y texto**

8. Píldora o etiqueta encima de un titular.
9. Caja lima sobre una palabra del titular. La lima es el rotulador: solo subraya frases de póliza y el estado «justo» del balancín.
10. Flecha «→» o galón al final de enlaces y botones; puntos medios como separador.
11. Titulares-etiqueta («Precio de Palanca», «Preguntas sobre Palanca») y titulares con relleno para buscadores.
12. Titulares de sección todos al mismo tamaño; cuerpo por debajo de 17 px.
13. Palabra partida por el ancho (en la maqueta, «conducto/r.» a 390 px).
14. Texto de relleno, superlativos y la lista de palabras del glosario legal (`CLAUDE.md`, regla 3).

**Color y material**

15. Degradado o luz radial sobre un bloque de color. Los bloques son planos.
16. Sombra gris difusa bajo tarjetas; borde fino y sombra a la vez.
17. Piezas 3D hechas con degradados CSS al lado de arcilla real (la barra y la bola del balancín del 13 dic).
18. Más de una pieza de arcilla por pantalla sin jerarquía, o piezas con luces distintas.

**Componentes**

19. Fila de marcas de verificación de confianza bajo los botones.
20. Icono de línea delante de cada pregunta o cada ventaja.
21. Maqueta inventada donde cabe el producto real (el informe de ejemplo existe: se enseña ese).
22. Dos botones con el mismo peso; más de un botón principal por pantalla.
23. Tres tarjetas de precio con listas de verificación.

**Movimiento**

24. La misma entrada para todos los elementos; aparición al hacer scroll en cada sección.
25. Contenido oculto en reposo que depende de un observador para verse (en la maqueta, el panel vacío de «cuatro pasos»).
26. Elevación o escala al pasar el ratón; inclinación 3D de tarjetas.
27. Bucles perpetuos, flotaciones y latidos.
28. Paralaje sin relato; rebote en cambios de estado de interfaz.
29. Cifras que cuentan solas: un dato que se lee no se anima.

**Prueba y proceso**

30. Cifras, ahorros, usuarios o testimonios sin fuente.
31. Tres variantes para que elija Manu.
32. Dar por buena una pantalla porque pasa un comprobador.

## D. Referencias

Vistas en miniatura con 21st (`find`, `type: site`). Se aprende técnica y nivel; no se copia marca ni efecto.

| # | Referencia | Qué se aprende |
|---|---|---|
| 1 | [Gumroad, héroe](https://21st.dev/community/sites?site=gumroad.com&section=01-section) | Objetos sueltos cortados por los bordes de la pantalla; titular corto en el centro; color plano. Los objetos se salen, no flotan centrados |
| 2 | [Gumroad, «the Gumroad way»](https://21st.dev/community/sites?site=gumroad.com&section=04-section) | La ilustración rompe el contenedor: el personaje asoma por encima de la forma. Una pieza que cruza un límite vale más que diez dentro de cajas |
| 3 | [Gumroad, tira ilustrada](https://21st.dev/community/sites?site=gumroad.com&section=11-section) | Una franja a sangre con escena propia como descanso entre secciones de texto |
| 4 | [Family, héroe](https://21st.dev/community/sites?site=family.co&section=01-section) | Un solo lenguaje de ilustración en toda la página; el centro vacío da aire al titular |
| 5 | [Novo, héroe](https://21st.dev/community/sites?site=www.novo.co&section=02-section) | Titular en mayúsculas a escala de cartel con imágenes dentro de la línea. Aviso: su fila de píldoras de arriba es justo lo que hay que evitar |
| 6 | [Checkout.com, héroe](https://21st.dev/community/sites?site=www.checkout.com&section=01-section) | La imagen ocupa toda la pantalla como escenario y el titular se ancla en un hueco fijo |
| 7 | [Brex, héroe](https://21st.dev/community/sites?site=www.brex.com&section=02-section) | Objeto renderizado sobre un plano, recortado por el borde derecho: la escena sigue fuera de la pantalla |
| 8 | [Spline, héroe](https://21st.dev/community/sites?site=spline.design&section=01-section) | Profundidad con objetos sueltos a tres distancias (tamaño y desenfoque), sin cajas |
| 9 | [Superlist, héroe](https://21st.dev/community/sites?site=www.superlist.com&section=02-section) | Un trazo a mano bajo una palabra: marca de oficio humano. En Palanca ese papel lo hace el rotulador lima |
| 10 | [Featurebase, precios](https://21st.dev/community/sites?site=www.featurebase.app&section=15-section) | Precios como cifras enormes en fila, sin tarjetas ni listas |
| 11 | [Intercom, precios](https://21st.dev/community/sites?site=www.intercom.com&section=10-section) | El precio contado como una fórmula en un solo bloque |
| 12 | [Craft, precios](https://21st.dev/community/sites?site=www.craft.do&section=15-section) | Dos opciones, una clara y otra oscura: el contraste hace el trabajo del distintivo «popular» |
| 13 | [Teamtailor, seguridad](https://21st.dev/community/sites?site=www.teamtailor.com&section=08-section) | Confianza con una imagen a sangre y tres frases, no con una rejilla de iconos y sellos |
| 14 | [Remote, preguntas](https://21st.dev/community/sites?site=remote.com&section=11-section) | Las preguntas sobre un bloque de color plano, con la marca presente también ahí |
| 15 | [Family, preguntas](https://21st.dev/community/sites?site=family.co&section=16-section) y [SavvyCal](https://21st.dev/community/sites?site=savvycal.com&section=10-section) | Dos columnas, signo más, sin iconos, tres a cinco preguntas y un enlace al resto |
| 16 | [Amplitude, pie](https://21st.dev/community/sites?site=amplitude.com&section=10-section) | Logotipo a sangre de lado a lado como cierre, con los enlaces pequeños encima. El cierre del 13 dic ya está en esa liga |
| 17 | [Knock, cierre](https://21st.dev/community/sites?site=knock.app&section=10-section) | El pie como un mundo ilustrado propio, no un bloque gris de enlaces |
| 18 | Contraejemplos: [Pipedrive](https://21st.dev/community/sites?site=www.pipedrive.com&section=02-section), [Customer.io](https://21st.dev/community/sites?site=customer.io&section=02-section), [Canny](https://21st.dev/community/sites?site=canny.io&section=02-section), [Expensify](https://21st.dev/community/sites?site=www.expensify.com&section=01-section) | El molde exacto del héroe B rechazado: texto a la izquierda, botones, fila de verificaciones, maqueta a la derecha |

Leídas como texto (sin imagen):

| # | Fuente | Qué aporta |
|---|---|---|
| 19 | [Webflow, 8 tendencias de 2026](https://webflow.com/blog/web-design-trends-2026) | Efectos propios, color como sistema, texto dinámico, scroll que guía |
| 20 | [DesignRush, 17 tendencias de 2026](https://www.designrush.com/trends/web-design-trends) | «Pulido ya no basta»; tipografía cinética; GSAP para secuencias; rendimiento y accesibilidad primero |
| 21 | [GSAP, precios](https://gsap.com/pricing/) | GSAP entero es gratis, con ScrollTrigger, Flip y SplitText incluidos. La página no enseña el texto de la licencia: hay que leerlo antes de servirlo como archivo propio |
| 22 | [Awwwards, Kiss Branding (sitio del día, 3 dic)](https://www.awwwards.com/sites/kiss-branding) | Paleta de dos colores y GSAP; su nota más alta es la de animaciones y transiciones (8,60) |

**No se pudo abrir o ver.** El navegador de esta sesión no tiene salida a internet, así que ninguna web externa se vio en marcha. De supahero.io solo cargó el índice de nombres (la ficha de un héroe dio error). De originkit.dev solo los metadatos. De motionsites.ai y reactbits.dev, el texto de portada, sin lista de piezas. Kawai no se pudo identificar con la búsqueda: hace falta la dirección exacta. Awwwards, Land-book, Lapa, SiteInspire y Minimal Gallery dieron listas de nombres sin imágenes; Godly redirige a recent.design. Pendiente: que alguien con navegador mire en marcha supahero, Kawai, reactbits y el escaparate de GSAP y añada aquí lo que vea.

## G. Checklist de crítica (cada ronda)

Capturas a 1440 y 390 px de arriba abajo, y el movimiento visto en marcha. Nota de 1 a 10 en cada punto; menos de 8 en cualquiera, devuelta.

1. **Idea.** ¿Se puede decir en una frase qué tiene esta pantalla que no tenga ninguna otra web? ¿Hay una sola cosa memorable?
2. **Prueba del cambio de nombre.** Si se cambia «Palanca» por otra marca, ¿la página sigue valiendo? Si sí, devuelta.
3. **Lado a lado.** Junto al héroe del 13 dic y dos referencias de la sección D, ¿cuál miraría antes un desconocido?
4. **Tipografía.** ¿Hay solo tres escalones? ¿Algún texto de lectura baja de 17 px? ¿Alguna palabra partida o viuda en el titular?
5. **Composición.** ¿Se repite un molde en dos secciones seguidas? ¿Queda alguna tarjeta? ¿Algo pisa, cruza o se sale?
6. **Color.** ¿Bloques planos, sin degradados? ¿La lima solo como rotulador? ¿El butano una sola vez como fondo?
7. **Imagen.** ¿Todas las piezas sueltas, con la misma luz y material? ¿Alguna maqueta inventada donde cabía el producto real?
8. **Movimiento.** ¿Un solo momento orquestado? ¿Responde a lo que hace la persona? ¿Queda alguna aparición al hacer scroll o elevación al pasar el ratón? ¿El primer fotograma está completo sin script?
9. **Texto.** ¿Titulares de siete palabras o menos que digan algo? ¿Alguna etiqueta, píldora o flecha de adorno? ¿Alguna cifra sin fuente?
10. **Móvil.** ¿La pieza principal sigue siendo protagonista a 390 px? ¿Los campos y el botón caben sin tapar nada?
11. **Lista C.** Se repasan las 32 señales una a una y se anota cada una que aparezca, con su sitio y su arreglo.
12. **Quitar una cosa.** Antes de enseñar: ¿qué elemento se puede quitar sin perder nada? Se quita.

Veredicto: **tiene nivel** o **devuelta**. Máximo dos rondas; si no llega, se replantea la idea.


