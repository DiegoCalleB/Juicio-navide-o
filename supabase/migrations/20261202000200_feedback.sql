-- Comentarios, problemas e ideas que dejan los padres desde el formulario de contacto.
-- Es una tabla nueva: no toca ni borra datos existentes. NUNCA guarda el nombre del niño: solo el ámbito de la familia
-- (huella o id del portal, para reproducir un fallo), la página desde la que escribieron y, si quieren respuesta, su correo.
create table if not exists public.feedback (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind       text not null check (kind in ('problema', 'idea', 'duda', 'otro')),
  message    text not null check (char_length(message) between 5 and 2000),
  email      text check (email is null or (char_length(email) <= 120 and email = lower(email))),
  path       text check (path is null or char_length(path) <= 120),
  scope      text check (scope is null or char_length(scope) <= 120),
  status     text not null default 'nuevo' check (status in ('nuevo', 'leido', 'resuelto'))
);
create index if not exists feedback_created_idx on public.feedback (created_at desc);
create index if not exists feedback_status_idx on public.feedback (status);
alter table public.feedback enable row level security; -- sin políticas: solo el servidor (clave secreta)
revoke all on public.feedback from anon, authenticated;
