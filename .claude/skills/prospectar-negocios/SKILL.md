---
name: prospectar-negocios
description: Saca cada semana una lista de negocios candidatos de un nicho y una zona con la API oficial de Google Places, analiza su web actual y los puntúa de 0 a 100 para que Adrián elija a quién contactar. Úsala para preparar la semana de ventas.
---

# Prospectar negocios

Necesita una clave de Google Places API (ver `docs/faltantes.md`). No se raspa Google Maps.

## Pasos

1. **Búsqueda**: Places API (New) `places:searchText` con «<nicho> en <ciudad>» y paginación, campos mínimos (nombre, dirección, teléfono, web, nota, número de reseñas, tipo). Se respetan los términos de Google: los datos se guardan solo lo necesario para contactar.
2. **Filtro**: nota ≥ 4,3, más de 50 reseñas, con web propia (o sin web: lista aparte), no franquicias de cadena.
3. **Análisis de la web**: Lighthouse móvil, año aproximado del diseño (pie de página, tecnología), si tiene presupuesto en línea, reservas, WhatsApp, HTTPS, velocidad.
4. **Puntuación**: 40 % oportunidad (web mala o vieja), 30 % capacidad de pago (reseñas, categoría de ticket alto), 20 % encaje con el nicho, 10 % facilidad de contacto. Tipo de empresa: si es sociedad (SL/SA), se marca, porque cambia cómo se le puede llamar.
5. **Entrega**: tabla `prospeccion/<aaaa-ss>.csv` y su resumen en Supabase (`candidatos`), con los 30 mejores y una línea por cada uno: «qué le falta a su web» con un dato medido.

## Límites

Antes de llamar: número 400, Lista Robinson y reglas del plan de negocio. Ningún dato personal de autónomos se usa para llamadas sin base legal validada por el abogado.
