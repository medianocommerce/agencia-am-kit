---
name: prueba-de-estilo
description: Hace la lámina de estilo de un cliente (idea visual, tipografía gratuita, paleta con un solo acento, tres imágenes de muestra y su versión en móvil) para que Manu valide la dirección antes de gastar créditos o maquetar. Úsala después de estrategia.md y antes de cualquier diseño, y cuando Manu rechace un estilo.
---

# Prueba de estilo

InSol pasó por tres estilos enteros antes de gustar: casa fotorrealista («parece IA»), maqueta de estudio («plastilina») y plano técnico («nos gusta»). Esta lámina existe para que ese camino cueste tres imágenes y no tres portadas.

## 1. Pensar

El concepto ya viene decidido en `direccion/concepto.md` (`/idear-concepto`). Si no existe, para y hazlo antes: la lámina viste una idea, no la sustituye.

Con `estrategia.md`, la lista de piezas de marca y las referencias de Manu delante:

- **Idea en una frase** que solo valga para este negocio. Prueba: cambia el nombre por el de un competidor; si sigue valiendo, no es idea.
- **De dónde sale.** De su oficio (sus herramientas, sus planos, sus materiales, su local), no de una moda ni de la web del cliente anterior.
- **Tono.** Serio por defecto. Si el negocio pide humor o ternura, se defiende por escrito.
- **Marca elevada.** Qué se conserva del logo y los colores, y qué pieza suya se convierte en recurso de toda la web.

Lee `docs/liston-de-calidad.md` (secciones B y C) y `docs/proceso/criticas-de-manu.md`. Busca de tres a cinco referencias en 21st y `docs/inspiracion/`: técnica y nivel, nunca marca.

## 2. Elegir

- **Letra**: titulares con carácter y texto cómodo. Licencia libre comprobada en la fuente (OFL o similar), alojada en la web y apuntada en `direccion.md` con su enlace. Fuera las que lista `qa-criticas.py` como gastadas o rechazadas. Compón el titular real del cliente, no un abecedario.
- **Color**: fondo, tinta y **un** acento que solo se usa en lo que se pulsa. Contraste comprobado.
- **Imagen**: tres muestras con el estilo definitivo: el protagonista de la portada, un detalle y un servicio. Las dos últimas, con la primera como referencia. Si el fondo es liso, el color exacto del papel y la izquierda vacía.

Nada de foto realista generada como protagonista. Todo lo dibujado se rotula como ilustración.

## 3. Componer la lámina

Una página HTML en `clientes/<cliente>/direccion/`, no una presentación: la primera pantalla de verdad a 1440 y a 390 px, un trozo de página de servicio, un botón con sus estados y la tarjeta de precio. Que se vea cómo continúa el estilo **después** de la portada, que es donde se cayó InSol.

## 4. Criticarla antes de enseñarla

La mira `direccion-de-arte`, que no la ha hecho. Si algo baja de 8, se rehace. Pregunta final: ¿la miraría alguien que pasa por detrás?

## 5. Pedir la validación

Un mensaje con la lámina, la idea en una frase, el mensaje de la web en cinco líneas y los créditos previstos por partida con el tope. **Una propuesta defendida**, no tres para elegir. Si dudas de una sola cosa (la letra, el tono), enseña esa con dos opciones y di cuál prefieres.

Si dice que no: copia su frase, cambia solo lo que rechaza y vuelve a enseñar. A la segunda negativa, se replantea la idea, no el acabado.

## Entrega

`direccion/lamina.html`, `direccion/direccion.md` (idea, letra con licencia, colores con su papel, recurso de marca, reglas de imagen, lo que está prohibido en esta web) y los originales de las imágenes con su prompt.
