# Portadas «3D» que cuentan la empresa con el scroll: qué pide Manu y cómo se hace

> Actualizado el 22 dic 2026. **Manu rechazó también la segunda portada, la maqueta de estudio** («dibujos animados o plastilina»), y aprobó la tercera, el plano técnico dibujado en tinta («nos gusta»). Lo que sigue explica sus referencias y por qué falló la primera; el método que vale es la skill `/historia-con-scroll`. El plano técnico es el estilo de InSol, no el de todos: cada negocio lleva el suyo.

21 dic 2026. Escrito desde el hilo de la demo de InSol Renovables, después de que Manu rechazara la primera portada («parece IA», «no has entendido los ejemplos») y con la segunda ya montada. Manu todavía no ha dado su opinión sobre la segunda: lo de «qué funciona» es lo que se ha construido y probado, no un visto bueno suyo.

## Qué tienen en común sus referencias

Sus ejemplos son vídeos de Instagram y grabaciones de pantalla (están en `/mnt/project-files/uploads/hearth/` y en la raíz de la carpeta compartida). El patrón, en sus palabras y en lo que se ve:

- **Una sola escena que avanza con el scroll.** No son secciones con una foto cada una. Es un objeto o un vehículo que se mueve o se desmonta mientras bajas, «como una historia».
- **Cada tramo enseña una cosa de la empresa.** Quién es, qué servicios da, cómo trabaja. El texto acompaña a la imagen, no al revés.
- **Logo y menú siempre fijos arriba.** Quien no quiere bajar salta a cualquier apartado.
- **Debajo de la historia, toda la información**, en formato normal.
- **Muy limpia.** Mucho aire, un solo protagonista visual, nada de collage.
- **No tiene que parecer hecha con IA.** Es el criterio que más pesa.

## Por qué la primera portada falló

Era una casa fotorrealista al anochecer generada con IA, con textos encima. Manu dijo «parece IA». Mi lectura del porqué: luz dramática, detalle inventado y ninguna continuidad entre un tramo y otro.

## Qué se hizo en la segunda

- **Un objeto de estudio sobre fondo liso** en vez de una escena realista: una maqueta física de la casa. Nadie espera que una maqueta sea una foto real, deja sitio limpio para el texto y se rotula «Maqueta ilustrativa».
- **El mismo objeto en todas las imágenes.** Cada imagen clave se genera con la primera como referencia.
- **Movimiento real entre paradas**, no fundidos: clips cortos de una imagen clave a la siguiente.
- **Lo real sigue siendo real.** Reseñas, fotos de obra y datos son los del cliente. La ilustración nunca se presenta como una obra suya.

## Método paso a paso

1. **Guion antes que imágenes.** De cinco a siete paradas, una idea por parada, y qué se ve en cada una. En InSol: inicio, quién viene, aerotermia, suelo radiante, solar, biomasa y mantenimiento (con vista térmica al final).
2. **Imágenes clave.** Higgsfield `nano_banana_3`, 2k, 16:9 (0,75 créditos cada una). Todas con la primera como referencia.
3. **Clips entre claves.** Higgsfield `kling3_0` modo pro, 5 s, sin sonido, con imagen inicial y final (8,75 créditos por clip; salen a 1920x1080 y 121 fotogramas).
4. **Fotogramas.** De cada clip, 61 a 1600 px para escritorio y 41 a 960 px para móvil, en WebP y de dos en dos por archivo. Script: `herramientas/fotogramas.py` del proyecto de InSol.
5. **Motor de scroll propio**, sin librerías: escena fija, fotos nítidas en las paradas y fotogramas entre ellas, texto del capítulo en una columna, notas con hilo sobre la imagen y un carril de capítulos abajo. Código: `public/assets/js/historia.js` y `public/assets/css/historia.css` en `clientes/insol-renovables/web/`.
6. **Tres composiciones**: pantalla ancha, pantalla normal y móvil (texto arriba, maqueta en una banda abajo).
7. **Revisar con capturas** en seis tamaños, con «reducir movimiento» y sin JavaScript.

Coste real de la portada de InSol: unos 58 créditos de Higgsfield.

## Lecciones técnicas

- **«Reducir movimiento» no puede dejar al visitante sin historia.** En Windows, quien tiene las animaciones del sistema desactivadas lo activa sin saberlo. La historia sigue con el scroll, sin suavizado ni acercamientos automáticos. La versión quieta queda solo para quien no tiene JavaScript.
- **El Artifact de Claude admite 512 archivos por versión y 256 por subida.** Por eso los fotogramas van en hojas de dos. Para verla como Artifact hay que pasar las rutas a relativas (`herramientas/preview.py`).
- **El bucle de animación se para cuando no hay scroll.** Si no, gasta batería en móvil.
- **Las etiquetas sobre la imagen necesitan límites**: que no se metan bajo la cabecera ni encima del carril, y que cambien de color cuando el fondo cambia.
- **21st.dev sirve para patrones de interfaz, no para referencias de negocios locales.** Casi todo lo que tiene son empresas de software.
- El script de control de calidad del kit necesita `from playwright.async_api import async_playwright` al principio; sin esa línea no arranca.

## Para la plantilla de la agencia

Cuando Manu apruebe la portada de InSol, lo reutilizable es: el motor de la historia, el script de fotogramas, el presupuestador en forma de frase, el asistente con su servidor y la página interna de pendientes del cliente. Lo que cambia en cada cliente es el guion, el objeto protagonista y las imágenes.
