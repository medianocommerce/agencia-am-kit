---
name: crm-agencia
description: CRM de la agencia en Supabase (candidatos, clientes, proyectos, pendientes, horas, facturas) - cómo se crea, cómo lo usan los agentes y qué consultas responden a las preguntas de cada lunes. Úsala al registrar un candidato, un cliente, una fase o unas horas.
---

# CRM de la agencia

Esquema en `herramientas/crm-esquema.sql`. Se aplica una vez como migración en un proyecto de Supabase propio de la agencia (región UE), separado de los proyectos de los clientes.

## Quién escribe qué

| Tabla | La escribe | Cuándo |
| --- | --- | --- |
| `candidatos` | `prospector` | Cada semana |
| `clientes`, `proyectos` | `ventas` (Adrián confirma) | Al firmar |
| `pendientes` | `investigacion`, `revisor-frontera` | Durante el proyecto; espejo de `pendientes.md` |
| `horas` | quien hace un cambio del plan | Al terminarlo |
| `facturas` | `administracion` (Manu confirma) | Al emitir y al cobrar |

## Consultas de los lunes

- Embudo: `select estado, count(*) from candidatos where semana = '<aaaa-ss>' group by estado;`
- Ingresos recurrentes: `select sum(cuota_eur) from proyectos where fase in ('publicado','mantenimiento');`
- Permanencias que acaban: `select * from proyectos where fin_permanencia < current_date + 60;`
- Horas por encima del plan: suma de `horas.minutos` del mes por proyecto frente a lo incluido (Cuidado 30, Crece 120, Motor 240).

## Reglas

Datos personales mínimos; nada de datos de los clientes de nuestros clientes en esta base. Los cambios de esquema, siempre como migración nueva.
