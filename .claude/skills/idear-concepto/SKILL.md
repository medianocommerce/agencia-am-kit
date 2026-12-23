---
name: idear-concepto
description: Inventa el concepto 3D y de movimiento propio de un negocio antes de diseñar nada - qué objeto protagoniza la web, en qué se transforma, qué toca el visitante y con qué técnica se hace. Úsala en toda web o demo nueva después de estrategia.md y antes de prueba-de-estilo, aunque sea una demo rápida, y cuando Manu diga que una web es plana, corriente o «un 2».
---

# Idear el concepto

Manu puntuó nuestras demos con un 2, InSol con un 4 o 5, Palanca con un 6 o 7 y sus referencias con un 8,5 o 9. La diferencia no era de herramientas: ninguna de nuestras skills obligaba a tener una idea antes de producir. Esta sí. Cuesta cero créditos.

Sale un archivo: `direccion/concepto.md`. Sin él no se genera ni se programa nada.

## 1. Escuchar al que va a pagar (el cliente del cliente)

Responde con hechos de la investigación, reseñas reales o búsquedas. Una línea cada una:

- **Qué desea** antes de entrar por la puerta y **qué teme**. El miedo suele dar el mejor capítulo: en la peluquería, que te corten de más («Dos dedos son dos dedos»).
- **Qué quiere probar** antes de pagar. Eso es lo que tocará en la web.
- **Qué se siente** en el mejor momento del servicio: tacto, sonido, peso, luz, temperatura.
- **Qué hace la persona del oficio con las manos.** Verbos: peinar, cortar, izar, amasar, pulir, abrir.

## 2. Inventario del oficio

Haz cinco listas de al menos seis cosas: **herramientas**, **materia** con la que trabaja, **gestos**, **instrumentos de medida** (regla, termómetro, cuentarrevoluciones) y **formas del logo o del nombre**. Mira fotos y vídeos del oficio, no webs del sector.

La materia suele ganar a la herramienta: el pelo da más de sí que la tijera, la masa más que el horno.

## 3. Buscar la cadena de transformación

El protagonista tiene que poder ser **la misma cosa en cinco estados** sin un corte. Escríbelo como una cadena:

- Peluquería: melena que hace de letra, se tiñe, se ondula, se trenza, se corta, crece, se recoge.
- Viga (referencia): la I del logo es una carga, la carga un camión, el camión abre sus puertas y dentro está la obra.
- Transporte (referencia): contenedor, camión, carretera que separa los textos, barco visto desde arriba.

Si la cadena se rompe y hace falta «y ahora otra cosa», cambia de protagonista.

## 4. Tres conceptos que no se parezcan

Escribe tres. Cada uno sale de un punto de partida distinto: **la materia**, **el recorrido de la persona**, **el instrumento o el nombre**. Para cada uno:

1. **Frase**: «La página entera es ___ y bajar es ___.»
2. **Primer segundo**: qué se ve antes de bajar y dónde está el nombre.
3. **Cadena**: de cinco a siete estados, con el mensaje de negocio de cada uno en siete palabras o menos.
4. **Qué toca** el visitante y qué le importa de eso.
5. **Cómo coloca el contenido**: el objeto divide columnas, sostiene la lista, abre un hueco entre letras o se aparta.
6. **Instrumento de avance** sacado del oficio.
7. **Final**: el objeto acaba en la llamada a la acción.
8. **Técnica** (tabla del punto 6) y coste.

Apunta aparte el primer concepto que se te ocurrió. Suele ser el que haría cualquiera: solo vale si gana a los otros con la nota delante.

## 5. Puntuar y elegir

De 0 a 2 en cada uno. Por debajo de 13 de 16 no se sigue; un cero en cualquiera de los cuatro primeros elimina.

| | Pregunta |
| --- | --- |
| Solo suyo | ¿Deja de tener sentido si pongo el nombre de un competidor de otro oficio? |
| Se entiende mudo | Sin textos, ¿se sabe a qué se dedica? |
| Dura toda la página | ¿El protagonista sigue en la última pantalla, o se acaba en la portada? |
| Se toca | ¿Hay algo que el cliente final quiera manipular de verdad? |
| Coloca el contenido | ¿Los textos existen gracias al objeto, o van encima? |
| Letra y objeto | ¿Se tapan, se atraviesan o se completan? |
| Se puede hacer bien | ¿La técnica elegida da calidad de estudio en móvil? |
| Nuevo en casa | ¿Difiere en al menos cuatro de los seis ejes de cualquier web del registro? |

**Los seis ejes del registro** (`docs/inspiracion/registro-de-conceptos.md`): protagonista, técnica, movimiento de cámara, composición, color y letra. Se añade una línea por web entregada.

El concepto ganador lo critica `direccion-de-arte` en una llamada nueva antes de producirlo.

## 6. Elegir la técnica

| Si el concepto pide | Técnica | Coste | Empieza por |
| --- | --- | --- | --- |
| Girar, tocar o cambiar algo en directo | 3D en tiempo real | 0 créditos | `/threejs-skill-router`, ejemplo `demos/peluqueria-raiz/` |
| Un objeto sencillo y limpio (herramienta, envase, mueble) | Blender de Higgsfield y luego tiempo real | 0 créditos | `/blender-higgsfield` |
| Materia: pelo, tela, humo, agua, granos | Programada en la tarjeta gráfica | 0 créditos | `demos/peluqueria-raiz/melena.js`, `/3d-cloth-material` |
| Un producto real que se ve de cerca por todos lados (coche, joya) | Modelo comprado con licencia comercial | Preguntar a Manu | Nunca vídeo por ángulos: la carrocería cambia entre clips |
| Un viaje fotográfico en una sola toma, sin tocar nada | Película atada al scroll | Créditos, aprobados antes | `/historia-con-scroll`, `.claude/skills/scroll-world/SKILL.md` |
| Profundidad con pocas piezas | Recortes por capas | Pocos créditos | `/project-depth-mapped-layers` |
| Recorrer el local de verdad | Nube de puntos (gaussian splatting) | Vídeo del local | `docs/inspiracion/biblioteca-3d.md`, sin probar en casa |

Dos avisos que ya hemos pagado:

- **Si el visitante debe mover la cámara, el vídeo no vale.** Fue el fallo de GT Corsa.
- **Barato no es peor.** La demo de la peluquería costó cero créditos y la primera crítica independiente la puso por encima de Palanca.

## 7. Continuidad: lo que hace que no baje después de la portada

- Un solo lienzo fijo para toda la página y **un solo número** (el avance del scroll) del que sale todo. Todo se puede desandar.
- Cada acto cambia **tres cosas**: encuadre, color de fondo y estado del objeto. Si solo cambia el texto, sobra.
- Al menos un cambio de escala fuerte: un plano muy cerca y uno lejos.
- El cambio de acto lo hace el propio objeto o su herramienta (el peine arrastra el color de la página), no un fundido.
- La última pantalla recoge lo que la persona ha elegido.

## 8. Qué lleva concepto.md

Los tres conceptos, la tabla de notas, el elegido con su cadena capítulo a capítulo (estado, encuadre, color, frase, interacción), la técnica con su coste, y qué se verá con «reducir movimiento», sin 3D y en un móvil de 390 px.

Para arrancar, la matriz por sectores y las fichas de técnica están en `docs/inspiracion/biblioteca-3d.md`. Son puntos de partida: copiar una casilla tal cual suspende en «nuevo en casa».
