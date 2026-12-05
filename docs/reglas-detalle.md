# Reglas detalladas del proyecto

Detalle que sale de `AGENTS.md` para no cargarlo en cada sesión. Todo lo que sigue es **decisión del dueño** salvo que se diga otra cosa. Última revisión: 2026-12-05.

## Puerta de adultos (apagada)
- **Sin pregunta de edad ni puerta (2026-11-28):** se quitaron la pregunta de Chispa y la puerta para eliminar fricciones. `gateEnabled()` en `lib/adultGate.ts` devuelve `false`: el middleware no redirige, «Mi cuenta» y «Condiciones de uso» se ven siempre y `/mayores` enseña la zona de cuenta directamente.
- **Reactivarla:** devolver a `gateEnabled()` la condición antigua `!(process.env.ADULT_GATE === '0' && process.env.ROOMS_STORE === 'memory')` y volver a pintar `ChispaEdadTarjeta`. El comentario sobre `gateEnabled()` en el código («en producción, siempre activa») está desfasado.
- **Sin uso:** `ChispaEdadTarjeta.tsx`, `EdadChispa.tsx`, `lib/ageServer.ts`, `app/api/mayores/{edad,entrar}`.
- **Rutas de mayores** (`ADULT_PATHS`): `/crear`, `/en/start`, `/precios`, `/prueba`, `/guia`, `/ideas-elfo`, `/familia`, `/paje`, `/pase`, `/privacidad`, `/terminos`, `/demo`. Para añadir una, ponla en `ADULT_PATHS`; el `matcher` del middleware ya cubre todas las rutas.
- **Pruebas:** `magia` ya está al día con este estado (4-dic); `landing`, `polish` y `metricas` aún asumen pregunta y puerta.

## Embudo de conversión (2026-11-28)
La portada lleva un botón principal a `/crear` («3 días gratis»), un enlace a `/prueba` («Cómo funciona y por qué es privado»), los pasos «Así de fácil» y otro botón tras el chat de ejemplo. `/crear` y `/precios` abren con un bloque de confianza (solo nombre de pila, enlace privado, se borra solo, sin tarjeta). Solo afirmar lo que ya dicen `/prueba` y `/privacidad`.

## Pagos
- **Modo gratis:** `PAYMENTS_OFF=1` (30-nov: de momento todo gratis). Apaga los cobros y los límites de la prueba; los textos pasan a «Gratis por ahora». Se vuelve a cobrar quitando la variable (las claves de Stripe no se tocan). Prueba: `PAYMENTS_OFF=1 node e2e/run.cjs gratis`.
- **Precios** (`.env.example`): `PASS_PRICE_CENTS` (399 por defecto), Black Friday 27-30 nov a 299, lanzamiento opcional. No cambiar `PASS_SECRET` con pases vendidos.
- **Sin «antes X €» tachado** (riesgo legal; consultar gestoría).

## Apoyo voluntario (donativos)
- De cara al público se llama **«apoyo voluntario»** desde el 2-dic («donativo» suena a ONG y tiene sentido fiscal propio): botón «Apoyar con 5 €», enlace «💛 Apoyar». Los nombres internos `donar_*` y `DONATIONS_ON` no cambian.
- Stripe con 3, 5, 10 € u otra cantidad. **Apagado** hasta `DONATIONS_ON=1` (necesita `STRIPE_SECRET_KEY`; independiente de `PAYMENTS_OFF`).
- Vive en la zona de los padres y en la portada (tarjeta bajo el vídeo y enlace «Colaborar» arriba, 2-dic), con texto neutro; **nunca dentro del chat ni del portal del peque**.
- Es voluntario y no da ventajas: nunca crea pases (el webhook ignora `metadata.kind=donation`).
- Antes de activarlo, consultar con un gestor (Hacienda, normas de Stripe sobre donaciones).
- Prueba: `STRIPE_FAKE=1 DONATIONS_ON=1 PAYMENTS_OFF=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs donar`.

## Ayudante de mensajes (Gemini)
`ASSISTANT_OFF=1` lo apaga sin tocar la clave (apagado desde el 1-dic por falta de saldo). Nunca recibe el nombre del niño. Tests: `GEMINI_FAKE=1`.

## Gasto de voz por portal (2-dic)
`lib/spend.ts` apunta cada audio de ElevenLabs en `voice_spend` (id del portal, tipo, caracteres; **nunca texto ni nombre del peque**). `/metricas` lo muestra: total, hoy frente al tope, reparto y los 10 portales que más gastan. Los créditos son una estimación: calibrar `VOICE_CREDITS_PER_CHAR` con el saldo real de ElevenLabs.

## Correo y comentarios (2-dic)
- El enlace de la familia es la única llave de los portales, así que se pide guardarlo por correo (`EmailLink` en «portal abierto», `EmailNudge` arriba del panel y de la página de la familia). Es opcional.
- Las novedades son una casilla aparte, sin marcar y con versión (`CONSENT_VERSION`). El correo **nunca** se une al nombre del niño.
- «Cuéntanos qué mejorar» (`FeedbackForm`/`FeedbackButton`, `/contacto`, `POST /api/comentarios`, tabla `feedback`) solo vive en la zona de los padres y en `/contacto`, nunca en el portal del peque. Avisa al dueño por correo (`NEXT_PUBLIC_CONTACT_EMAIL`, con «Responder» a la familia) y se lee en `/metricas/comentarios`. Nunca se guarda el token (la ruta se tapa) ni el nombre del niño.
- Prueba: `node e2e/run.cjs comentarios correo` (con `CHROMIUM_PATH` si hace falta).

## Contadores públicos de la portada
- `portalesAbiertos` y `familiasAbiertas` (`lib/metrics.ts`): punto de partida (`PORTALES_BASE`=147, `FAMILIAS_BASE`=118, cambiables por variable) más un contador propio acumulado (`portal_creado`, `familia_nueva`), para que no bajen cuando los portales se borran. Caché de 5 minutos.
- Se enseñan **redondeados a la baja y solo desde 100**. Se dice «familias», nunca «registradas»: no hay registro.
- Origen y botones: el origen (`?src=`, `utm_source` o la red de la que viene) se arrastra hasta `portal_creado` y `familia_nueva`. Los clics pasan por `/api/evento` con lista blanca (`trackClick`, `lib/clientEvents.ts`) y se ven en `/metricas` («Del origen al portal» y «Botones»). Prueba: `node e2e/run.cjs botones`.

## Métricas y privacidad (`lib/metrics.ts`, `/metricas`)
- Solo contadores propios sin cookies ni terceros. Única excepción: la cookie firmada `lm_yo` que se pone al dueño al entrar al panel para que su móvil no cuente; no sigue a nadie.
- Nunca guardar IP, edad ni datos de niños.
- **«Quién entra» (4-dic):** en cada visita a la portada se suma un contador anónimo de dispositivo, sistema, navegador, idioma y, si el hosting manda la cabecera (`cf-ipcountry`/`cf-ipcity`…), país y ciudad (`lib/visitorInfo.ts`, eventos `vis_*`, sección «Quién entra»). Sin IP ni texto del navegador; enlazado en `/privacidad`.
- Al abrir un portal se guardan esas mismas etiquetas y el origen en `rooms` (`visit_*`, migración `20261204000000_rooms_visit.sql`, `createRoomAction`); se borran con el portal. Los portales anteriores se rellenan con su primer uso (`findRoomByToken` → `lib/roomVisit.ts`, solo si estaban vacíos, sin robots ni el móvil del dueño).
- Si el hosting no manda cabecera, país y ciudad quedan vacíos (el bloqueo del instalador impidió añadir una base de datos de IP como `geoip-lite`).
- El panel va con `METRICS_TOKEN` (≥12 caracteres), no se enlaza ni indexa y sin la variable devuelve 404.

## Tiempo real, borrado y cron
SSE en `/api/rooms/[token]/events` con sondeo de respaldo. El bus (`services/realtime.ts`) vive en memoria: **una sola réplica**; con varias, cambiarlo por Supabase Realtime Broadcast o Redis. El borrado diario llama a `POST /api/cron/cleanup` con `CRON_SECRET`.
