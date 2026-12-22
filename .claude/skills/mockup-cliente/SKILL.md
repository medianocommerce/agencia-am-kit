---
name: mockup-cliente
description: Flujo de la agencia para crear el mockup o la web completa de un cliente a partir de su investigación - estructura, plan visual, construcción, revisión y entrega en una dirección privada - con el listón de diseño de la agencia y sin AI slop. Úsala para cualquier demo o web de cliente.
---

# Mockup y web de cliente

Esta skill es la construcción de las páginas dentro de `/proceso-web`. Si no hay una validación de dirección de Manu en `progreso.md`, para y empieza por ahí.

La demo de venta se construye siempre al nivel de la web Completa de 5.000 € (3D, asistente de IA, presupuestador y SEO), para poder quitar piezas en la negociación. Un mockup rápido de prospección es la portada y una página de servicio. Un mockup funcional completo es la web entera navegable, con formularios y herramientas en modo demo, lista para conectar a la nube y al dominio.

## Entradas obligatorias

`investigacion/` completa, `estrategia.md`, `textos/` y el plan de `direccion-de-arte`. Si falta alguno, se para y se hace primero.

## Pasos

1. **Plan visual** (`direccion-de-arte` con `/frontend-design`): concepto en una frase, paleta desde la identidad del cliente, dos tipos de letra, escala de 5 tamaños, la cosa memorable de cada sección, 3 referencias de `docs/inspiracion/` o de 21st `find` (técnica, no marca).
2. **Estructura**: todas las páginas del inventario de la web actual tienen destino; se añaden las que pide `estrategia.md` (servicio por zona, presupuesto, casos, preguntas).
3. **Construcción** (`interfaz`, `marca-movimiento`, `desarrollo`): Astro o HTML estático, CSS propio con variables, sin plantillas de terceros. Imágenes reales del cliente primero; las de Higgsfield con coste aprobado.
4. **Herramientas**: presupuestador (`/presupuestador-instantaneo`) y asistente (`/asistente-ia-web`) si se pidieron, en modo demo.
5. **Pendientes**: legal y datos que faltan con `/pendientes-del-cliente`, visibles en la demo como avisos discretos en las páginas afectadas y en una página `/pendientes` privada para Manu.
6. **Revisión** con `/revision-antes-de-manu`. Máximo dos rondas.
7. **Entrega**: enlace privado para Manu y, tras su sí, la copia protegida con `/preparar-maqueta-cliente`. Se borra a los 30 días si no hay venta.

## Señales de slop que devuelven el trabajo

Héroe con degradado violeta o azul eléctrico; tarjetas iguales con icono de línea y «Step 01»; titulares de plantilla («Transformamos tu…»); cifras que cuentan solas; testimonios con caras de stock; emojis como iconos; sombras difusas en todo; tres columnas de ventajas con iconos; secciones que repiten el mismo molde. Lista completa en `docs/liston-de-calidad.md`, sección C.

## Lo que debe tener siempre

Teléfono y WhatsApp tocables en móvil; la acción principal visible en la primera pantalla; prueba real (reseñas, obras) antes del primer formulario; zona de servicio clara; «qué pasa después» bajo cada botón; carga en menos de 2 s en 4G.
