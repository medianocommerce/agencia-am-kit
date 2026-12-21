# Lo mínimo que tiene que hacer Manu

21 dic 2026. Todo lo demás está hecho en el kit. Precios aproximados: confírmalos al contratar. Ninguna clave va en el chat: se guarda como secreto (Cloudflare `wrangler secret put` o Supabase).

## Ya, para la demo de InSol (unos 20 minutos)

| # | Qué | Enlace y cómo | Suscripción |
| --- | --- | --- | --- |
| 1 | Repositorio privado del kit | Crea en https://github.com/new un repositorio vacío y privado llamado `agencia-am-kit` (o una organización de la agencia en https://github.com/organizations/plan, gratis). Añádelo al proyecto en Ajustes del proyecto > Recursos. Claude lo sube entero | Gratis |
| 2 | Clave de la API de Claude para el asistente de las webs | https://console.anthropic.com/settings/keys > Create Key, una por cliente. En https://console.anthropic.com/settings/limits pon un tope de gasto mensual (p. ej. 20 €). Guárdala tú como secreto del Worker | Por uso; un asistente de pyme suele costar pocos euros al mes |
| 3 | ElevenLabs (voz del vídeo de la demo) | https://elevenlabs.io/app/settings/api-keys > crear clave; guárdala en `.env` del kit | Starter, unos 5 $/mes (incluye uso comercial) |
| 4 | Ordenador (5 min) | Descomprime `kit-agencia-am.zip` fuera de OneDrive (p. ej. `C:\agencia`), ábrelo en Claude Code y ejecuta: `/plugin install security-guidance@claude-plugins-official`, `/plugin install pr-review-toolkit@claude-plugins-official`, `/plugin install hookify@claude-plugins-official` y, en la terminal, `npx skills add remotion-dev/skills` | Gratis |

## En enero, para prospectar y hacer SEO con datos

| # | Qué | Enlace y cómo | Suscripción |
| --- | --- | --- | --- |
| 5 | Google Places API | https://console.cloud.google.com/apis/library/places.googleapis.com > Habilitar > Credenciales > Crear clave y restringirla a Places API. Necesita cuenta de facturación de Google Cloud | Cuota gratuita mensual; pago por uso por encima |
| 6 | DataForSEO (volumen de búsqueda en España) | https://app.dataforseo.com/register; la clave se guarda en `.env` (la usa `/seo-dataforseo`) | Pago por uso, depósito mínimo 50 $ |
| 7 | Apify (reseñas y redes públicas del negocio) | https://console.apify.com/sign-up > Settings > Integrations > API token | Plan gratis para empezar; de pago si se queda corto |
| 8 | Conector de Notion (resúmenes de llamadas de Adrián) | Ajustes de Claude > Conectores > Notion (tarjeta en el hilo) | Gratis |

## Cuando firme el primer cliente

| # | Qué | Enlace y cómo | Suscripción |
| --- | --- | --- | --- |
| 9 | Resend (correo `mail.` de los clientes) | https://resend.com/signup; un dominio por cliente | Pro, 20 $/mes |
| 10 | Brevo (newsletters `news.`) | https://www.brevo.com | Gratis para empezar |
| 11 | Stripe (cobros) | https://dashboard.stripe.com/register y termina de conectar el conector de Stripe (tarjeta en el hilo) | Por transacción |
| 12 | Docuseal (firma del contrato) | https://www.docuseal.com | Versión gratuita |

## Fuera de la pantalla (Manu y Adrián)

- Contratar un número con prefijo 400 para las llamadas comerciales (obligatorio desde el 17 oct 2026) y consultar al abogado antes de seguir llamando.
- Adrián: pedir a cada cliente acceso de gestor a su ficha de Google Business en cuanto firme.

Ya conectado y no hace falta tocarlo: Cloudflare (conector nuevo), Higgsfield, 21st, Supabase, Gmail y Drive.
