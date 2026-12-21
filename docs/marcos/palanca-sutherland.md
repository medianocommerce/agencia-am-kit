# Precios, paquetes y lenguaje: lo que sale del vídeo de Rory Sutherland

20 dic 2026. Agente `marketing`. Encargo de Manu (comentarios de las 16:10). Solo documento: no se ha tocado `site/`, la maqueta ni la herramienta. Los precios no cambian.

Fuente: la transcripción entera (`sutherland-transcripcion.txt`, 1 h 14 min, leída completa). Cada idea lleva su marca de tiempo y la cita literal en inglés. Lo que el vídeo no dice no se le atribuye: donde el principio viene de otra parte (Hormozi, las skills) se dice.

Mandan la #75 (resultado, nunca método), la #73 (problema o resultado en cada frase) y la frontera legal. Marcas: **[comprobar]** = afirmación que necesita prueba en el código antes de publicarse; **[despacho]** = espera al abogado.

## 0. En corto

1. El vídeo da la razón a Manu en lo principal: «once a business hits a certain size, it gets focused on what it does, not what it means» (23:45). La frase «Palanca lee tu póliza y te enseña…» dice lo que hacemos. Falta lo que significa para el conductor.
2. La unidad de valor de Palanca no es «18 puntos leídos». Es lo que el conductor deja de hacer y de temer, como los caballos que el dueño de la mina deja de alimentar (3:05).
3. El freno no es el precio, es el apuro de llamar y el miedo a quedar mal. El Kit se vende quitando ese freno, no explicando más (44:30, 52:40).
4. 19,90 € no se justifica con una lista más larga. Se justifica con certeza (qué pasa después de cada botón, 49:42), con renuncias dichas a la cara (1:00:40) y con detalles pequeños que nadie más cuida (12:21).
5. La calculadora pide primero la cifra del conductor. La media aparece después, con su fuente en letra pequeña. Antes de escribir no se ve ningún número nuestro.

## 1. Las ideas del vídeo que aplican a Palanca

Ordenadas por impacto. «Qué cambia» dice la pieza concreta.

| # | Marca | Cita | Qué dice | Qué cambia en Palanca |
|---|---|---|---|---|
| 1 | 23:25–23:52 | «Value is not really produced in the factory. It's produced in the mind… focused on what it does, not what it means.» | El valor está en lo que la cosa significa para quien la compra. | **Una frase.** Fuera la entradilla en tercera persona (`site/index.html:77`). Cada texto pasa la prueba: ¿dice lo que hacemos o lo que él gana o deja de temer? Tabla del apartado 4. |
| 2 | 3:05–3:54 | «They want to know how many horses they no longer need to feed.» | El caballo de vapor es una unidad inventada para vender: cuenta lo que dejas de mantener. | **Una unidad.** La nuestra: páginas que ya no lee y llamadas que ya no hace a ciegas. En el informe: «Tu póliza: N páginas. Lo que te afecta: esta pantalla», con el N real de su PDF **[comprobar]**. |
| 3 | 44:30–44:56 | «Brilliant businesses which are failing because they've failed to unblock some sort of psychological bottleneck.» | Un solo freno psicológico hunde un buen producto. | **Un orden.** El freno es el apuro de llamar. La sección del Kit y su tarjeta empiezan por ahí («Te da apuro llamar»), no por la lista de piezas. |
| 4 | 43:40–44:20 | «Post only 5%… phone only 2%… a choice, it was 7%… the more important factor… was how you were able to order it.» | Cómo se puede responder pesa más que el producto y el precio. | **Un detalle de la herramienta y una línea de la tarjeta.** Siempre dos caminos: llamar o escribir. «¿Prefieres no llamar? El correo ya está escrito.» Y dos entradas: subir la póliza o escribir lo que pagas. |
| 5 | 52:40–53:09 | «All you need do to receive your card, not apply for your card… we want you as a card member.» | Quitar el miedo al rechazo vende más que argumentar. «Recibir», no «solicitar». | **Una frase del candado.** Tras la lectura gratis: «Tu llamada ya está preparada con lo que ha salido de tu póliza. Ábrela con el Kit.» No «Compra el Kit para preparar tu llamada» **[comprobar]** que está generada. |
| 6 | 49:42–50:14 | «If the coupon did not say… within 28 days, you'd probably halve the number of people ordering… you've now created uncertainty.» | Para actuar hace falta más certeza que para creer. | **Una nota bajo cada botón**, que diga qué pasa después: «Un pago. No se renueva solo.» · «Hoy no pagas nada. Te escribimos el día que abra.» · «Ves el texto tapado antes de enviarlo.» |
| 7 | 1:00:32–1:01:12 | «It's absolutely fine… to ask people to make a tradeoff so long as you make them aware of the trade-off in advance.» | Una renuncia dicha antes es una virtud; impuesta después, un engaño. | **Una línea junto al precio:** «No llamamos por ti ni elegimos por ti. Hablas tú, con todo delante.» Quien espera un corredor se va antes de pagar, no enfadado después (1:02:48: «expecting the Marriott, and they're pissed off»). |
| 8 | 10:35–10:52 | «When that's expressed as 16% not 56 miles… I'm suddenly… really panicking.» | El mismo dato, en otra unidad, cambia la emoción. | **Una unidad.** El plazo se da en fecha y en días («Hasta el 3 de marzo. Quedan 41 días»), nunca en porcentaje ni con barra roja. El precio, «al año», la misma unidad que su recibo. |
| 9 | 12:14–13:27 | «Find a metric that's been completely and ridiculously neglected and you double down on that thing.» | Lo que toda la categoría descuida es donde se gana. | **De qué presumimos.** Lo descuidado en seguros: que alguien te diga qué firmaste sin querer venderte nada, y que no te llamen después. «No te pedimos el teléfono» **[comprobar]**. |
| 10 | 15:40–16:24 | «There isn't even a laminated sheet of A4 paper in the car… that initial bit, which nobody seems to be measuring, is the bit that's terrible.» | El primer rato y una hoja útil valen más que el resto del servicio. | **Un detalle:** la «hoja de guantera», una página con sus teléfonos y lo que le corresponde el día que pase algo (hoy vive en `gestiones.js:86`). Va en la tarjeta del Kit con ese nombre. |
| 11 | 30:10–31:07 | «What Uber completely transformed was the experience of booking and waiting… it gave you an estimate.» | No cambió el viaje: quitó la incertidumbre de la espera. | **Un detalle:** cada cosa enviada lleva estado y siguiente paso: «Correo enviado el 3 de dic. Sin respuesta. Tu día límite: 12 de dic.» |
| 12 | 31:45–32:36 | «If you feel that progress is being made… small pieces of reward, it'll keep going.» | El avance visible sostiene el esfuerzo. | **La espera de la lectura** enseña hallazgos reales según salen: «Tapado tu DNI», «Encontrada tu fecha de vencimiento». Solo lo que de verdad ha pasado (ver descartes). |
| 13 | 41:03–41:21 | «Do you make these common mistakes in English?… piques the curiosity… destigmatized.» | «Estos» abre la curiosidad; «comunes» quita la vergüenza. | **La calculadora y un titular.** «¿Pagas más que la media?» sin enseñar la media. Y en la póliza: «No la leíste entera. Normal: son páginas de letra pequeña.» Sin culpa y sin «casi nadie», que no tiene fuente. |
| 14 | 35:07–35:30 | «You want it to sting… the sting is evidence of efficacy.» | Un poco de aspereza prueba que funciona. | **No suavizar el hallazgo.** «Aquí tu póliza te deja sin coche de sustitución», con la frase literal y la página. Y la hoja tachando sus datos a la vista: el trabajo se ve. |
| 15 | 51:05–51:55 | «Putting "member since" on the card, which cost nothing… worth billions.» | Un detalle gratis crea relación y pereza de irse. | **Un detalle en Cuenta y en cada póliza:** «Contigo desde dic. 2026» y «Renovación n.º 1». Al año siguiente, el historial es la razón de volver a pagar. |
| 16 | 33:46–34:18 | «Something that says for period pain and costs a little bit more will actually reduce your period pain more.» | Lo que lleva el nombre de tu caso vale más que lo genérico. | **Nombres.** «Kit de renovación» ya lo cumple. Las piezas se llaman por su momento: «para la llamada», «para el día del golpe», no «módulo de gestiones». |
| 17 | 19:00–19:29 | «The reason you have a swimming pool isn't to swim in it… A dishwasher… keeps them out of sight.» | La razón real de compra no es la función. | **Una línea de la tarjeta:** «Tus papeles guardados. No vuelves a pensar en el seguro hasta el año que viene.» La razón real: dejar de darle vueltas y no quedar como quien no se entera. |
| 18 | 19:41–20:24 | «Nobody will ever tell you, I would buy that product if it were more expensive. But there are plenty of documented cases.» | Bajar el precio no es la palanca; barato puede restar. | **Cómo se escribe el precio.** No se trocea («1,66 € al mes», `index.html:387`, fuera), no se rebaja y no se disculpa. Propuesta 2.5-A para Manu. |
| 19 | 20:44–21:36 | «The presence of the middle option increased by about two or 300% the number of people who subscribed to paper plus digital.» | Una opción que casi nadie elige hace evidente la otra. | **Una línea en la tarjeta familiar:** «Dos sueltos son 39,80 €.» Es aritmética, no consejo. Apartado 2.4. |
| 20 | 7:31–8:23 | «They're all making the same looking product… a chat interface… A thousand songs in your pocket.» | Lo que parece un chat no se distingue; hace falta una unidad humana. | **La herramienta entrega objetos, no conversación:** una hoja subrayada, un correo escrito, una fecha en el calendario, una nota con nombre. Marta no es la portada del producto. |
| 21 | 8:50–8:58 | «Isn't it cheaper just to reduce anxiety rather than to increase range?» | Quitar ansiedad cuesta menos que añadir prestaciones. | **Antes de una función nueva**, preguntar qué duda quita. Ninguna función se anuncia sin su miedo: «por si te dicen otra cosa mañana», no «historial de gestiones». |
| 22 | 1:35 y 1:03:51 | «Take something which is seen as a product disadvantage and turn it into a strength.» / «We're number two, so we try harder.» | Una debilidad confesada da crédito. | «Puede equivocarse. Por eso cada punto lleva la frase de tu póliza: la lees y lo compruebas» (`index.html:435`) sube de las preguntas a la sección de la póliza. |
| 23 | 45:36–46:08 | «You either test one thing or you test everything.» | Se prueba una palabra o una página entera, nunca cinco cosas. | **Cómo se mide esto.** Primera prueba: calculadora con la media oculta frente a la actual. Un cambio, una medida (`medir.js`). |
| 24 | 1:12:41–1:13:14 | «That is the single most readable form of print… they'll read the comic strips first.» | La viñeta es lo que más se lee y nadie la usa. | **«De la carta a la llamada preparada»** en tres viñetas (la carta, el apuro, la llamada con la hoja delante), sin una sola frase del guion. Para `marca-movimiento`. |
| 25 | 1:13:46 | «You're not advertising to a standing army. You're advertising to a moving parade.» | Cada mes llega gente nueva al mismo problema. | El mensaje de la carta de renovación no caduca: cada mes hay conductores a los que les acaba de llegar. No hace falta «novedad» en la portada. |

**Descartadas, y por qué**

- **Regalar los secretos** (21:55–22:58, «if you give your secrets away… you're copied much less than you'd expect»). Choca de frente con la #75, que es decisión de Manu. Se queda como objeción anotada: Sutherland cree que el método publicado da confianza y casi nadie lo copia. Lo que sí se toma: enseñar *cómo pensamos* (de qué vivimos, qué no hacemos), no el guion.
- **Cobrar un tercio de lo que ahorres** (4:41–5:42, Watt). Alinea intereses, pero un porcentaje del resultado es justo lo que decimos que no somos, promete ahorro y nos acerca a la mediación. Se toma solo la idea de alinear: «pagas tú y nadie más».
- **Avance ficticio** (32:51, Domino's; 33:16, botones placebo). No se finge nada: cada paso que se enseña ha ocurrido. Vale el principio (12), no el truco.
- **Devolver el doble** (50:43–51:00, Ogilvy y Amex). Ninguna garantía hasta que conteste el despacho. Va como propuesta 2.5-B.
- **Nurofen idéntico y más caro** (34:02). No se vende lo mismo con otro nombre a otro precio. Vale el nombre específico (16) porque el contenido sí sale de su póliza.
- **Tú declaras el valor** (6:09–6:53, Øresund), **Red Bull** (27:43), **auriculares para mayores** (1:06:47), **la paradoja del directivo** (24:43–26:39): interesantes, sin traducción honesta a Palanca hoy.

## 2. Estrategia de paquetes y precios (sin cambiar ningún precio)

**2.1 Qué se enseña antes del precio.** Tres cosas suyas, tocadas y gratis: una frase subrayada, su precio junto a la media y su día límite. Después, las piezas del Kit cerradas con su nombre. El precio llega cuando ya ha visto trabajo hecho con sus datos (idea 5: recibe, no solicita).

**2.2 Con qué se compara 19,90 €.**
- **Sí: con lo que deja de hacer** (idea 2). «Una tarde de llamadas a ciegas» frente a «la llamada preparada». No es una cifra, es una escena.
- **Sí: con su propio recibo, sin restar** (idea 8, misma unidad). «Tu seguro se paga una vez al año. Esto también.» No se pone su recibo al lado de 19,90 € ni se calcula proporción: se leería como promesa de ahorro (aviso de `revisor-frontera`, 19 dic).
- **No: con un café, una ITV o un depósito.** Trocear o comparar con caprichos lo vuelve calderilla (idea 18) y no tenemos fuente para esas cifras.
- **No: «1,66 € al mes» ni «5 céntimos al día».** Suena a suscripción y quita peso.

**2.3 Cómo se escribe.** «19,90 € al año» en la tarjeta, grande, sin tachados ni «solo». Debajo, la certeza: «Un pago. No se renueva solo.» La unidad es el vehículo y el año, las mismas de su seguro. Empresas: precio del plan y, debajo, por vehículo con la flota llena (ya está: `empresas.html:181-183`).

**2.4 Ancla, señuelo y opción por defecto.**
- **Orden en escritorio:** Lectura · Kit · Kit familiar. Destacada la del Kit, solo por tamaño. En móvil, primero el Kit, luego el familiar y la Lectura al final como «¿Solo quieres mirar?»: quien llega a precios ya ha podido subir la póliza gratis seis veces más arriba.
- **Ancla:** 49,90 € se ve al lado de 19,90 €, no escondido. No se inventa un plan caro de adorno.
- **Señuelo honrado** (idea 19): el «plan de dos» ya existe, son dos sueltos. Línea en la tarjeta familiar: «Dos sueltos son 39,80 €. Con el familiar caben hasta cinco.» Solo la cuenta; el visitante saca la conclusión.
- **Por defecto:** la pregunta «¿Hay más coches o motos en casa?» se hace una vez, antes del primer pago (decisión 3 del 19 dic). No se premarca el familiar.

**2.5 Lo gratis, para que no abarate lo de pago.**
- No es un «plan gratis» con 0 € en grande compitiendo con 19,90 €. Es **la lectura**, el primer paso de todos, con su porqué: «Leer tu póliza no cuesta nada: hasta que no la lees, no sabes si necesitas lo demás.»
- Fuera la etiqueta «Hoy 0 €» de la cabecera de precios (`index.html:369`): la cifra más grande de la sección no puede ser un cero.
- La lectura acaba enseñando el Kit ya preparado con sus datos, no un muro: «Esto ya es tuyo. Esto está listo y se abre con el Kit.»

**2.6 Señales costosas que dan confianza** (lo que a un vendedor de seguros le costaría decir):
1. «No sabemos si vas a pagar menos y no te lo prometemos.» Se queda, pegada al precio.
2. «Pagas tú y nadie más.» El precio a la vista es la prueba de independencia.
3. La frase literal de su póliza en cada punto: nos puede pillar si nos equivocamos (idea 22).
4. «No te pedimos el teléfono» **[comprobar]** y «No hablamos con tu aseguradora».
5. Ve el texto con sus datos tapados antes de enviarlo, y puede no enviarlo.
6. Lo que no hacemos, junto al botón de pagar (idea 7).

**Propuestas para Manu (cambian precio o paquete; no aplicadas)**

- **A. Probar 24 € o 29 € redondos con clientes nuevos, cuando abra el Kit.** Porqué: 19:41–20:24 y la skill `pricing` («avoid the $9 trap», redondo = serio, con céntimos = ganga). Al lado de un recibo de cientos, «19,90» puede leerse como algo menor. Riesgo: no tenemos ni un dato propio de disposición a pagar; subir a ciegas el día de apertura puede frenar las primeras compras. Si se hace, solo a nuevos y con medida.
- **B. Una garantía sencilla, cuando conteste el despacho.** Porqué: 50:43–51:00; quita el arrepentimiento. Riesgo: desliza la promesa hacia el resultado. No el «doble»: demasiado ruido para 19,90 €.
- **C. Llamar al familiar «Kit de casa».** Porqué: idea 16, nombre del caso y no de la tarifa; cubre pareja, hijos, moto. Riesgo: «familiar» ya está en cobro, condiciones y documentos.
- **D. Vender por renovación, no por año:** «19,90 € por renovación (doce meses)». Porqué: idea 2, la unidad es el trabajo que quita. Riesgo: obliga a tocar condiciones y puede sonar a pago por uso.

## 3. Cómo se presenta el producto

**3.1 Reencuadres**

| De (lo que hace) | A (lo que significa) | Idea |
|---|---|---|
| Leemos tu póliza | Dejas de renovar a ciegas | 1 |
| 18 puntos revisados | Las frases que deciden qué pasa el día que te quedas tirado | 2, 14 |
| Guion de llamada | Llamas sin apuro: lo tienes delante | 3, 5 |
| Correos ya escritos | Si prefieres no llamar, no llamas | 4 |
| Historial de gestiones | Si mañana te dicen otra cosa, lo tienes por escrito | 11, 21 |
| Aviso de vencimiento | No se te renueva sin que lo decidas tú | 8 |
| No vendemos seguros | Nadie te va a llamar para venderte nada | 7, 9 |
| Asistente con IA | Alguien que apunta mientras hablas | 20 |

**3.2 Doce microdetalles de la herramienta que justifican 19,90 € sin pedirlo**

Cada uno responde a lo que pide Manu: que cada toque devuelva lo que el conductor esperaba. Ninguno es una función nueva grande.

| # | Detalle | Principio |
|---|---|---|
| 1 | Mientras se lee la póliza, salen hallazgos reales uno a uno («Tapado tu DNI», «Encontrada tu fecha»). Nunca una rueda girando sola. | 31:45 avance; 11:34 «just put a mirror» |
| 2 | El informe abre con la cuenta: «N páginas. Lo que te afecta: esta pantalla.» | 3:05 unidad de lo que dejas de hacer |
| 3 | Tocar un subrayado abre la frase literal y la página de su PDF. Siempre, en todos los puntos. | 35:14 la prueba se nota; 15:08 la atención da importancia |
| 4 | El día límite, en fecha y en días, y un toque lo lleva a su calendario con un título que entienda dentro de un mes. | 10:35 la unidad cambia la emoción |
| 5 | Todo lo enviado lleva estado y lo siguiente: «Enviado el 3 de dic. Sin respuesta.» | 30:10 Uber quitó la incertidumbre de esperar |
| 6 | Al colgar, un recibo de la llamada: quién atendió, qué dijeron, referencia y fecha. Es lo último que ve. | 30:18 el final del viaje; 49:42 certeza |
| 7 | En cada pantalla del Kit, dos botones del mismo peso: «Llamar» y «Prefiero escribir». | 43:40 el canal pesa más que el producto |
| 8 | La «hoja de guantera»: una página para imprimir o guardar, con sus teléfonos y lo suyo. | 16:08 la hoja plastificada que nadie pone |
| 9 | «Contigo desde dic. 2026» en Cuenta y «Renovación n.º 1» en la póliza. | 51:05 «member since» |
| 10 | El candado dice lo que ya hay hecho con sus datos («Tu llamada, preparada con lo de tu póliza»), no una lista genérica. | 52:57 recibir, no solicitar |
| 11 | Cada botón dice debajo qué pasa al tocarlo, y cada acción contesta: «Copiado», «Guardado», «Deshacer». Ningún toque sin respuesta. | 49:42 sin certeza no hay acción; 41:47 lo pequeño decide |
| 12 | En el paso de pago, lo que no hacemos: «No llamamos por ti ni elegimos por ti.» | 1:00:40 la renuncia, antes |

Del 1, 2, 5 y 10 hay que comprobar en el código qué dato real existe antes de escribirlos. Pantallas y orden, para `producto` e `interfaz`.

**3.3 La calculadora**

Regla: antes de que escriba, ningún número nuestro en pantalla. Eso obliga a quitar también la etiqueta «Media en terceros ampliado 670 €» del héroe y la nota de `index.html:82`: si la media se ve arriba, esconderla abajo no sirve.

- **Antes.** Título: «¿Pagas más que la media?» · Frase: «Escribe lo que pagas al año. Te lo enseñamos junto a la media de un seguro como el tuyo.» · Campo: «Pago [    ] € al año por un [terceros ampliado]» · Botón: «Ver dónde estoy». Dos barras vacías, la suya y una gris sin cifra, con la etiqueta «La media».
- **Por qué escribe** (41:13, curiosidad; 32:20, recompensa tras el esfuerzo): la pregunta es sobre él y la respuesta está a un número de distancia. No hay registro, ni correo, ni póliza.
- **Después.** Su barra sube primero, con su cifra; la de la media sube después y se para. Texto: «Tú: 812 €. Media publicada: 670 €.» Sin diferencia calculada, sin «pagas de más», sin color de alarma.
- **La fuente.** Aparece solo aquí, en letra pequeña bajo las barras: «Media de los precios ofrecidos a quien buscaba seguro nuevo (Kelisto, julio a septiembre de 2026). Es una referencia, no tu precio.» Respuesta a la duda de Manu: mientras se enseñe la cifra, la fuente es necesaria (regla 3: ninguna cifra sin fuente), pero ya no ocupa la portada: sale con el resultado.
- **Lo siguiente, que es donde está el valor.** Una línea que abre el paso natural: «El precio es la mitad. La otra mitad es qué te cubre por ese dinero: sube tu póliza y te lo subrayamos.» Botón: «Subir mi póliza».
- **Por debajo de la media:** el mismo texto neutro y la misma línea. No se felicita: un precio bajo con la grúa limitada no es una buena noticia.
- **Sin media publicada** (todo riesgo): «De esta modalidad no hay media publicada. Tu póliza sí te la subrayamos.»
- **Guardar lo que escriben** (petición de Manu): cifra, modalidad y vencimiento no identifican a nadie, pero hay que decirlo en Privacidad y no guardar la dirección IP junto al dato. Para `servidor` y `revisor-seguridad`; decisión 4.

## 4. Lenguaje: 22 frases, de la función a lo que aporta

Vara: lo que gana, deja de temer o deja de hacer; algo que no sabría solo mirando su póliza; primera y segunda persona; concreto; sin ahorro, sin método.

| # | Dónde | Ahora | Nueva | Sostiene |
|---|---|---|---|---|
| 1 | `site/index.html:77` (la que cita Manu; igual en las tres copias de trabajo) | «Palanca lee tu póliza de coche o moto y te enseña cómo está tu precio, qué le falta y hasta qué día puedes avisar. No vende seguros.» | «Deja de renovar a ciegas. Te subrayamos las frases de tu póliza que deciden qué pasa el día que te quedas tirado, y no se te renueva sin que lo decidas tú. No vendemos seguros.» | 23:45 lo que significa |
| 2 | `site/empresas.html:133` (la equivalente en empresas; la frase de Manu no está literal en este archivo) | «Lee cada póliza con su frase exacta, te avisa de cada fecha, sigue cada parte y guarda por escrito lo hablado.» | «Ningún seguro de la flota se renueva sin que alguien lo mire, y lo que te dijo la aseguradora queda por escrito aunque cambie quien lo lleva.» | 3:05; 19:20 |
| 3 | `site/index.html:113` | «Sube tu póliza y Palanca la lee punto por punto. ¿No la tienes a mano? Escribe lo que pagas y en 20 segundos lo ves junto a la media publicada, sin cuenta.» | «¿La tienes a mano? Súbela y te la devolvemos subrayada. ¿No? Escribe lo que pagas y mira dónde estás.» | 43:40 dos caminos |
| 4 | `site/index.html:93` | «Y ahí se decide qué te cubren de verdad.» | «En esas páginas está si la grúa te lleva a tu taller o al más cercano.» | 15:08 un detalle concreto |
| 5 | `site/index.html:227` | «Qué pedir y cómo decirlo llegan con la versión completa. Durante la apertura ves qué dice tu póliza y qué significa.» | «Esto ya es tuyo. Lo que puedes pedir con ello está preparado y se abre con el Kit.» | 52:57 recibir |
| 6 | `site/index.html:277` | «Marta, la asistente automática, te sugiere la frase siguiente mientras hablas.» | «Hablas tú. Marta, la asistente automática, apunta quién te atiende y qué te dice, para que nadie te lo cambie mañana.» | 30:10; decisión del 18 dic |
| 7 | `site/index.html:312` | «Sube las ofertas que te den y Palanca las lee punto por punto al lado de lo que tienes hoy, sin ordenarlas. Eliges tú.» | «Una oferta más barata puede serlo porque quita algo. Te subrayamos cada una como tu póliza, para que veas qué. Eliges tú.» **[despacho]** | 8:50 quitar la duda |
| 8 | `site/index.html:344` | «Si no quieres renovar, tienes que avisar a tu aseguradora por escrito al menos un mes antes de que venza la póliza…» | «Tu seguro se renueva solo. Te sacamos tu último día para decidir y lo llevas en el calendario.» Nota: la ley. | 10:35 |
| 9 | `site/index.html:365` | «Lo pagas tú para que no nos pague ninguna aseguradora, y por eso nos da igual con cuál te quedes.» | «Pagas tú y nadie más. Por eso nadie te va a llamar para venderte un seguro.» **[comprobar]** | 12:21; 1:03:51 |
| 10 | `site/index.html:387` | «Sale a 1,66 € al mes. No se renueva solo.» | «Un pago al año, como tu seguro. No se renueva solo.» | 19:41; 49:42 |
| 11 | `site/index.html:390` | «La llamada preparada, con Marta» | «Llamas sin apuro: lo tuyo, delante» | 44:30 |
| 12 | `site/index.html:393` | «Gestiones y papeles, doce meses» | «Tus papeles a mano el día del golpe» | 16:08; 33:46 |
| 13 | `site/index.html:405` | «Con tres ya compensa: sueltos serían 59,70 €» | «Dos sueltos son 39,80 €. Aquí caben hasta cinco.» | 20:44; frontera: solo la cuenta |
| 14 | `site/index.html:412` | «Sabrás qué dice tu póliza, hasta qué día puedes avisar y qué pedir.» | «Vas a saber qué firmaste y vas a llegar a la renovación sin que te pille.» | 23:45 |
| 15 | `site/index.html:431` | «A nada. Palanca no da de alta ni de baja ningún seguro. Si después de leer tu póliza quieres quedarte como estás, te quedas.» | «A nada. Puedes leerla, llamar y quedarte donde estás, sabiendo lo que tienes.» | 1:00:40 |
| 16 | `site/index.html:452` | «Vale un PDF o una foto. Es gratis durante la apertura, sin tarjeta y sin comprometerte a cambiar de seguro.» | «Una foto de tu póliza vale. La subes, ves tus datos tapados y decides si sigue.» | 49:42 qué pasa después |
| 17 | `site/empresas.html:60` | «Cada póliza leída, cada vencimiento a tiempo, cada parte seguido y lo hablado con la aseguradora, por escrito.» | «Que ningún seguro de la flota se te renueve solo, con subida, porque nadie tuvo una tarde para mirarlo.» | 3:05; 19:20 |
| 18 | `site/empresas.html:78` | «Cada vencimiento de la flota en una tira de meses, y el último día para cambiar, con aviso.» | «Ves venir cada renovación con semanas de margen, no el día del cargo.» | 30:10 |
| 19 | `site/js/app/acceso.js:24` | «Costará 19,90 € al año por vehículo, o 49,90 € al año el paquete familiar para hasta cinco vehículos.» | «Tu llamada ya está preparada con lo de tu póliza. Se abre con el Kit: 19,90 € al año, un pago que no se renueva solo.» **[comprobar]** | 52:57; 49:42 |
| 20 | `site/js/app/acceso.js:16` | «Tus ofertas, una junto a otra» / «…lo ves al lado de lo que tienes hoy, punto por punto.» | «Cada oferta, sin letra pequeña» / «Te subrayamos cada oferta que te hagan como hicimos con tu póliza. Sin ordenarlas: eliges tú.» **[despacho]** (además «junto a» está vetado) | 8:50 |
| 21 | `site/js/app/marta.js:23` | «Hola, soy Marta. Ya he leído tu póliza. Dime qué necesitas, escrito o dictado: te lo preparo aquí o te llevo a su pantalla.» | «Hola, soy Marta. Ya tengo tu póliza subrayada. Pregúntame qué te cubre si te pasa algo, o dime qué tienes que hacer hoy y te lo dejo listo.» | 7:45 no un chat en blanco |
| 22 | `site/js/app/gestiones.js:86` | «Lo que necesitas tener a mano el día que pase algo: teléfonos, datos de tu póliza, fechas y documentos.» | «El día del golpe no vas a buscar la póliza. Aquí tienes el teléfono de la grúa y lo que te corresponde.» | 16:08 |

Se quedan como están, porque ya cumplen: `gestiones.js:66` («Si mañana te dicen otra cosa, aquí lo tienes»), `index.html:231` («Mejor saberlo hoy que en el arcén») y `acceso.js:14` («para que no llames a ciegas»).

## 5. Las tarjetas de precio, reescritas

Sobre la sección, en vez de «19,90 € al año» como título: **«Lo que cuesta no ir a ciegas»**. Frase: «Pagas tú y nadie más. Por eso no te vendemos ningún seguro.»

**Tarjeta 1 · La lectura**
- Precio: «No cuesta nada» (sin «0 €» en cifra grande). Nota de precio: «Durante la apertura. Sin tarjeta.»
- Línea de valor: «Para saber qué firmaste.»
- Lista: «Las frases que te dejan fuera, subrayadas» · «Tu precio junto a la media» · «Tu último día para decidir, en tu calendario»
- Botón: «Subir mi póliza» · Nota: «Ves tus datos tapados antes de enviarla.»

**Tarjeta 2 · Kit de renovación** (destacada por tamaño, sin etiqueta)
- Precio: «19,90 € al año» · Debajo: «Un coche o una moto. Un pago, como tu seguro. No se renueva solo.»
- Línea de valor: «Para llamar sin apuro y que no te renueven sin mirarlo.»
- Lista: «Tu llamada preparada con lo de tu póliza» · «¿Prefieres no llamar? Los correos, ya escritos» · «Lo que te digan, apuntado con nombre y fecha» · «Cada oferta, subrayada como tu póliza» **[despacho]** · «Tus papeles a mano el día del golpe»
- Botón: «Apuntarme al Kit» · Nota: «Hoy no pagas nada. Te escribimos el día que abra.»
- Bajo la nota, en pequeño: «No llamamos por ti ni elegimos por ti. Hablas tú, con todo delante.»

**Tarjeta 3 · Kit familiar**
- Precio: «49,90 € al año» · Debajo: «Hasta cinco coches o motos de casa, en una cuenta.»
- Línea de valor: «Para que no se renueve solo ninguno.»
- Lista: «El Kit entero en cada vehículo» · «Todos los días límite, en un calendario» **[comprobar]** · «Dos sueltos son 39,80 €. Aquí caben hasta cinco.»
- Botón: «Apuntarme al Kit familiar» · Nota: «Hoy no pagas nada.»

Bajo las tres: «No sabemos si vas a pagar menos y no te lo prometemos. Vas a saber qué firmaste y vas a llegar a tu renovación preparado.» · «Precios con IVA incluido. El Kit es para pólizas a tu nombre.»

**La frase única que justifica los 19,90 €:**
> «La renovación de tu seguro la decide una llamada que te da apuro hacer. Por 19,90 € al año llegas a ella con tu póliza subrayada, todo delante y alguien apuntando.»

Versión corta, para el botón o el candado: «19,90 € al año por no volver a llamar a ciegas.»

## 6. Decisiones para Manu

1. **La frase de los 19,90 €.** ¿Vale «La renovación de tu seguro la decide una llamada que te da apuro hacer…» como frase central del precio y del candado?
2. **La media, fuera del héroe.** Para que la calculadora funcione como pides, la etiqueta «670 €» sale también del coche de la portada. La fuente (Kelisto) se queda, pequeña y solo junto al resultado. ¿Sí?
3. **Lo gratis sin «0 €».** La lectura pasa a ser el primer paso («No cuesta nada») y deja de ser un plan con un cero grande. En móvil va la última. ¿Sí?
4. **Guardar lo que escriben en la calculadora.** Se puede, sin identificar a nadie, pero hay que añadir una línea en Privacidad. ¿Lo encargamos a `servidor`?

Aparte, sin prisa: las propuestas A a D del apartado 2 (probar un precio redondo más alto, garantía, «Kit de casa», precio por renovación).

## 7. Qué cambió por cada skill

| Skill | Qué cambió |
|---|---|
| `pricing` | Sin ella habría propuesto «menos que un café al mes». Sale el veto a trocear el precio, la unidad «vehículo y año» igual que la del seguro, la propuesta A (probar redondo y más alto, solo a nuevos) y la advertencia de que no hay dato propio de disposición a pagar. |
| `offers` | La ecuación de valor ordenó la tarjeta del Kit: primero el esfuerzo que quita (el apuro), después las piezas. Y dejó fuera la pila de «valorado en» y la urgencia inventada: la única fecha es la suya. |
| `marketing-psychology` | Usada para explicar, no para apretar: efecto del precio cero (por qué el «0 €» grande abarata lo demás), señuelo (dos sueltos), confesión de un defecto. Descartó el contador y el color de alarma en la calculadora. |
| `copywriting` | Las tres preguntas (¿se ve?, ¿se puede comprobar?, ¿lo firmaría un competidor?) tumbaron seis frases del primer borrador y marcaron los **[comprobar]**. Quitó «casi nadie», «muchos» y «40 páginas» por no tener fuente. |
| `pricing-page` | Orden en móvil (Kit primero, lectura al final), una sola tarjeta destacada, botones con el mismo verbo, y la nota de qué pasa después bajo cada botón. Su plantilla pide garantía y ahorro anual: no aplican (frontera y pago único). |

No comprobado: ninguna frase se ha visto en pantalla ni medido; los **[comprobar]** están sin mirar en el código (páginas del PDF, llamada ya generada sin Kit, calendario común del familiar, que no se pide teléfono en ninguna pantalla de particulares).
