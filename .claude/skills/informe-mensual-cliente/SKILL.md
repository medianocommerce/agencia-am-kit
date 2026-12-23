---
name: informe-mensual-cliente
description: Informe mensual para cada cliente con plan (visitas, contactos y presupuestos recibidos, búsquedas y posiciones, cambios hechos, horas usadas, siguiente mes), con datos de Cloudflare, Search Console y Supabase. Úsala el primer día laborable de cada mes.
---

# Informe mensual del cliente

## Datos

| Dato | De dónde |
| --- | --- |
| Visitas, páginas más vistas, origen | Cloudflare Web Analytics (API GraphQL de Cloudflare) |
| Búsquedas, clics, posición media, páginas nuevas indexadas | Search Console del cliente (acceso de la cuenta de la agencia) |
| Clics y apariciones en las respuestas de IA de Google (AI Overviews y AI Mode) | Search Console, informe de rendimiento de IA generativa (con clics desde el 1 dic 2026) |
| Contactos, presupuestos y conversaciones del asistente | Supabase del cliente (`presupuestos`, `contactos`) |
| Cambios hechos y horas | CRM de la agencia (`horas`) |
| Reseñas nuevas en Google | Ficha de Google (acceso de gestor) |

## Formato (una página)

1. La cifra del mes que más le importa (contactos y presupuestos), frente al mes anterior.
2. De dónde vinieron y qué buscaban.
   - Una línea con los clics desde la IA de Google, frente al mes anterior. Ya están incluidos en el total de Google: nunca se suman ni se presentan como visitas extra.
   - Google no enseña las búsquedas de IA una a una, solo grupos, y puede que no salgan en todas las webs. Si falta el dato, se dice «aún sin datos», no se estima.
   - En webs que ya existían, se anota la cifra del mes anterior al lanzamiento, si la hay, para poder comparar.
3. Lo que hicimos (cambios, artículos, publicaciones).
4. Lo que proponemos el mes que viene, con una sola prueba si es plan Motor.
5. Horas del plan usadas.

Sin jerga, sin capturas de paneles. Las cifras, tal cual: si bajan, se dice y se explica.
