# Portada que avanza con el scroll

Motor sacado de la web de InSol. Cómo se usa, paso a paso, en la skill `/historia-con-scroll`.

- `historia.js` y `historia.css`: no se tocan por cliente; los colores y la letra van en variables de la página.
- `guion.json`: paradas, clips y duración. El mismo contenido va en la página, en `<script type="application/json" class="hist-guion">`, y lo lee `herramientas/fotogramas.py`.
- `ejemplo.html`: página mínima. No trae imágenes: hay que generarlas o copiar las de un cliente.
- Con `"clip": null` el tramo es un fundido entre dos imágenes. Así se enseña la portada en la validación 2, antes de pagar los clips.
