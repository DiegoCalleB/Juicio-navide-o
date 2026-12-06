# Línea Mágica

[![CI](https://github.com/DiegoCalleB/Juicio-navide-o/actions/workflows/ci.yml/badge.svg)](https://github.com/DiegoCalleB/Juicio-navide-o/actions/workflows/ci.yml)

Web/PWA ([lineamagica.es](https://www.lineamagica.es)) donde madres y padres abren un **portal** y contestan, desde el móvil y **como el personaje** (Papá Noel, los Reyes Magos, el elfo Chispa, el Ratoncito Pérez, el Tió de Nadal, Olentzero, el Apalpador, el Hada, la Befana, Saint Nicolas…), al chat de su peque en tiempo real: texto, fotos, audios, la voz del personaje, sorpresas programadas y vídeo de la reacción (que nunca se sube).
Sin cuentas ni contraseñas: el enlace secreto es la llave.

**Tracción** (dato del dueño, 2026-12-05): más de 270 portales creados. La fuente de verdad es el panel `/metricas`.
Este repositorio es también el caso de estudio del Trabajo de Fin de Máster del dueño: decisiones en [`docs/decisiones.md`](docs/decisiones.md), calidad medida en [`docs/calidad.md`](docs/calidad.md), operaciones en [`docs/operaciones.md`](docs/operaciones.md).

## Arquitectura

```mermaid
flowchart LR
  subgraph Cliente["Navegador / PWA"]
    N["Niño · /r/token"]
    P["Padres · /paje/token"]
    F["Familia · /familia/token"]
  end
  subgraph App["Next.js 15 en Railway"]
    MW["middleware: CSRF, noindex por host, idioma"]
    API["app/api/*: guarded() = límite de frecuencia + errores"]
    SVC["services/: rooms, passes, pin, realtime"]
    LIB["lib/: tokens, metrics, voice, billing, log"]
  end
  DB[("Supabase: Postgres + Storage")]
  EL["ElevenLabs · voz"]
  GE["Gemini · ayudante (apagado)"]
  ST["Stripe · pagos (apagado)"]
  RS["Resend · correo"]
  N --> MW
  P --> MW
  F --> MW
  MW --> API --> SVC --> DB
  SVC --> LIB
  LIB --> EL
  LIB --> GE
  LIB --> ST
  LIB --> RS
```

**Cadena de enlaces** (la base de datos guarda solo huellas, nunca los enlaces):

```mermaid
flowchart LR
  FT["Enlace de familia · 43 car."] -- "HMAC-SHA256 + family_seed" --> PT["Enlace del panel (padres)"]
  PT -- "SHA-256, un solo sentido" --> CT["Enlace del niño"]
```

- **Stack:** Next 15 (App Router), React 19, TypeScript estricto (`noUncheckedIndexedAccess`), Tailwind 3.4, zod 4, Supabase, Node ≥ 22.
- **Almacenes** (`services/room-store/`): `supabase.ts` (producción) y `memory.ts` (desarrollo y pruebas, con la misma interfaz `RoomStore`). En producción el almacén en memoria se rechaza.
- **Seguridad:** tokens de 256 bits; PIN opcional con scrypt y cookie de desbloqueo firmada (30 min); CSP, `no-store` y `noindex` en rutas privadas; límites de frecuencia por sala y por IP+navegador; alertas de seguridad por correo; tokens tapados (`:token`) en los logs.
- **Datos:** todas las tablas y buckets sin acceso público; solo el servidor (clave secreta) accede, tras validar el token de la URL. Los portales caducan y se borran solos.
- **Idiomas:** es (principal), en, it, fr; ca y eu para los personajes regionales (`lib/ui.<idioma>.ts`).

## Rutas principales

| Ruta | Quién | Qué |
|---|---|---|
| `/`, `/diario-de-chispa`, `/polo-norte`, `/reyes`, `/chat-*` | Todos | Portada de temporada y landings por personaje |
| `/en`, `/it`, `/fr`, `/ca`, `/eu` | Todos | Versiones por idioma |
| `/r/[token]` | Niño | Chat con el personaje |
| `/crear`, `/precios`, `/guia`, `/prueba`, `/ideas-elfo/*` | Padres | Abrir el portal, precios, guía e ideas de trastadas |
| `/paje/[token]`, `/familia/[token]`, `/pase/*` | Padres | Panel para contestar, familia y Pase |
| `/mayores`, `/privacidad`, `/terminos`, `/contacto`, `/baja` | Padres | Cuenta, legal y contacto |
| `/metricas` | Dueño | Panel privado (`METRICS_TOKEN`; sin la variable devuelve 404) |
| `/api/health` | Monitor | Salud de la web y la base de datos |

La **puerta de adultos** está apagada desde el 28-nov (`gateEnabled()` en `lib/adultGate.ts`); `ADULT_PATHS` define qué rutas protegería. Detalle: [`docs/reglas-detalle.md`](docs/reglas-detalle.md).

## Desarrollo

```bash
npm ci
ROOMS_STORE=memory npm run dev   # sin Supabase; los archivos salen de /api/dev-media/...
npm run check                    # tipos + lint + pruebas unitarias
```

Variables de entorno: ver `.env.example`. Imprescindibles: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SECRET_KEY`, `FINGERPRINT_SALT`. Recomendadas: `CRON_SECRET`, `NEXT_PUBLIC_SITE_URL`. Sin las críticas, el servidor de producción no arranca (`instrumentation.ts`).

Base de datos: aplicar en orden `supabase/migrations/*.sql`. **Las migraciones van antes del código que las usa.**

## Calidad

| Qué | Comando | Qué comprueba |
|---|---|---|
| Tipos | `npm run typecheck` | TypeScript estricto, sin `any` |
| Lint | `npm run lint:ci` | ESLint (Next + accesibilidad JSX + sin `console`); los avisos no pueden aumentar |
| Unitarias | `npm run test:unit` · `npm run test:coverage` | Tokens, PIN (servicio y bloqueo), portales y familias, precios, esquemas, límites, sanitizado, fechas, logger (Vitest, < 2 s; la CI exige un suelo de cobertura) |
| Navegador | `npm run test:e2e` (o `-- <spec>`) | Flujos reales con dos navegadores (padres y niño), SEO, seguridad, pagos simulados. Sin specs exentos: lo que falla, bloquea |
| Build | `npm run build` | Compilación de producción |

La CI (`.github/workflows/ci.yml`) ejecuta todo esto en cada PR y en cada rama de entorno antes de publicar. Las pruebas e2e usan `ROOMS_STORE=memory` y fecha fija (`FAKE_NOW`); voz real con `-- --voice` (gasta créditos), cobros con `-- --billing`. Si Chromium no está en la ruta por defecto: `CHROMIUM_PATH`.

## Funcionalidades técnicas

- **Voz del personaje** (ElevenLabs, `eleven_v3`): activa por defecto con `ELEVENLABS_API_KEY`; `NEXT_PUBLIC_ENABLE_VOICE=0` la apaga (redeploy). Los padres eligen «Con voz» o «Solo texto» y pueden escuchar antes de enviar (se reutiliza el audio). Topes: `VOICE_ROOM_DAILY_LIMIT` por sala y `VOICE_DAILY_CHAR_LIMIT` global. Si se supera o falla, el mensaje llega **por escrito** y el panel lo avisa. El saludo con el nombre se genera una vez por sala; el resto está pregrabado (`public/voces/saludo/`, `node scripts/saludos.mjs`). Voces por variable (`ELEVENLABS_VOICE_*`).
- **Ayudante de mensajes** (Gemini): con `GEMINI_API_KEY` propone 3 mensajes en la voz del personaje, en castellano de España. **No recibe el nombre del niño** (`[nombre]`). Topes: 12 peticiones/10 min por sala y `GEMINI_DAILY_LIMIT`. Apagable con `ASSISTANT_OFF=1`. Pruebas: `GEMINI_FAKE=1`.
- **Grabar la reacción:** «Con otro móvil» (recomendado, con la pantalla de sorpresa a los 5 s) o «Con este móvil» (máx. 60 s). El vídeo vive solo en el móvil de los padres: nunca se sube.
- **PWA:** manifiestos propios por rol, iconos, `sw.js` solo para la página sin conexión (no guarda salas ni enlaces).
- **Tiempo real:** SSE en `/api/rooms/[token]/events` (`refresh`, `typing`) con sondeo de respaldo. El bus (`services/realtime.ts`) vive en memoria: **una sola réplica**; con varias, migrar a Supabase Realtime Broadcast o Redis (ver ADR-002).
- **Borrado automático:** `POST /api/cron/cleanup` con `Authorization: Bearer $CRON_SECRET`, una vez al día.
- **Métricas propias** (`/metricas`): contadores por día, evento y origen (`?src=`), sin cookies ni terceros; nunca IP ni datos de niños.
- **Añadir un personaje:** entrada en `lib/characters.ts`, su voz en `lib/voice.ts` y su avatar en `components/features/royal-chat/RoyalAvatar.tsx` si no reutiliza uno.

## Documentación

| | |
|---|---|
| Reglas del proyecto para agentes y colaboradores | [`AGENTS.md`](AGENTS.md) |
| Decisiones (ADR) | [`docs/decisiones.md`](docs/decisiones.md) |
| Operaciones y qué hacer si algo falla | [`docs/operaciones.md`](docs/operaciones.md) |
| Calidad medida | [`docs/calidad.md`](docs/calidad.md) |
| Reglas detalladas (pagos, correo, métricas…) | [`docs/reglas-detalle.md`](docs/reglas-detalle.md) |
| Marketing, SEO y GEO | [`Marketing.md`](Marketing.md), [`SEO.md`](SEO.md), [`Plan-SEO-Primer-Puesto.md`](Plan-SEO-Primer-Puesto.md), `docs/marketing/`, `docs/seo/` |
| Cambios por fecha | [`CHANGELOG.md`](CHANGELOG.md) |
