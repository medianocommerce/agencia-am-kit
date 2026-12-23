---
name: leer-grabacion-web
description: Convierte el vídeo que graba Manu de la web actual de un cliente en láminas, textos e inventario completo de páginas. Úsala al recibir una grabación de pantalla de una web, o para decirle a Manu qué tiene que grabar.
---

# Leer la grabación de la web actual

Rastrear una web con un programa se deja cosas: menús desplegables, galerías, calculadoras, textos que aparecen al bajar. La grabación manda; el rastreo la completa.

## Qué se le pide a Manu

Mensaje para copiar:

> Graba la pantalla recorriendo su web entera y súbela aquí. En Windows: tecla Windows + Alt + R para empezar y parar. Pasa despacio, un segundo quieto en cada trozo.
> 1. Portada, de arriba abajo.
> 2. Cada opción del menú y cada servicio, de arriba abajo.
> 3. Abre galerías, desplegables y ventanas. Entra en formularios y calculadoras, sin enviar nada.
> 4. Pasa el ratón por encima de lo que parezca moverse.
> 5. Con el móvil, solo la portada y el menú.

## Pasos

1. Copia el vídeo a tu disco y ejecuta `python3 herramientas/leer-grabacion.py <video> clientes/<cliente>/investigacion/grabacion`. Si salen muy pocas pantallas, baja `--umbral`; si un tramo va deprisa, `--cada 0.5`.
2. Mira **todas** las láminas, en orden. Rellena en `indice.csv` qué página es cada pantalla y qué hay.
3. Abre a tamaño completo los fotogramas con texto, precios, sellos o herramientas, y copia lo que dicen.
4. Cruza con `/capturar-web-actual`: cada página del vídeo tiene que estar en `paginas.csv` y al revés. Lo que solo está en un sitio se investiga.
5. Saca tres listas al dossier: **frases propias del negocio** (lemas, palabras que repite, cómo saluda), **lo que intentó hacer y no le funciona** (suele ser lo que de verdad quiere) y **piezas de su marca** (formas del logo, colores, sellos).

## Está bien cuando

- El número de páginas del inventario coincide con las del menú que se ve en el vídeo.
- Ninguna pantalla del índice queda sin página.
- Las frases propias están copiadas letra a letra, con su minuto.

Si no hay grabación, se sigue con el rastreo y se dice en el dossier qué puede faltar. No se inventa.
