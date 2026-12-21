---
name: asistente-ia-web
description: Añade a la web de un cliente un asistente de IA con Claude que responde preguntas con la información del negocio y puede lanzar el presupuestador o pedir una llamada, con límites, coste controlado y modo demo. Úsala cuando la web lleve chat o asistente.
---

# Asistente de IA en la web

## Arquitectura

- Navegador → Worker de Cloudflare (`/api/asistente`) → API de Claude. La clave vive solo como secreto del Worker (`wrangler secret put ANTHROPIC_API_KEY`).
- Modelo configurable en `asistente.config.json`. Por coste, un modelo pequeño (familia Haiku) para responder y uno mayor solo si hace falta. Comprueba los modelos y precios vigentes con la skill `claude-api` antes de fijarlo.
- Conocimiento: `conocimiento.md` generado desde `textos/`, `investigacion/dossier.md` (solo lo público) y las preguntas frecuentes. Va en el prompt de sistema con caché.
- Herramientas que puede usar el modelo: `calcular_presupuesto` (llama a la misma fórmula de `tarifas.json`), `pedir_llamada` (crea un contacto en Supabase y avisa por Resend), `abrir_pagina` (devuelve un enlace interno).

## Reglas del asistente (van en su prompt)

- Se presenta como asistente automático de <negocio>.
- Responde solo con la información del conocimiento. Si no lo sabe: «No lo sé seguro; ¿quieres que te llamen?».
- No da consejo legal, fiscal, médico ni sobre subvenciones concretas; no promete precios cerrados ni plazos.
- Castellano de España, frases cortas, tono del negocio.
- No pide más datos de los necesarios y enlaza la política de privacidad del cliente antes de pedir el teléfono.

## Límites y seguridad

Límite por IP (por ejemplo 20 mensajes al día) con KV o Durable Objects; tope de tokens por respuesta; tope de gasto mensual vigilado; Turnstile antes del primer mensaje; registro de conversaciones solo si el cliente lo pide y lo dice su política de privacidad.

## Modo demo

Sin clave, el Worker responde con un conjunto de respuestas de ejemplo y lo dice («Modo demo»). Con la clave de la agencia y un tope bajo, se puede enseñar en vivo en la discovery.

## Lo que se apunta en `pendientes.md`

Preguntas frecuentes reales del cliente, qué temas no debe tocar, a quién pasa las llamadas y en qué horario, y si quiere guardar las conversaciones (afecta a su texto de privacidad).
