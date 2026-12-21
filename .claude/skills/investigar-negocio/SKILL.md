---
name: investigar-negocio
description: Método de la agencia para investigar a fondo un negocio cliente antes de su mockup o su web - web actual, ficha de Google y reseñas, redes, directorios, prensa y competidores - y dejarlo en un dossier con fuentes. Úsala al empezar cualquier cliente.
---

# Investigar un negocio

El objetivo es que nadie tenga que inventar nada después. Todo dato lleva su fuente.

## 1. La web actual (con `/capturar-web-actual`)

Inventario completo de páginas, capturas a 1440 y 390 px, textos originales en Markdown, imágenes y logos descargados (solo para uso en su propia web), formularios, teléfonos, correos, horarios, direcciones, precios y cualquier herramienta (presupuestos, reservas, chat).

## 2. Google

- Ficha de Google Business: nombre exacto, categoría, dirección, zona de servicio, horario, teléfono, web, fotos, preguntas y respuestas, nota media y número de reseñas.
- Reseñas: con la API oficial de Google Places (Place Details, campo `reviews`, devuelve hasta 5) o con el widget oficial. Si hace falta el histórico completo, se pide al cliente acceso a su ficha (Google Business Profile API) o se propone una herramienta externa (ver `docs/faltantes.md`). No se raspa Google Maps a mano.
- Guarda en `resenas.json`: autor, nota, fecha, texto, idioma, enlace. Nunca se editan.
- Búsquedas: «<nombre>», «<servicio> <ciudad>» (¿dónde sale?), noticias, BOE/BORME si es sociedad (nombre legal, fecha de constitución).

## 3. El resto de su presencia

Instagram, Facebook, LinkedIn, TikTok, YouTube; portales del sector (por ejemplo, directorios de instaladores, Habitissimo, Doctoralia, TripAdvisor); certificaciones o asociaciones que declare (se verifican en la web del organismo); fabricantes con los que trabaja (solo si lo dice el propio cliente).

## 4. Competidores

Los 5 que salen por encima en «<servicio> <ciudad>»: qué prometen, precios publicados, herramientas (presupuesto, chat, reservas), lo que hacen bien y lo que no. Sirve para la estrategia, nunca para copiar textos.

## 5. Las palabras de sus clientes

De las reseñas y de las preguntas de la ficha: las 10 dudas y los 10 elogios más repetidos, con la frase literal. Es el material principal de `estrategia` y `textos`.

## Formato del dossier (`investigacion/dossier.md`)

1. Ficha: nombre comercial y legal, actividad, zona, años en activo (con fuente), contacto.
2. Qué vende: servicios y productos con sus precios si los publica.
3. Prueba disponible: nota y número de reseñas, certificaciones verificadas, obras o casos con fotos propias.
4. Lo que dicen sus clientes: dudas y elogios literales.
5. Su web hoy: lo que funciona, lo que falla (velocidad, móvil, mensaje, conversión), con capturas.
6. Competidores: tabla.
7. Lo que no se ha encontrado: va también a `pendientes.md`.

Cada línea del dossier remite a `fuentes.md` (URL y fecha de consulta).
