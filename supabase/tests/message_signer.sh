#!/usr/bin/env bash
# Prueba de la migración 20261214000000_message_signer.sql contra un Postgres de usar y tirar (no toca Supabase).
#   bash supabase/tests/message_signer.sh
# Comprueba: (1) mensajes antiguos tras la migración, (2) CHECK «reyes ⇒ sin audio», (3) firma incoherente con el
# portal, (4) solo firman los padres. Necesita los binarios de Postgres (initdb, pg_ctl, psql).
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
MIG="$HERE/../migrations"
TARGET="20261214000000_message_signer.sql"
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
[ -x "$PGBIN/initdb" ] || { echo "No encuentro Postgres (PGBIN)"; exit 2; }

DIR="$(mktemp -d)"; PORT="${PGTEST_PORT:-54329}"
RUN=(); [ "$(id -u)" = 0 ] && { chown -R postgres "$DIR"; RUN=(runuser -u postgres --); }
cleanup() { "${RUN[@]}" "$PGBIN/pg_ctl" -D "$DIR/data" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$DIR"; }
trap cleanup EXIT

"${RUN[@]}" "$PGBIN/initdb" -D "$DIR/data" -A trust -U postgres >/dev/null
"${RUN[@]}" "$PGBIN/pg_ctl" -D "$DIR/data" -o "-p $PORT -k $DIR -c listen_addresses=''" -l "$DIR/log" -w start >/dev/null
psql_() { "${RUN[@]}" "$PGBIN/psql" -h "$DIR" -p "$PORT" -U postgres -v ON_ERROR_STOP=1 -q -t "$@"; }

# Piezas de Supabase que las migraciones dan por existentes.
psql_ -d postgres <<'SQL' >/dev/null
create role anon nologin; create role authenticated nologin; create role service_role nologin;
create schema storage;
create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text);
alter table storage.objects enable row level security;
create schema auth; create table auth.users (id uuid primary key);
SQL

# 1) Esquema de antes de la migración.
for f in $(ls "$MIG"/*.sql | sort); do
  [ "$(basename "$f")" \< "$TARGET" ] && psql_ -d postgres -f "$f" >/dev/null
done

# 2) Datos antiguos (sin firma) de cada tipo de portal.
H() { printf '%064d' "$1"; }
psql_ -d postgres <<SQL >/dev/null
insert into public.rooms (id, child_token_hash, parent_token_hash, child_name, character_id, creator_hash) values
  ('00000000-0000-4000-8000-000000000001', '$(H 1)', '$(H 2)', 'Trio',   'reyes_magos', '$(H 9)'),
  ('00000000-0000-4000-8000-000000000002', '$(H 3)', '$(H 4)', 'Rey',    'gaspar',      '$(H 9)'),
  ('00000000-0000-4000-8000-000000000003', '$(H 5)', '$(H 6)', 'Noel',   'papa_noel',   '$(H 9)');
insert into public.room_messages (room_id, sender, kind, body, audio_path) values
  ('00000000-0000-4000-8000-000000000001', 'king',   'text',  'texto antiguo de los tres', null),
  ('00000000-0000-4000-8000-000000000001', 'king',   'voice', 'voz antigua de los tres',   '00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-0000000000a1.mp3'),
  ('00000000-0000-4000-8000-000000000001', 'child',  'text',  'mensaje del niño', null),
  ('00000000-0000-4000-8000-000000000001', 'system', 'text',  'aviso automático', null),
  ('00000000-0000-4000-8000-000000000002', 'king',   'text',  'texto antiguo de Gaspar', null),
  ('00000000-0000-4000-8000-000000000002', 'king',   'voice', 'voz antigua de Gaspar', '00000000-0000-4000-8000-000000000002/00000000-0000-4000-8000-0000000000a2.mp3'),
  ('00000000-0000-4000-8000-000000000003', 'king',   'text',  'texto antiguo de Papá Noel', null);
SQL

# 3) Migración (dos veces: debe ser idempotente) y comprobaciones.
psql_ -d postgres -f "$MIG/$TARGET" >/dev/null
psql_ -d postgres -f "$MIG/$TARGET" >/dev/null

psql_ -d postgres <<'SQL'
\set ON_ERROR_STOP 1
create temp table result (name text, ok boolean, detail text);
create function pg_temp.t(name text, ok boolean, detail text default '') returns void language sql as
  $$ insert into result values (name, coalesce(ok, false), detail) $$;
-- Lanza el SQL y devuelve el SQLSTATE/mensaje si falla ('' si funciona).
create function pg_temp.err(stmt text) returns text language plpgsql as $$
begin execute stmt; return ''; exception when others then return sqlerrm; end $$;

\o /dev/null
-- Mensajes antiguos tras la migración
select pg_temp.t('antiguo: texto del portal de los tres → reyes',
  (select signer from public.room_messages where body = 'texto antiguo de los tres') = 'reyes');
select pg_temp.t('antiguo: voz del portal de los tres → melchor (era su voz; «reyes» no admite audio)',
  (select signer from public.room_messages where body = 'voz antigua de los tres') = 'melchor');
select pg_temp.t('antiguo: texto del portal de Gaspar → gaspar',
  (select signer from public.room_messages where body = 'texto antiguo de Gaspar') = 'gaspar');
select pg_temp.t('antiguo: voz del portal de Gaspar → gaspar',
  (select signer from public.room_messages where body = 'voz antigua de Gaspar') = 'gaspar');
select pg_temp.t('antiguo: mensaje del niño y aviso del sistema siguen sin firma',
  (select count(*) from public.room_messages where sender in ('child', 'system') and signer is not null) = 0);
select pg_temp.t('antiguo: otro personaje (Papá Noel) sigue sin firma',
  (select signer from public.room_messages where body = 'texto antiguo de Papá Noel') is null);
select pg_temp.t('antiguo: ningún mensaje king de portales de Reyes se queda sin firmar',
  (select count(*) from public.room_messages m join public.rooms r on r.id = m.room_id
    where m.sender = 'king' and r.character_id in ('reyes_magos', 'melchor', 'gaspar', 'baltasar') and m.signer is null) = 0);
select pg_temp.t('antiguo: ningún mensaje antiguo con audio quedó firmado por «reyes»',
  (select count(*) from public.room_messages where signer = 'reyes' and audio_path is not null) = 0);
select pg_temp.t('antiguo: se conservan los 7 mensajes', (select count(*) from public.room_messages) = 7);

-- Restricción reyes ⇒ audio_path nulo
select pg_temp.t('BD: reyes + audio_path → rechazado por el CHECK',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, audio_path)
     values ('00000000-0000-4000-8000-000000000001', 'king', 'reyes', 'voice',
             '00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-0000000000b1.mp3') $q$) like '%room_messages_signer_audio_check%',
  pg_temp.err($q$ select 1 $q$));
select pg_temp.t('BD: reyes + texto → admitido',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000001', 'king', 'reyes', 'text', 'hola de los tres') $q$) = '');
select pg_temp.t('BD: melchor + audio_path en el portal de los tres → admitido',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, audio_path)
     values ('00000000-0000-4000-8000-000000000001', 'king', 'melchor', 'voice',
             '00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-0000000000b2.mp3') $q$) = '');
select pg_temp.t('BD: pasar un mensaje de reyes a tener audio (UPDATE) → rechazado',
  pg_temp.err($q$ update public.room_messages set audio_path = '00000000-0000-4000-8000-000000000001/00000000-0000-4000-8000-0000000000b3.mp3'
     where body = 'hola de los tres' $q$) like '%room_messages_signer_audio_check%');
select pg_temp.t('BD: valor de firma desconocido → rechazado',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000001', 'king', 'herodes', 'text', 'x') $q$) like '%room_messages_signer_check%');

-- Firma incoherente con el tipo de portal
select pg_temp.t('BD: portal de Gaspar con firma de Melchor → rechazado',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000002', 'king', 'melchor', 'text', 'x') $q$) like '%SIGNER_MISMATCH%');
select pg_temp.t('BD: portal de Gaspar con «reyes» → rechazado',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000002', 'king', 'reyes', 'text', 'x') $q$) like '%SIGNER_MISMATCH%');
select pg_temp.t('BD: portal de Gaspar con su propia firma → admitido',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000002', 'king', 'gaspar', 'text', 'soy Gaspar') $q$) = '');
select pg_temp.t('BD: portal de Papá Noel con cualquier firma → rechazado',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000003', 'king', 'melchor', 'text', 'x') $q$) like '%SIGNER_MISMATCH%');
select pg_temp.t('BD: portal de los tres admite las cuatro firmas',
  (select bool_and(pg_temp.err(format($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000001', 'king', %L, 'text', 'x') $q$, s)) = '')
     from unnest(array['melchor', 'gaspar', 'baltasar', 'reyes']) s));

-- Solo firman los padres
select pg_temp.t('BD: el niño no puede llevar firma',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, signer, kind, body)
     values ('00000000-0000-4000-8000-000000000001', 'child', 'melchor', 'text', 'x') $q$) like '%room_messages_signer_sender_check%');
select pg_temp.t('BD: sin firma sigue funcionando en cualquier portal (compatibilidad)',
  pg_temp.err($q$ insert into public.room_messages (room_id, sender, kind, body)
     values ('00000000-0000-4000-8000-000000000003', 'king', 'text', 'sin firma') $q$) = '');

\o
select (case when ok then 'PASS ' else 'FAIL ' end) || name || case when ok then '' else '  → ' || detail end as resultado from result;
do $$ begin if exists (select 1 from result where not ok) then raise exception 'hay pruebas fallidas'; end if; end $$;
SQL
echo "OK: todas las pruebas de BD pasan"
