---
name: lanzamiento-web
description: Lista paso a paso para publicar la web de un cliente con la infraestructura estándar de la agencia - Cloudflare, dominio a nombre del cliente, subdominios staging, mail y news, SPF, DKIM y DMARC, seguridad, analítica sin cookies, redirecciones y alta en buscadores. Úsala solo tras el sí de Manu.
---

# Lanzamiento de una web

## 0. Antes

- Ensayo hecho y cómo volver atrás escrito en `informes/lanzamiento-<fecha>.md`. `qa-criticas.py` con `FALLOS: 0` sobre lo que se va a publicar: detecta los estilos y scripts sin huella de versión, que dejan al visitante con la web vieja.
- Sí de Manu escrito en `progreso.md`. Segundo pago cobrado. `calidad` con veredicto «cerrada».
- Dominio registrado a nombre del cliente. Si está en otro registrador, solo se cambian los servidores DNS a Cloudflare (no hace falta transferirlo).
- Inventario de los registros DNS actuales (sobre todo MX y TXT del correo): se copian todos antes de cambiar nada.

## 1. Cloudflare

- Zona creada, registros copiados, DNSSEC activo, registro CAA para el emisor del certificado.
- Web desplegada con `wrangler deploy` (static assets) en `<dominio>` y `www` (uno redirige al otro con 301).
- `staging.<dominio>` con Cloudflare Access (correo del cliente y de la agencia) y cabecera `X-Robots-Tag: noindex`.
- SSL completo (estricto), HSTS, «Always Use HTTPS», WAF con reglas gestionadas, Bot Fight Mode, Turnstile en formularios.
- Cabeceras en `_headers`: `Content-Security-Policy`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- Cloudflare Web Analytics (sin cookies). GA4 solo si el cliente lo pide, con Consent Mode v2 y banner.

## 2. Correo

| Subdominio | Uso | Registros |
| --- | --- | --- |
| `<dominio>` | Buzones del equipo (Workspace o 365 del cliente) | MX, SPF y DKIM de su proveedor |
| `mail.<dominio>` | Avisos de formularios, presupuestos, altas (Resend) | SPF, DKIM y MX de retorno que da Resend |
| `news.<dominio>` | Newsletters y marketing (Brevo o Resend Broadcasts) | Los de esa herramienta, baja en un clic |

- DMARC en cada uno: empieza con `v=DMARC1; p=none; rua=mailto:dmarc@<dominio>` y pasa a `p=quarantine` tras 4 semanas sin fallos.
- Prueba: correo de prueba a Gmail y Outlook, cabeceras con SPF, DKIM y DMARC en «pass».

## 3. Datos

Supabase en región UE, RLS en todas las tablas, avisos de seguridad a cero, copia diaria exportada a R2. Secretos con `wrangler secret put`.

## 4. Buscadores

Redirecciones 301 de todas las URLs antiguas, sitemap, Search Console por DNS, Bing, ficha de Google actualizada con la nueva web (ver `/seo-local-es`).

## 5. Después

- Monitorización de disponibilidad cada minuto y aviso de caducidad de certificado y dominio.
- Correo al cliente con lo hecho, accesos y lo que queda pendiente de su parte.
- `informes/lanzamiento-<fecha>.md` con las pruebas de cada paso.
