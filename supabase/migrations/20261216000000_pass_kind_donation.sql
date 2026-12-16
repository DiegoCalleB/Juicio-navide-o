-- Pases que nacen de una aportación voluntaria: la tabla acepta el origen 'donation'
-- (aportación desde el panel de la familia que alcanza el precio del Pase, 16-dic).
-- Solo amplía el check existente; los pases ya creados no cambian.

alter table public.passes drop constraint if exists passes_kind_check;
alter table public.passes add constraint passes_kind_check check (kind in ('paid', 'gift', 'donation'));
