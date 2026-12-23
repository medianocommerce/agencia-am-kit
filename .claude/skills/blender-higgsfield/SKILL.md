---
name: blender-higgsfield
description: Modela piezas 3D propias en el Blender en la nube de Higgsfield, sin gastar créditos, y las lleva a la web en GLB. Úsala cuando un concepto necesite una herramienta, un envase, un mueble o una pieza limpia en 3D real y no haya modelo con licencia.
---

# Blender de Higgsfield

Es un Blender 5.2 en la nube al que se le mandan guiones de Python. Montar la escena y sacar imágenes no consumió créditos el 23 dic 2026 (saldo igual antes y después: 948,75). Compruébalo con `balance` la primera vez de cada mes.

## Pasos

1. `get_memory` y luego `get_preset_instructions` con `/3d-jutsu`: manda sobre lo de aquí si ha cambiado.
2. `scene_builder_3d_create_project`. El nombre del proyecto no lleva datos del cliente.
3. `scene_builder_3d_run_python` con el guion. Reglas que ahorran vueltas:
   - Medidas en unidades sencillas y **origen en el punto de giro** (el tornillo de la tijera, la bisagra de la puerta).
   - Un objeto padre por pieza y **un nombre por cada parte que se va a mover** (`mitadA`, `mitadB`).
   - Bisel en todas las aristas y sombreado suave: sin bisel parece de plástico barato.
   - Materiales con nombre y simples. El acabado final se pone en la web.
4. Saca una imagen de prueba (960×720, 24 muestras, unos 7 segundos) y **mírala**.
5. `scene_builder_3d_get_glb` y descarga. El eje Z de Blender es el Y en la web.
6. En la web: `getObjectByName`, material nuevo y luz de estudio. Ejemplo: `demos/peluqueria-raiz/web.js`, función `montar`.

## Límites comprobados

- Va muy bien para herramientas y objetos geométricos. No para un coche concreto, una persona ni tela con detalle.
- El catálogo de piezas es de pocos polígonos, estilo videojuego. No sirve para un primer plano.
- No deja subir modelos propios.
- `view_settings.look = 'AgX - High Contrast'` da error: usa `'High Contrast'` o no lo toques.
- El Blender por GPU («Blender Studio») es otro servicio y se paga por segundo: pregunta antes.
- Una página publicada para gente de fuera puede no servir archivos `.glb`: se incrusta en un `.js`, como en la demo.
