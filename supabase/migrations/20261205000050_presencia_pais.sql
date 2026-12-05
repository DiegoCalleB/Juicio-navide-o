-- País (dos letras) del último latido, que manda el hosting en una cabecera. Sin IP ni ciudad. '' si no se sabe.
alter table public.presencia
  add column if not exists pais text not null default '' check (pais ~ '^[a-z]{0,2}$');
