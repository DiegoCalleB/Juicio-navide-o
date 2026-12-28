-- Seguidores de las redes, apuntados a mano por las revisiones sociales (mañana y tarde):
-- una fila por día y red con el conteo verificado en el perfil. Son cifras públicas de las
-- cuentas de la marca, sin ningún dato personal. La lee /api/stats-public (lib/publicStats.ts)
-- para servir las cifras al portfolio. La tabla ya existía en producción (la escriben las
-- revisiones desde el 24-dic-2026); esta migración deja su esquema en el repo, idempotente.
-- Sin políticas de RLS: solo el servidor (clave secreta) puede leer o escribir.
create table if not exists public.social_followers (
  day       date not null,
  platform  text not null,
  followers integer,
  following integer,
  primary key (day, platform)
);
alter table public.social_followers enable row level security;

-- Último conteo verificado al dejar constancia (28-dic-2026: TikTok en el perfil a las 14:03,
-- Instagram en el perfil esa misma tarde). Si la fila ya existe no se toca.
insert into public.social_followers (day, platform, followers, following) values
  ('2026-12-28', 'tiktok', 843, 1750),
  ('2026-12-28', 'instagram', 103, 1204)
on conflict (day, platform) do nothing;
