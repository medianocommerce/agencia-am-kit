---
name: pendientes-del-cliente
description: Registro y señalización de todo lo que debe aportar el cliente - textos legales, datos fiscales, tarifas, fotos, accesos, permisos - para que la agencia nunca redacte textos legales ni invente datos. Úsala en cada mockup y web, y antes de cada entrega.
---

# Pendientes del cliente

## Siempre pendientes del cliente (la agencia no los redacta)

| Pendiente | Por qué | Quién lo suele hacer |
|---|---|---|
| Aviso legal (datos del titular: razón social, NIF, domicilio, registro) | LSSI-CE, art. 10 | Su asesor o abogado |
| Política de privacidad | RGPD | Su asesor, abogado o un proveedor especializado |
| Política de cookies y configuración del banner | LSSI-CE, art. 22.2 y guía de la AEPD | Ídem; nosotros configuramos el bloqueo técnico |
| Condiciones de venta o de servicio, devoluciones, desistimiento (si vende o reserva online) | Ley de consumidores | Su abogado |
| Texto de la casilla de privacidad de cada formulario | RGPD | Ídem |
| Declaración de accesibilidad (si le aplica la Ley 11/2023) | Ley 11/2023 | Ídem |

## Pendientes de datos

Tarifas y fórmula del presupuestador; servicios y precios que quiere publicar; zona de servicio; horarios; fotos propias de obras, equipo y local (con permiso de las personas que salgan); certificaciones con número; años en activo; marcas con las que trabaja y si puede nombrarlas; accesos al dominio, DNS, ficha de Google y web actual; correo que recibe los avisos.

## Cómo se señalan en la web

- Página legal: título real y el bloque `PENDIENTE DEL CLIENTE: aquí va su <aviso legal>. La agencia no redacta textos legales.` con estilo discreto.
- Dato que falta: texto de ejemplo entre corchetes y subrayado punteado, por ejemplo `[Años en activo: pendiente]`, con `data-pendiente="anos"`.
- Página privada `/pendientes` (no enlazada, `noindex`) con la lista completa para Manu y Adrián.

## Formato de `pendientes.md`

| # | Qué | Dónde se usa | Bloquea el lanzamiento | Estado |
| --- | --- | --- | --- | --- |
| 1 | Aviso legal | /aviso-legal | Sí | Pendiente |

Antes de cada entrega, `calidad` comprueba que todo `data-pendiente` de la web está en la tabla y al revés.
