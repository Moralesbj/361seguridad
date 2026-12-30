-- 361 SEGURIDAD: tablas, permisos y bucket privado de hojas de vida.
-- Todo el acceso pasa por el servidor con la clave secreta. RLS queda activo y
-- sin políticas, así que las claves públicas no pueden leer ni escribir nada.

create table public.postulaciones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  estado text not null default 'nuevo' check (estado in ('nuevo','en_revision','entrevista','contratado','descartado')),
  nombres text not null check (char_length(nombres) <= 120),
  tipo_documento text not null,
  numero_documento text not null check (char_length(numero_documento) <= 20),
  fecha_nacimiento date not null,
  ciudad text not null check (char_length(ciudad) <= 80),
  direccion text not null check (char_length(direccion) <= 160),
  celular text not null,
  correo text not null,
  cargo text not null,
  nivel_educativo text not null,
  experiencia_laboral text not null check (char_length(experiencia_laboral) <= 2000),
  tiempo_experiencia text not null,
  formacion text not null default '' check (char_length(formacion) <= 1000),
  acreditaciones text not null,
  disponibilidad text not null,
  cv_path text not null unique,
  -- Prueba de la autorización: created_at + versión de la política aceptada.
  politica_version text not null,
  ip_hash text
);

create table public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  estado text not null default 'nuevo' check (estado in ('nuevo','contactado','propuesta','cerrado')),
  nombre text not null check (char_length(nombre) <= 120),
  contacto text not null check (char_length(contacto) <= 120),
  correo text not null,
  telefono text not null,
  ciudad text not null check (char_length(ciudad) <= 80),
  servicio text not null,
  instalacion text not null,
  puestos integer check (puestos > 0),
  descripcion text not null check (char_length(descripcion) <= 2000),
  politica_version text not null,
  ip_hash text
);

-- Servicios y vacantes ocultos desde el panel. Sin fila, el elemento está visible.
create table public.catalogo (
  tipo text not null check (tipo in ('servicio','vacante')),
  slug text not null,
  activo boolean not null default true,
  primary key (tipo, slug)
);

-- Quién puede entrar a /admin. Crea el usuario en Authentication y agrega aquí su id.
create table public.administradores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create index postulaciones_fecha on public.postulaciones (created_at desc);
create index postulaciones_ip on public.postulaciones (ip_hash, created_at);
create index cotizaciones_fecha on public.cotizaciones (created_at desc);
create index cotizaciones_ip on public.cotizaciones (ip_hash, created_at);

alter table public.postulaciones enable row level security;
alter table public.cotizaciones enable row level security;
alter table public.catalogo enable row level security;
alter table public.administradores enable row level security;

revoke all on public.postulaciones, public.cotizaciones, public.catalogo, public.administradores from anon, authenticated;
grant select, insert, update, delete on public.postulaciones, public.cotizaciones, public.catalogo, public.administradores to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hojas-de-vida', 'hojas-de-vida', false, 4194304, array['application/pdf']);
