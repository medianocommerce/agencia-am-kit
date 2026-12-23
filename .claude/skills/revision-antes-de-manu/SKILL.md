---
name: revision-antes-de-manu
description: Puerta de control antes de enseñar a Manu cualquier web o cambio visible - comprobadores automáticos, revisor de móvil, crítica de gusto y repaso una a una de sus críticas anteriores. Úsala siempre antes de una validación, de republicar un enlace y de preparar la copia para el cliente.
---

# Revisión antes de Manu

Manu no es el control de calidad. Si encuentra algo que esta lista cubre, ha fallado la lista.

## 1. Comprobadores

```
python3 herramientas/qa-criticas.py <web/public> --abrir "<botón del asistente>"
python3 herramientas/qa-maquetacion.py <web/public>
```

- **FALLO**: se arregla. No se justifica.
- **MIRAR**: se abre la captura y se decide. «Se ve en el ordenador y no en el móvil» es siempre un fallo salvo que en el móvil haya otra cosa mejor en su sitio; si es así, márcalo con `data-solo-escritorio` y di por qué.
- Mientras corriges, repite solo las páginas que fallaron (`--paginas`). Al final, una pasada entera.

## 2. Con los ojos

Capturas de **todas** las páginas a 1440 y 390 px, miradas enteras y a tamaño real. No vale con la portada. En cada una:

1. Tapa el logo. ¿Se sabe de quién es?
2. ¿Está al nivel de la portada, o aquí se acabó el esfuerzo?
3. ¿Qué parte parece una plantilla? Se cambia.
4. ¿Hay algo plano, vacío, apretado o que casi alinea?
5. ¿Cuál es la única cosa que se pulsa?

## 3. Usándola

En móvil y ordenador: pedir un precio con varios servicios, escribir al asistente con el teclado abierto, mandar el formulario mal y bien, abrir y cerrar el menú, bajar deprisa, volver atrás, girar el teléfono. Con «reducir movimiento» y con red lenta.

## 4. Revisores que no la hicieron

A la vez: `revisor-movil`, `direccion-de-arte`, `revisor-frontera` y `revisor-seguridad`. Después `calidad` junta los informes. Reciben la carpeta y `docs/proceso/criticas-de-manu.md`, no tu opinión. Para un retoque pequeño basta el revisor de lo que se ha tocado.

## 5. Las críticas, una a una

`informes/criticas-<fecha>.md`: tabla con las críticas de `criticas-de-manu.md`, «cumple» o «no cumple» y la captura o la salida que lo demuestra. Una fila sin prueba cuenta como «no cumple».

## Se enseña cuando

- Los dos comprobadores dan `FALLOS: 0`.
- Ninguna nota de arte baja de 8.
- La tabla de críticas está completa y en verde.
- Está escrito lo que no se ha podido comprobar. Un móvil de verdad casi nunca se puede: dilo y pide a Manu que lo mire en el suyo.

Máximo dos rondas. Si no llega, no se maquilla: se avisa y se replantea.
