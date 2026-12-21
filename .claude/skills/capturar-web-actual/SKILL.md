---
name: capturar-web-actual
description: Recorre la web actual de un cliente entera, hace inventario de todas sus páginas, captura cada una a pantalla completa en móvil y escritorio y guarda sus textos originales e imágenes. Úsala dentro de la investigación de un cliente o antes de un rediseño.
---

# Capturar la web actual

## Pasos

1. **Inventario de URLs.** Lee `/sitemap.xml` y `/robots.txt`; si no hay sitemap, rastrea los enlaces internos desde la portada (mismo dominio, sin parámetros de seguimiento) hasta agotar. Guarda `investigacion/paginas.csv` con URL, título, H1, estado HTTP y si está enlazada desde el menú.
2. **Capturas.** Para cada URL, captura completa a 1440×900 y 390×844 con Playwright (skill `/playwright-cli` o `/stitched-full-page-capture` si la página usa scroll con animación). Espera a que carguen las imágenes perezosas desplazándote hasta el final antes de capturar. Nombre: `capturas/<slug>-1440.jpg` y `-390.jpg`.
3. **Textos.** Extrae el texto visible de cada página a `textos-originales/<slug>.md`, conservando títulos, listas, tablas, precios y preguntas frecuentes. Anota las imágenes con su texto alternativo.
4. **Recursos.** Descarga logo (mejor SVG), favicon, fotos propias y documentos (catálogos, PDF). Solo se usarán en la web del propio cliente.
5. **Técnica.** Para cada página: Lighthouse móvil (rendimiento, accesibilidad, SEO), peso, CMS detectado, etiquetas de medición, formulario y a dónde envía, datos estructurados, título y descripción.
6. **Lo que ya intentó hacer.** Herramientas o secciones a medio hacer (por ejemplo, un presupuestador que no funciona): se documentan con captura, porque suelen ser lo que el cliente quiere de verdad.

## Comandos útiles

```bash
npx playwright screenshot --full-page --viewport-size=1440,900 https://ejemplo.es capturas/portada-1440.jpg
npx playwright screenshot --full-page --device="iPhone 13" https://ejemplo.es capturas/portada-390.jpg
npx lighthouse https://ejemplo.es --only-categories=performance,accessibility,seo --form-factor=mobile --output=json --output-path=investigacion/lighthouse-portada.json
```

## Entrega

`paginas.csv`, `capturas/`, `textos-originales/`, `recursos/`, `tecnica.md`. Cada página del inventario debe tener destino en la web nueva (`calidad` lo comprueba).
