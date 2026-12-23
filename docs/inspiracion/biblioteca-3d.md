# Biblioteca 3D: técnicas, sectores y fuentes

Se usa con `/idear-concepto`. Se toma técnica y nivel, nunca marca ni efecto firma. Creada el 23 dic 2026 con los vídeos que mandó Manu, mirados fotograma a fotograma (sin sonido).

## Qué repiten las webs de 8,5 o 9

1. Un protagonista que se transforma durante toda la página.
2. Ese objeto coloca el contenido: lo divide, lo sostiene o le hace sitio.
3. El visitante toca algo que le importa.
4. La letra gigante pasa por detrás del objeto o lo completa.
5. Un detalle y una frase corta por capítulo.
6. Un instrumento del oficio marca el avance.
7. Una pieza del logo es el objeto.

## Fichas de las referencias de Manu

| Referencia | Qué se ve | Técnica que se toma | Cómo está hecha |
| --- | --- | --- | --- |
| ÁPICE (concesionario) | Cada coche tiene su sala. El nombre sale del suelo por detrás. Se apagan las luces y la cámara para en faro, costado, rueda, motor y escape. Sale a la calle, aparca y se entra por el logo a la sala giratoria | Una sala por producto; cambiar de producto es una pared que barre; el detalle se cuenta con luz | La carrocería no cambia entre ángulos: 3D real o 3D ya renderizado (deducción) |
| Arkib (coche clásico) | Una seda se retira con el scroll. Faro, rueda, interior y vuelta al coche entero con precio y «reservar visita». Abajo se va rellenando una ficha | El desvelado como primer gesto; ficha técnica que se completa al bajar | Parece vídeo entre imágenes clave: hay desenfoque entre paradas (deducción) |
| Transporte (itsbrandonwebdev) | Una grúa deja un contenedor en un camión. La franja negra de la carretera es el panel de contenidos. La carretera separa los textos y acaba en un barco visto desde arriba | El recorrido del objeto es la maquetación; dos colores planos y un objeto | Sin confirmar |
| Viga (constructora) | La I del logo cuelga de la grúa, se vuelve camión, se abren las puertas, dentro hay un solar que crece hasta 15 plantas con contador de días, y se entra por una ventana | Cortes que casan por la forma; el tiempo como instrumento | Sin confirmar |
| Hamburguesería | Hamburguesa que se monta, con temperatura y configurador | El instrumento de medida del oficio y un configurador al final | Vídeo atado al scroll |
| Helados y batidos | Al cambiar de sabor cambian fondo, palabra gigante e ingredientes que flotan | Todo el mundo de la página depende de una elección | Recortes por capas |
| Palanca | Campos planos saturados, letra gigante que choca con objetos, coche pequeño que recorre la página | Color plano y juego con la letra | Nuestra |

## Matriz por sectores

Puntos de partida. Cada casilla es una cadena posible, no un encargo.

| Negocio | Qué desea o teme quien paga | Protagonista y cadena | Qué toca |
| --- | --- | --- | --- |
| Peluquería | Que no le corten de más; verse distinto | Melena: letra, tinte, onda, trenza, corte, moño (**hecho: Raíz**) | Color, centímetros, peinado |
| Barbería | Salir impecable en media hora | Espuma que cubre el nombre y la navaja lo destapa al bajar | Largo de barba y patilla |
| Concesionario o alquiler de coches | Imaginarse conduciéndolo | Llave que gira, luces que se encienden, túnel, carretera, garaje propio | Coche, color, encender el motor |
| Taller mecánico | No fiarse de la factura | Motor que se despieza en el aire; cada pieza lleva qué hace y qué cuesta | Señalar el ruido que hace su coche |
| Dentista | Miedo al dolor y al precio | Una gota de agua que recorre la sonrisa y se vuelve hilo, férula y espejo | Antes y después de la alineación, como simulación rotulada |
| Fisioterapia | Volver a moverse | Una cinta elástica que se tensa y se suelta con el scroll, y dibuja el cuerpo | Marcar dónde duele |
| Restaurante | Antojo, ambiente | Una mesa vista desde arriba que se va llenando; el mantel es la página | Montar su mesa: cuántos son y qué comparten |
| Panadería | Olor, recién hecho | Masa que crece con el scroll, se corta, se dora, se parte | La hora: qué sale del horno ahora |
| Inmobiliaria | Verse viviendo allí | Una llave cuyo perfil es la silueta del barrio; al girar abre la casa | La luz del piso a cada hora |
| Reformas | Que no se alargue ni se dispare | Una pared que se pela por capas: papel, yeso, tubos, y se vuelve a montar | Calidad de materiales y precio orientativo |
| Construcción | Que se cumplan los plazos | Un plano que se levanta y se vuelve edificio | Los días |
| Energía solar | Pagar menos sin líos | El sol cruza la página; las sombras son la factura | Su tejado y su consumo |
| Jardinería | Tener jardín sin trabajo | Una semilla que crece hasta enmarcar los textos | Estación del año |
| Joyería | El momento de regalarla | Un punto de luz que se vuelve piedra, engaste, anillo, caja | Piedra y metal |
| Moda o sastrería | Que le siente bien | Un hilo que cose las secciones y acaba en prenda | Tejido y corte |
| Gimnasio | Constancia, no humillación | Disco que rueda y se va cargando en la barra; el avance es el peso | Su objetivo y sus días |
| Veterinaria | Que lo quieran como él | Una correa que recorre la página y tira del cursor | Tipo de animal |
| Abogados o asesoría | Que alguien lo ordene | Un nudo de cinta roja que se desata hasta ser una línea | Elegir su problema |
| Consultoría de cumplimiento | Que no falte nada | Hojas que el viento desordena y un hilo ordena (**hecho: ACATIA**) | Autodiagnóstico |
| Hotel o casa rural | Desconectar | Una ventana: amanecer, mediodía, noche con el mismo paisaje | La hora y la habitación |
| Bodega | Saber elegir | Una gota: uva, prensa, barrica, copa | Con qué la va a tomar |
| Limpieza | Notarlo al entrar | La página está empañada y el scroll la limpia | Frotar la pantalla |
| Mudanzas | Que no se rompa nada | Una caja que se cierra, viaja, se abre y ya es el salón | Cuántas cosas lleva |

## Fichas de técnica

- **Mechas guía y miles de copias.** Unas 170 mechas con muelles en JavaScript, 11.000 pelos dibujados por la tarjeta gráfica alrededor. Sirve para pelo, césped, flecos, cerdas, espigas. Código: `demos/peluqueria-raiz/melena.js`.
- **Doble fondo con frente.** Dos capas idénticas con otro color; la segunda se recorta a la altura del objeto que la arrastra. Código: `demos/peluqueria-raiz/web.js`, `capaA` y `capaB`.
- **Letra partida por el objeto.** La palabra se divide y el hueco mide lo que mide el objeto en pantalla. Se lee entera y el objeto parece vivir dentro.
- **Costura de clips.** El siguiente clip empieza en el último fotograma **real** del anterior, con la misma dirección y velocidad. Una sola toma, sujeto centrado, fondo sencillo, exposición fija, sin texto. Fuente: [scroll-world](https://github.com/oso95/scroll-world).
- **Vídeo que se puede rebobinar fino.** MP4 con un fotograma clave cada 8 en ordenador y cada 4 en móvil.
- **Rendimiento.** Geometría unida, copias instanciadas, materiales sin luz donde se pueda, sin transmisión, y medir el peor fotograma. Fuentes: [Clipo](https://tympanus.net/codrops/2026/12/23/clipo/) y [Zero](https://bunqlabs.com/insights/codrops-case-study-zero-engineering).
- **Cámara con recorrido de Blender.** [Galería paso a paso](https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/).
- **Local real en 3D (gaussian splatting).** Entre 200.000 y 500.000 puntos en móvil. [Guía](https://www.utsubo.com/blog/gaussian-splatting-landing-page), visor [Spark](https://github.com/sparkjsdev/spark). Sin probar en casa.

## Higgsfield: lo que no usábamos

Se piden con `get_preset_instructions`. Son guías internas, no gastan:

- `/website-builder-flow`: trae `scroll-scrub`, `scroll-scrub-asset-video`, `wow-catalog` (catálogo de efectos), `reference-boards` y `review-rubric`.
- `/3d-jutsu`: el Blender gratuito (skill `/blender-higgsfield`).
- `/photo-to-3d-model`: de foto a modelo. Gasta créditos.

## Por mirar

Avisadas por otro hilo y **sin ver todavía**: Cartier Watches & Wonders (una sala por reloj), Explore Primland, Oryzo, Hubtown (lista de [utsubo](https://www.utsubo.com/blog/best-threejs-websites-2026)); PortalGL (escenas alineadas con huecos de la página); Atlas de World Labs (de fotos a espacio, uso comercial de pago). HorizonX es una biblioteca de pago desde 149,90 $ al año: no hace falta por ahora.

## Cómo se añade una referencia

1. Verla en movimiento o en capturas, no de oídas. Si no se ha visto, va a «Por mirar».
2. Una fila: qué se ve, qué técnica se toma, cómo está hecha. Lo deducido se marca.
3. Si trae una técnica nueva, su ficha. Si inspira un sector, su casilla.
4. Las grabaciones de Manu se guardan fuera del repositorio cuando se ven chats o datos personales.
