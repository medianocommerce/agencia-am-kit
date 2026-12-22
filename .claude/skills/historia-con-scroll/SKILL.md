---
name: historia-con-scroll
description: Construye la portada que cuenta la empresa con el scroll - guion, imágenes clave y clips con Higgsfield, y el motor propio de la agencia probado en InSol - primero en imágenes fijas para validar y después en movimiento. Úsala tras la validación de la dirección de una web de cliente.
---

# Historia con scroll

Una sola toma continua: un protagonista que avanza, se abre o se transforma mientras se baja. Logo y menú siempre arriba. Debajo, toda la información con el mismo lenguaje.

Motor, estilos y ejemplo: `plantillas/historia-con-scroll/`. No se toca el motor por cliente; cambian el guion, las imágenes y los textos. Si la idea pide girar el objeto o que reaccione al ratón, no es esta skill: es 3D en tiempo real (`/threejs-skill-router`).

## 1. Guion

De cinco a siete paradas, una idea por parada: quién viene, cada servicio importante, qué pasa después. En `historia/guion.md`, por parada: qué se ve, titular de siete palabras o menos, dos frases, enlace. Prueba: tapa los textos; ¿se entiende a qué se dedica?

El orden técnico va en `guion.json` (paradas, tramos y dónde está el sujeto en cada imagen).

## 2. Imágenes clave

- Higgsfield `nano_banana_3`, 2k, 16:9 (0,75 créditos en diciembre de 2026: comprueba el precio antes).
- La primera se clava. Todas las demás la llevan como referencia: mismo objeto, misma luz, mismo encuadre.
- Fondo liso del color exacto del papel y tercio izquierdo vacío: ahí va el texto y ahí mide el programa el color.
- Mira cada una a tamaño completo: piezas que cambian de sitio, ventanas que aparecen, texto inventado. Se rehace la que falle.

## 3. Montaje en fijo: la validación 2

En `guion.json` pon todos los tramos con `"clip": null`: el motor hace fundidos entre imágenes.

```
python3 herramientas/fotogramas.py historia/guion.json historia/claves web/public/assets/historia
```

Monta la portada de verdad, con sus textos, su letra y su cabecera. Capturas a 1920, 1280, 820, 390 y 320 px en cada parada. Entonces se enseña a Manu. **Ni un clip antes de su sí**: es donde se va el dinero.

## 4. Clips

- `kling3_0` en modo pro, 5 s, sin sonido, con imagen inicial y final (8,75 créditos en diciembre de 2026).
- Uno de prueba primero, el más difícil. Si sale limpio, el resto a la vez.
- Un clip vale en los dos sentidos (`"rev": true`): volver atrás no cuesta.
- Descarta el que invente piezas a mitad de camino. Mira una hoja con doce fotogramas de cada uno.

```
python3 herramientas/fotogramas.py historia/guion.json historia/claves web/public/assets/historia --clips historia/clips
```

## 5. Dibujos de servicio que se trazan solos

Imagen final cuadrada con la clave 0 como referencia, y un clip que va del papel en blanco a esa imagen. Después `python3 herramientas/trazos.py <clips> <finales> web/public/assets/img/dibujos "#papel"`. Con «reducir movimiento» se enseña la imagen fija.

## Está bien cuando

- No hay salto entre parada y tramo, ni borde visible entre imagen y página.
- El texto nunca pisa el dibujo, tampoco a 1280×640 ni en un móvil bajo.
- Con «reducir movimiento» la historia sigue (en Windows mucha gente lo tiene puesto sin saberlo). Sin JavaScript se ven cartel y capítulos.
- Bajar deprisa no deja huecos en blanco y el bucle se para cuando no hay scroll.
- El primer pintado no espera a los fotogramas.
- Pone «Dibujo ilustrativo» a la vista.
