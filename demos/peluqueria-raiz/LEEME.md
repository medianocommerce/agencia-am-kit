# Raíz, peluquería inventada

Demo de concepto (23 dic 2026). La página entera es una melena y bajar es ir de la raíz a las puntas. Cero créditos.

- `index.html`, `estilo.css`: contenido y maquetación.
- `web.js`: el avance del scroll decide encuadre, color, forma y corte. Para otra marca se cambian `TINTES`, `ESTILOS` y `SERVICIOS`.
- `melena.js`: el pelo. Mechas guía en JavaScript, pelos en la tarjeta gráfica.
- `fuente3d/salon.glb`: tijera y peine hechos en el Blender de Higgsfield; `salon.js` es lo mismo incrustado.
- `vendor/three.min.js`: Three.js 0.188 (MIT) recortado con esbuild desde `entrada.js`.
- Letras: Funnel Display y Funnel Sans (OFL).

Verla: `python3 -m http.server` en esta carpeta. `?sin3d` enseña la versión sin 3D. Para revisar un instante sin bucle: `?parado` y en la consola `__raiz.ver(3.4)`.

Precios y negocio son inventados. No probada con tarjeta gráfica ni en un móvil real.
