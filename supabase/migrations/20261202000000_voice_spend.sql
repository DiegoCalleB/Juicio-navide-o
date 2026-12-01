-- Control de gasto de voz por portal: una fila por cada audio sintetizado (ElevenLabs).
-- Solo guarda el id del portal, el tipo y el nº de caracteres: nunca el texto, ni el nombre del peque.
-- Es una tabla nueva: no toca ni borra datos existentes. Sin clave foránea a propósito (el historial de coste sobrevive
-- a la caducidad del portal); se puede limpiar con voice_spend_purge().
create table if not exists public.voice_spend (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  room_id    uuid not null,
  kind       text not null check (kind in ('reply', 'preview', 'saludo')),
  chars      integer not null check (chars >= 0),
  model      text
);
create index if not exists voice_spend_room_idx on public.voice_spend (room_id, created_at);
create index if not exists voice_spend_created_idx on public.voice_spend (created_at);
alter table public.voice_spend enable row level security;
revoke all on public.voice_spend from anon, authenticated;

create or replace function public.voice_spend_summary(p_since timestamptz)
returns table (room_id uuid, kind text, calls bigint, chars bigint, last_at timestamptz)
language sql security definer set search_path = public as $$
  select room_id, kind, count(*), coalesce(sum(chars), 0), max(created_at)
  from public.voice_spend where created_at >= p_since group by room_id, kind
$$;
revoke all on function public.voice_spend_summary(timestamptz) from public, anon, authenticated;
grant execute on function public.voice_spend_summary(timestamptz) to service_role;

create or replace function public.voice_spend_purge() returns void language sql security definer set search_path = public as $$
  delete from public.voice_spend where created_at < now() - interval '120 days';
$$;
revoke all on function public.voice_spend_purge() from public, anon, authenticated;
grant execute on function public.voice_spend_purge() to service_role;
