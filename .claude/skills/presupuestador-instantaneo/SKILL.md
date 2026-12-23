---
name: presupuestador-instantaneo
description: Diseña y construye una herramienta de presupuesto instantáneo en la web de un cliente (instalaciones, reformas, clínicas, servicios) - preguntas, fórmula, rango de precio, captura del contacto y aviso de estimación - con modo demo y lista de datos que debe dar el cliente. Úsala cuando un cliente quiera dar precio al momento en vez de un formulario.
---

# Presupuestador instantáneo

Sustituye «déjanos tus datos y te llamamos» por «tu precio orientativo ahora, y te llamamos para confirmarlo». Es una de las herramientas que más justifican el paquete Crecimiento.

## Diseño

1. **Variables que mueven el precio** (las da el cliente; mientras tanto, estimaciones de mercado señaladas). Ejemplo para fotovoltaica: tipo de vivienda, consumo o factura mensual, orientación y tipo de tejado, superficie útil, provincia, batería sí o no, punto de recarga sí o no.
2. **Fórmula** en un archivo de configuración (`tarifas.json`), nunca escrita en el código: precio base, precio por unidad (kWp, m², hora), extras, mínimos, multiplicador por zona, IVA. Manu y el cliente la cambian sin tocar nada más.
3. **Resultado como rango**, no como cifra cerrada: «entre 5.900 y 7.200 €». Si aplica, ahorro o retorno estimado con su supuesto escrito al lado («con un precio de 0,18 €/kWh»).
4. **Siguiente paso**: «Te confirmamos el precio tras ver tu tejado. Te llamamos en menos de 24 h» y el formulario mínimo (nombre, teléfono o correo, código postal, casilla de privacidad).
5. **Aviso fijo** junto al precio: «Precio orientativo, sin compromiso. El presupuesto definitivo se da tras la visita técnica». El texto exacto lo valida el cliente.

## Que dé gusto usarlo

Manu rechazó la primera versión de InSol («really unaesthetic and unappealing») y aprobó esta forma:

- **Varios servicios a la vez**, en tarjetas con su dibujo, y el precio los suma sin cobrar dos veces lo que comparten.
- Reguladores con más y menos para metros, factura o personas; botones para vivienda y zona. Ningún desplegable y ninguna frase con huecos.
- Un resguardo que acompaña y desglosa. En el móvil, una pastilla al pie mientras se elige.
- Cabe entera a 320 px y se maneja con el pulgar.

## Construcción

- Interfaz: todo a la vista y corregible en cualquier orden. Opciones grandes y con significado («Tejado de teja inclinado», no «Tipo A»). Se puede volver y cambiar sin perder respuestas.
- Cálculo en el navegador (instantáneo) a partir de `tarifas.json`. El mismo cálculo se repite en el Worker al guardar, para que no se pueda manipular.
- Guardado: Worker de Cloudflare → tabla `presupuestos` en Supabase (respuestas, rango, contacto, origen, fecha) → aviso por Resend al cliente desde `mail.<dominio>` y copia al visitante.
- Modo demo: sin nube, guarda en `localStorage` y muestra «Demo: en la web real, aquí llega un aviso a <cliente>».
- Medición: evento por paso para ver dónde se cae la gente.

## Lo que se apunta en `pendientes.md`

Tarifas reales y márgenes; qué casos no presupuesta (por ejemplo, naves o comunidades); ayudas o subvenciones que quiera mencionar y su texto exacto; a quién llegan los avisos; plazo de respuesta que se compromete a cumplir; texto de privacidad del formulario.

## Lo que nunca hace

Prometer un precio cerrado, calcular subvenciones como si fueran seguras, ni pedir datos que no se usan.
