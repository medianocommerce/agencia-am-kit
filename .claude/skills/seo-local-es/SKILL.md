---
name: seo-local-es
description: SEO local para negocios en España - estructura de URLs, páginas por servicio y zona, títulos, datos estructurados LocalBusiness, ficha de Google Business, redirecciones 301 desde la web antigua, Search Console y Bing. Úsala al estructurar, escribir o lanzar la web de un cliente y en el mantenimiento.
---

# SEO local en España

## Estructura

- Una página por servicio (`/instalacion-placas-solares/`) y, si hay demanda real, por servicio y zona principal (`/placas-solares-valencia/`), con contenido propio: obras en esa zona, preguntas locales, plazos. Nada de páginas puerta copiadas cambiando la ciudad.
- URLs en minúsculas, con guiones, sin fechas ni parámetros. Barra final consistente.
- Migas de pan y enlaces internos desde cada servicio a sus casos y a presupuesto.

## En cada página

- `<title>` de 50 a 60 caracteres: servicio + zona + marca. Meta descripción de 140 a 155 con el beneficio y la llamada a la acción.
- Un solo H1. Imágenes con nombre de archivo y texto alternativo descriptivo, en AVIF o WebP.
- Datos estructurados JSON-LD: `LocalBusiness` (o el subtipo exacto, por ejemplo `HVACBusiness`, `Electrician`, `Dentist`) con nombre, dirección, teléfono, horario, zona (`areaServed`), `sameAs` con sus redes; `Service` por servicio; `FAQPage` solo con preguntas visibles; `BreadcrumbList`. Las reseñas solo como enlace a Google, no como `AggregateRating` propio (Google no lo muestra para reseñas de la propia web sobre sí misma).
- Nombre, dirección y teléfono idénticos en la web, la ficha de Google y los directorios.

## Ficha de Google Business

Categoría principal y secundarias exactas, zona de servicio, horario, servicios con descripción, fotos reales, enlace a la web con UTM (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`), respuesta a todas las reseñas y publicaciones periódicas (plan Crece y Motor). La edita el cliente o nos da acceso de gestor.

## Lanzamiento

1. Mapa de URLs antiguas → nuevas con redirección 301 (todas, incluidas imágenes y PDF enlazados desde fuera). Se comprueba con un rastreo de la web antigua.
2. `sitemap.xml` y `robots.txt` (sin bloquear CSS ni JS). La web de pruebas con `noindex`.
3. Search Console verificada por DNS (propiedad de dominio), sitemap enviado, inspección y petición de indexación de portada y servicios. Bing Webmaster Tools (puede importar desde Search Console).
4. A los 7 y 30 días: cobertura, errores 404 y consultas que entran.

## Contenido recurrente

Un artículo por pregunta real de sus clientes, con la respuesta en las dos primeras frases, ejemplo local y enlace a su servicio. El cliente lo aprueba antes de publicar. Usa `/ai-seo` para que los asistentes de IA también lo citen.
