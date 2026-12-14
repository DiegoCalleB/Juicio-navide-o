-- Quién firma cada mensaje de los Reyes Magos: Melchor, Gaspar, Baltasar o «los tres» (reyes).
-- `sender` ya existe (child | king | system) y no se toca: `signer` solo se rellena en mensajes de los padres
-- (sender = 'king') de los portales de Reyes. En el resto de personajes y en los mensajes del niño queda a NULL.
-- Solo añade: una columna, tres CHECK y un trigger de validación. No borra ni reescribe contenido.

alter table public.room_messages add column if not exists signer text;

-- Mensajes antiguos.
--  · Portal de un solo rey: firma ese rey.
--  · Portal de los tres: el texto pasa a 'reyes'. Las notas de voz ya existentes se sintetizaron con la voz
--    de Melchor (la voz provisional del portal conjunto), y 'reyes' no admite audio, así que pasan a 'melchor'.
update public.room_messages m
   set signer = case
         when r.character_id = 'reyes_magos' and m.audio_path is null then 'reyes'
         when r.character_id = 'reyes_magos' then 'melchor'
         else r.character_id
       end
  from public.rooms r
 where r.id = m.room_id
   and m.sender = 'king'
   and m.signer is null
   and r.character_id in ('reyes_magos', 'melchor', 'gaspar', 'baltasar');

alter table public.room_messages drop constraint if exists room_messages_signer_check;
alter table public.room_messages
  add constraint room_messages_signer_check
  check (signer is null or signer in ('melchor', 'gaspar', 'baltasar', 'reyes'));

-- Los tres a la vez no tienen voz propia: solo texto.
alter table public.room_messages drop constraint if exists room_messages_signer_audio_check;
alter table public.room_messages
  add constraint room_messages_signer_audio_check
  check (signer is distinct from 'reyes' or audio_path is null);

-- Solo los padres (sender = 'king') firman.
alter table public.room_messages drop constraint if exists room_messages_signer_sender_check;
alter table public.room_messages
  add constraint room_messages_signer_sender_check
  check (signer is null or sender = 'king');

-- Coherencia con el tipo de portal (barrera autoritativa, además de la validación del servidor):
-- en el portal de los tres se admiten los cuatro valores; en el de un solo rey, solo ese rey;
-- en cualquier otro personaje, ninguno.
create or replace function public.room_messages_signer_guard() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  portal text;
begin
  if new.signer is null then
    return new;
  end if;
  select character_id into portal from public.rooms where id = new.room_id;
  if portal = 'reyes_magos' then
    return new;
  elsif portal in ('melchor', 'gaspar', 'baltasar') and new.signer = portal then
    return new;
  end if;
  raise exception 'SIGNER_MISMATCH' using errcode = 'P0001';
end $$;

drop trigger if exists room_messages_signer_guard_trg on public.room_messages;
create trigger room_messages_signer_guard_trg before insert on public.room_messages
  for each row execute function public.room_messages_signer_guard();

revoke execute on function public.room_messages_signer_guard() from public, anon, authenticated;
