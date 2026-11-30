-- Vídeos en la mensajería: solo de los padres (como el personaje) hacia el peque. Bucket privado 'videos', URLs firmadas.
-- Solo añade: una columna nueva, un tipo de mensaje más y un bucket. No toca ni borra datos existentes.

alter table public.room_messages
  add column if not exists video_path text
  check (video_path is null or video_path ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(mp4|mov|webm)$');

alter table public.room_messages drop constraint if exists room_messages_kind_check;
alter table public.room_messages
  add constraint room_messages_kind_check check (kind in ('text', 'voice', 'photo', 'video'));

alter table public.room_messages drop constraint if exists room_messages_payload_check;
alter table public.room_messages
  add constraint room_messages_payload_check check (
    (kind = 'text'  and body is not null)
    or (kind = 'voice' and audio_path is not null)
    or (kind = 'photo' and image_path is not null)
    or (kind = 'video' and video_path is not null)
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', false, 26214400, array['video/mp4', 'video/quicktime', 'video/webm'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
-- Sin policies en storage.objects para 'videos': solo la clave secreta del servidor.
