-- Sube el límite de vídeo de 25 MB a 100 MB. Solo cambia el límite del bucket; no toca datos.
-- Ojo: el límite global de Storage del proyecto (Settings > Storage) también debe ser >= 100 MB.
update storage.buckets set file_size_limit = 104857600 where id = 'videos';
