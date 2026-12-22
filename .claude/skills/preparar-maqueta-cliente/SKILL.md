---
name: preparar-maqueta-cliente
description: Prepara, sube y actualiza la versión protegida de una web para enseñársela al cliente antes de la reunión (etiqueta de maqueta, caducidad, oculta a Google, sin rastro de herramientas, en Cloudflare Pages). Úsala tras el sí de Manu a la web entera y cada vez que haya que actualizar una maqueta ya enviada.
---

# Maqueta para el cliente

Nada sale hacia el cliente sin el sí de Manu. El correo lo envía Adrián.

## 1. Preparar

La web necesita saber que es una maqueta: con `<html data-maqueta>` el asistente usa respuestas preparadas y los formularios avisan de que no envían.

```
python3 herramientas/preparar-maqueta.py <copia local>/public --cliente "<Cliente>" --caduca <AAAA-MM-DD> \
        --salida /tmp/<cliente>-maqueta --papel "#…" --tinta "#…"
python3 herramientas/qa-criticas.py /tmp/<cliente>-maqueta --maqueta --sin-traza "<cuenta de Cloudflare>"
```

- La caducidad, dos semanas después de la reunión. Se dice en el correo.
- Desde una copia en tu disco, no desde `/mnt/project-files`: esa carpeta añade a las imágenes un sello con el nombre de la herramienta y el comprobador lo detecta. Si una imagen del cliente ya lo trae, se baja otra vez de su web.
- El zip se guarda en `clientes/<cliente>/entrega/`.

## 2. Subir

Siempre a **Cloudflare Pages**, proyecto `<cliente>-maqueta`. Los Workers llevan el nombre de la cuenta en la dirección y no caducan en el servidor.

- **Primera vez**: el botón «Create application» ya no ofrece Pages. Enlace directo: `https://dash.cloudflare.com/?to=/:account/pages/new/upload`.
- **Actualizar**: en el mismo proyecto, «Create a new deployment» y «Production». Nunca un proyecto nuevo: el cliente perdería el enlace.
- **Si Claude tiene acceso** (token de Pages guardado en los ajustes del entorno, nunca en el chat): `npx wrangler pages deploy /tmp/<cliente>-maqueta --project-name <cliente>-maqueta --branch main`.

## 3. Comprobar en la dirección pública

Etiqueta en todas las páginas, cabecera `x-robots-tag: noindex`, la herramienta de precio y el asistente funcionan, sin errores en ordenador ni móvil, y se ve la versión nueva y no la anterior. Que Manu la abra una vez en su móvil.

## 4. Lo que hay que decir

- A Manu: el código de una web publicada siempre se puede copiar desde el navegador; esto lo dificulta, no lo impide.
- Al cliente, en el correo: los precios son de ejemplo, el asistente lleva respuestas preparadas, los formularios no envían, los dibujos son ilustraciones y qué falta de su parte.
- Si preguntan cómo se ha hecho, se dice la verdad. No se afirma nada falso.

## 5. Después

Pasada la reunión, o si dicen que no, se comprueba que ha caducado y se borra el proyecto a los 30 días.
