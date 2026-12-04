-- Italiano y francés como idioma de un portal (Befana y Saint Nicolas). Solo amplía la restricción: no toca ni borra datos.
alter table public.rooms drop constraint if exists rooms_locale_check;
alter table public.rooms add constraint rooms_locale_check check (locale in ('es', 'es-419', 'en', 'ca', 'eu', 'it', 'fr'));
