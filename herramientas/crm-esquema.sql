-- CRM de la agencia en Supabase (región UE). Aplicar como migración en el proyecto de la agencia, nunca en el de un cliente.
-- RLS activo en todas las tablas: solo el rol service_role (agentes desde el servidor) y los socios autenticados leen y escriben.

create table if not exists candidatos (
  id uuid primary key default gen_random_uuid(),
  semana text not null,                 -- 2026-52
  nombre text not null,
  nicho text, ciudad text, web text, telefono text,
  es_sociedad boolean,                  -- SL/SA: cambia cómo se le puede llamar
  nota_google numeric, num_resenas int,
  puntuacion int check (puntuacion between 0 and 100),
  que_le_falta text,                    -- con un dato medido
  estado text not null default 'nuevo' check (estado in ('nuevo','mockup','contactado','discovery','propuesta','ganado','perdido','descartado')),
  creado timestamptz not null default now()
);

create table if not exists clientes (
  id uuid primary key default gen_random_uuid(),
  candidato_id uuid references candidatos(id),
  nombre_comercial text not null, razon_social text, nif text,
  contacto_nombre text, contacto_correo text, contacto_telefono text,
  canal_preferido text check (canal_preferido in ('correo','whatsapp','telefono')),
  dominio text, carpeta text,           -- clientes/<carpeta>/
  creado timestamptz not null default now()
);

create table if not exists proyectos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references clientes(id) on delete cascade,
  paquete text not null check (paquete in ('web-3d','web-3d-ia','completa','a-medida')),
  precio_eur numeric not null,
  plan_mensual text check (plan_mensual in ('cuidado','crece','motor','suscripcion')),
  cuota_eur numeric,
  fase text not null default 'demo' check (fase in ('demo','firmado','investigacion','diseno','revision-1','revision-2','qa','aprobado-manu','publicado','mantenimiento','baja')),
  fecha_firma date, fecha_publicacion date, fin_permanencia date,
  creado timestamptz not null default now()
);

create table if not exists pendientes (
  id uuid primary key default gen_random_uuid(),
  proyecto_id uuid not null references proyectos(id) on delete cascade,
  que text not null, donde text, bloquea_lanzamiento boolean not null default false,
  estado text not null default 'pendiente' check (estado in ('pendiente','recibido','no-aplica')),
  creado timestamptz not null default now()
);

create table if not exists horas (
  id uuid primary key default gen_random_uuid(),
  proyecto_id uuid not null references proyectos(id) on delete cascade,
  fecha date not null default current_date, minutos int not null check (minutos > 0),
  descripcion text not null, dentro_del_plan boolean not null default true
);

create table if not exists facturas (
  id uuid primary key default gen_random_uuid(),
  proyecto_id uuid not null references proyectos(id) on delete cascade,
  concepto text not null, importe_eur numeric not null,
  emitida date, vence date, pagada date,
  estado text not null default 'borrador' check (estado in ('borrador','emitida','pagada','impagada','anulada'))
);

do $$ declare t text; begin
  foreach t in array array['candidatos','clientes','proyectos','pendientes','horas','facturas'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists socios_%1$s on %1$I', t);
    execute format('create policy socios_%1$s on %1$I for all to authenticated using (auth.jwt() ->> ''email'' = any (string_to_array(current_setting(''app.socios'', true), '',''))) with check (auth.jwt() ->> ''email'' = any (string_to_array(current_setting(''app.socios'', true), '','')))', t);
  end loop;
end $$;
-- Después: alter database postgres set app.socios = 'correo-manu,correo-adrian';  (lo ejecuta Manu con los correos reales)
