-- Con qué se abrió cada portal: tipo de dispositivo, sistema, navegador, idioma, origen y, si el hosting lo manda, país y ciudad.
-- Son etiquetas cortas y aproximadas; nunca la IP ni el texto del navegador. Solo añade columnas vacías: no toca ni borra datos.
alter table public.rooms
  add column if not exists visit_device  text check (visit_device  is null or visit_device  ~ '^[a-z0-9_]{1,20}$'),
  add column if not exists visit_os      text check (visit_os      is null or visit_os      ~ '^[a-z0-9_]{1,20}$'),
  add column if not exists visit_browser text check (visit_browser is null or visit_browser ~ '^[a-z0-9_]{1,20}$'),
  add column if not exists visit_lang    text check (visit_lang    is null or visit_lang    ~ '^[a-z0-9_]{1,20}$'),
  add column if not exists visit_country text check (visit_country is null or visit_country ~ '^[a-z]{2}$'),
  add column if not exists visit_city    text check (visit_city    is null or visit_city    ~ '^[a-z0-9_]{1,20}$'),
  add column if not exists visit_src     text check (visit_src     is null or visit_src     ~ '^[a-z0-9_]{1,20}$');
