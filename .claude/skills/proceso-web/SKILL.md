---
name: proceso-web
description: Lleva la web de un cliente de principio a fin con el proceso estándar de la agencia - fases, qué agente y qué skill actúa en cada paso, las cinco validaciones de Manu, listas de comprobación y presupuesto de créditos. Úsala siempre que Manu pida una web, una demo o una maqueta para un cliente, y para retomar una a medias.
---

# Proceso de una web

El proceso entero está en `docs/proceso/PROCESO.md` (el mismo contenido que el mapa visual). Las críticas que no se pueden repetir, en `docs/proceso/criticas-de-manu.md`. Lee los dos antes de empezar.

Lo dirige la sesión principal, no un agente: ella lanza a los agentes, comprueba lo que entregan y habla con Manu. Un agente no lanza a otros.

## Al empezar

1. Crea `clientes/<cliente>/` y `progreso.md` con la tabla de abajo. Si ya existe, léelo y sigue donde se quedó.
2. Pide a Manu, en un solo mensaje, las dos cosas que solo puede dar él: **la grabación de la web actual** (con la lista de `/leer-grabacion-web`) y **dos o tres referencias**. No esperes parado: empieza la investigación con lo que haya.
3. Di qué viene después y cuándo volverá a hacer falta.

## Las cinco validaciones

No se pasa de una sin el sí de Manu. Cada una se pide con el enlace o las imágenes delante, una recomendación y como mucho cinco preguntas de sí o no.

| | Qué valida | Qué queda prohibido hasta el sí |
| --- | --- | --- |
| 1 Dirección | Lámina de estilo, mensaje y créditos (`/prueba-de-estilo`) | Generar la historia, maquetar páginas |
| 2 Portada en fijo | La historia navegable con imágenes fijas (`/historia-con-scroll`) | Generar clips |
| 3 Web entera | La web comprobada (`/revision-antes-de-manu`) | Preparar la copia para el cliente |
| 4 Enviar | La maqueta protegida, en su dirección (`/preparar-maqueta-cliente`) | Que Adrián la envíe |
| 5 Publicar | El informe del ensayo (`/lanzamiento-web`) | Tocar el dominio real |

Mientras espera, la sesión adelanta solo lo que no se tira si dice que no: investigación, textos, formularios, SEO, herramienta de precio sin estilo.

**Si Manu dice que no**, se vuelve al paso que indica `PROCESO.md`, no más atrás. Su frase se copia literal en `docs/proceso/criticas-de-manu.md` con la regla que evita repetirla y, si se puede medir, con una comprobación nueva en `herramientas/qa-criticas.py`.

## Presupuesto

- Créditos de Higgsfield: se aprueban una vez, en la validación 1, con un tope de **180 por web**. Dentro del tope no se vuelve a preguntar. Si va a pasarse, se para y se pide.
- Cada generación se apunta en `progreso.md` con lo que costó. Antes de un lote, `estimate_*_cost` y saldo.
- Modelos: diseño, textos y construcción con Fable, como pidió Manu para las demos; comprobaciones y revisiones de lista, con los que traen los agentes.
- Los agentes que no dependen entre sí se lanzan juntos (investigación y presencia; textos, precio y SEO). Cada uno recibe rutas de archivo, no copias de texto.
- No se carga una skill «por si acaso»: las de cada paso son las que nombra `PROCESO.md`.

## Cada web es distinta

Lo que se repite es el método, nunca el aspecto. El plano técnico es de InSol. Para otro negocio se parte de su oficio, su logo y su gente, y la lámina tiene que decir por qué ese estilo es suyo. Si se parece a la del cliente anterior, no vale.

Tampoco es obligatorio que la historia sea un dibujo: puede ser su producto real, un material, un recorrido o 3D en tiempo real (`experiencia-3d`). Sí es obligatorio que haya algo que el visitante cuente a otra persona.

## Avisar

Manu no debe preguntar cómo va. Se le escribe al empezar, en cada validación, cuando hay algo que ver aunque esté a medias, y si algo se atasca. El resto va en `progreso.md` y en la lista del hilo.

## `progreso.md`

```
# <Cliente>
Paquete: Completa (demo) · Tope de créditos: 180 · Gastados: 0
| Paso | Estado | Prueba | Fecha |
| --- | --- | --- | --- |
| investigacion | hecho | investigacion/dossier.md | 22 dic |
| v1 | esperando a Manu | direccion/lamina.html | |
```

Los pasos llevan el identificador de `docs/proceso/proceso.json`. Un paso está hecho cuando su lista está comprobada y su entrega existe, no cuando alguien dice que lo ha hecho.

## Al acabar

Repasa con Manu qué se ha aprendido: críticas nuevas, piezas que merecen ir a `plantillas/` y coste real frente al tope. Actualiza `proceso.json` y ejecuta `python3 herramientas/proceso.py`.
