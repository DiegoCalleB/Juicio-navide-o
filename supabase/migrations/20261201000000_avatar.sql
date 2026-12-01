-- Foto de perfil propia del personaje: cada familia puede poner la foto de su elfo (o de quien contesta) en el chat.
-- Solo añade una columna nueva y opcional. La foto va en el bucket privado 'media' (carpeta de la sala), así que se
-- borra con la sala y al caducar igual que el resto de archivos. No toca ni borra datos existentes.

alter table public.rooms
  add column if not exists avatar_path text
  check (avatar_path is null or avatar_path ~ '^[0-9a-f-]{36}/avatar-[0-9a-f-]{36}\.(webp|jpg)$');
