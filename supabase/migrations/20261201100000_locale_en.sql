-- Inglés como idioma de un portal. Solo amplía la restricción de idioma: no toca ni borra datos.
alter table public.rooms drop constraint if exists rooms_locale_check;
alter table public.rooms add constraint rooms_locale_check check (locale in ('es', 'es-419', 'en'));
