-- Histórico de gente conectada: cada 5 minutos, cuántas familias había en la web por país (dos letras; '' si no se sabe).
-- Solo cifras, nunca identificadores. Sin políticas de RLS: solo el servidor (clave secreta) puede leer o escribir.
create table if not exists public.presencia_historial (
  franja   timestamptz not null,
  pais     text not null default '' check (pais ~ '^[a-z]{0,2}$'),
  personas int not null check (personas >= 0),
  primary key (franja, pais)
);
alter table public.presencia_historial enable row level security;
