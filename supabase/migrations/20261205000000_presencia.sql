-- Presencia en vivo de la portada: un identificador aleatorio del navegador y la hora del último latido.
-- Nunca IP ni datos del niño. Sin políticas de RLS: solo el servidor (clave secreta) puede leer o escribir.
create table if not exists public.presencia (
  id    text primary key check (id ~ '^[a-z0-9]{12,40}$'),
  visto timestamptz not null default now()
);
create index if not exists presencia_visto_idx on public.presencia (visto);
alter table public.presencia enable row level security;
