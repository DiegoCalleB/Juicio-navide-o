# Línea Mágica · Reglas del proyecto

## REGLA DE ORO: DEROGADA por el dueño (2026-12-04, «olvida la regla de oro para siempre»)

**Ya no es una restricción.** Desde el 4-dic-2026 no hay que proteger la fantasía del niño como criterio de diseño, de texto, de vídeo ni de redes:
se puede explicar con naturalidad que los padres escriben los mensajes y hablar de «app», «IA» o «voz» en cualquier página y en las redes.
Ya no hay que revisar los textos nuevos contra la lista de frases prohibidas, y la prueba `magia` deja de ser un requisito (puede actualizarse o retirarse cuando el dueño lo pida).
Lo que sigue vigente es lo demás: sin niños reales en pantalla en redes, sin datos de niños, honestidad con los padres, secretos, PRs y Supabase como se indica abajo.
**La web actual no se ha cambiado por esta decisión:** el texto que sigue describe cómo está hecha hoy y es histórico; se cambia solo lo que el dueño pida.

### (Histórico) La regla anterior

**Nada en la web, en la app ni en el contenido de redes puede hacer dudar a un niño de que es real.**

Para un niño, Papá Noel, los Reyes Magos, el elfo Chispa y el Ratoncito Pérez existen y le escriben de verdad.
Cualquier cosa que un peque pueda ver, leer u oír, aunque llegue por casualidad, tiene que mantener esa
fantasía intacta. Si hay duda entre «más claro para los padres» y «más seguro para la fantasía», gana la fantasía.

### Qué implica

- **Lo que ve el niño** (`/r/<token>`, el chat, el sello, las notificaciones, los audios, el saludo):
  el personaje habla siempre en primera persona y como si fuera real. Nunca aparece «app», «IA», «voz sintetizada»,
  «tus padres contestan», «mensaje programado», «paje», ni ningún aviso técnico que rompa la magia.
  Los errores y estados sin conexión se explican con magia, no con lenguaje técnico.
- **Lo que ven los padres** (`/paje/<token>`, `/familia`, `/crear`, `/precios`): están protegidos por PIN y
  por no tener enlaces públicos; aun así, un niño puede llegar a ellos. Por eso toda página que explique que
  los padres contestan, cómo se montan las trastadas o que los personajes no son reales debe estar detrás de la
  **puerta de adultos** y no debe poder abrirse por casualidad desde el móvil de un peque.
- **Nunca** escribas en ninguna página pública, metadato, vista previa de enlace (OG), `alt`, título, texto
  de compartir, sitemap o mensaje de error frases como «no somos Papá Noel», «contestas en secreto»,
  «tú escribes como si fueras…», «los padres hacen la trastada», «el elfo no se mueve solo»…
- **Redes sociales** (vídeos, textos, bios, comentarios): se publica **la magia, no el truco**. Se enseña el
  resultado («mirad lo que ha hecho Chispa esta noche»), nunca cómo se prepara ni quién lo hace. Las instrucciones
  para los padres viven solo en la parte de la web detrás de la puerta de adultos. Sin niños en pantalla.
  Pueden publicarse a cualquier hora (decisión del dueño: ya no hay que esperar a que los peques duerman).
- **Antes de dar algo por terminado** (texto, imagen, vídeo, error, correo, vista previa): pregúntate
  «¿podría un niño de 6 años leerlo o verlo y sospechar algo?». Si la respuesta no es un «no» rotundo, se cambia.

### Cómo está hecho

- **Mundo mágico (público):** `/` (portada) y `/diario-de-chispa` (lo que Chispa cuenta que hizo, noche a noche,
  sin instrucciones). Metadatos, vista previa (OG), manifiesto, sitemap y robots: neutros.
- **Sin pregunta de edad ni puerta (decisión del dueño, 2026-11-28):** se quitaron la pregunta de Chispa y la puerta de adultos para eliminar fricciones.
  `gateEnabled()` en `lib/adultGate.ts` devuelve `false`: el middleware no redirige, «Mi cuenta» y «Condiciones de uso» se ven siempre y
  `/mayores` enseña la zona de cuenta directamente. Para reactivarla, devuelve la condición antigua de `gateEnabled()`
  (`!(process.env.ADULT_GATE === '0' && process.env.ROOMS_STORE === 'memory')`) y vuelve a pintar `ChispaEdadTarjeta`.
  Sin uso: `ChispaEdadTarjeta.tsx`, `EdadChispa.tsx`, `lib/ageServer.ts`, `app/api/mayores/{edad,entrar}`. `magia` ya está actualizada a este estado (4-dic); `landing`, `polish` y `metricas` aún asumen la pregunta y la puerta, y hay que actualizarlas.
- **Embudo de conversión (decisión del dueño, 2026-11-28):** la portada lleva un botón principal a `/crear` («3 días gratis»), un enlace a `/prueba`
  («Cómo funciona y por qué es privado»), los pasos «Así de fácil» y otro botón tras el chat de ejemplo. `/crear` y `/precios` abren con un bloque de
  confianza (solo nombre de pila, enlace privado, se borra solo, sin tarjeta). Solo afirmar lo que ya dicen `/prueba` y `/privacidad`.
- **Disuadir a los peques:** lo más vistoso de la portada es mágico (el diario de Chispa, el chat de ejemplo, los
  rincones del Polo Norte) y el acceso de los mayores son dos enlaces normales pero aburridos («Mi cuenta» arriba a la
  derecha y «Condiciones de uso» abajo, 13-15 px, nunca dorados ni grandes) que solo se pintan si Chispa ya ha
  preguntado la edad y la respuesta es de mayor. Antes de la puerta nunca aparecen
  «mayores», «adultos», «mamás y papás», «zona secreta» ni nada que despierte curiosidad (tampoco en el manifiesto,
  los atajos de la app o el título de la pestaña): la puerta se llama «Acceso a la cuenta». La prueba `magia` lo vigila.
- **Zona de mayores (detrás de la puerta):** `/crear`, `/precios`, `/guia` (la guía paso a paso de cómo funciona, que explica que los mensajes los escribe el padre), `/ideas-elfo/*`, `/familia/*`, `/paje/*`,
  `/pase/*`, `/privacidad`, `/terminos`, `/demo/*`. Para añadir una ruta, ponla en `ADULT_PATHS` y en el
  `matcher` del middleware. Las instrucciones nunca se comparten en redes desde la web (sin botones de compartir).

### Excepción: landings de SEO (decisión del dueño, 2026-12-03)

El dueño ha decidido que el posicionamiento orgánico pasa por delante de la fantasía **solo en las landings públicas de SEO**
(`/chat-papa-noel`, `/chat-reyes-magos`, `/chat-ratoncito-perez`, `/chat-elfo-navidad`, y las regionales `/chat-olentzero`, `/chat-tio-de-nadal`, `/chat-apalpador` una por Rey (`/chat-rey-melchor`, `/chat-rey-gaspar`, `/chat-rey-baltasar`) y las ideas del elfo (`/ideas-elfo`, `/ideas-elfo/sin-tiempo` y las 24 noches `/ideas-elfo/<noche>`, indexables y en el sitemap desde el 12-dic por decisión del dueño); texto en `lib/seoLandings.ts`), y desde el 12-dic también `/carta-reyes-magos` y `/cuanto-deja-el-ratoncito-perez` (cambio de reglas, pendiente de aprobación del dueño, marcado en el PR); `/en`, `/it` y `/fr` son indexables con hreflang y canonical propios (decisión del dueño, 12-dic): ahí se puede
explicar con naturalidad que los padres escriben los mensajes. Sigue vigente la REGLA DE ORO en todo lo demás: el portal del peque
(`/r/<token>`), el chat, el sello, las notificaciones, los audios y la portada `/`. Esas landings no se comparten en vídeos ni en
redes con niños, y `magia` no las rastrea. Para volver atrás, retira esas rutas del sitemap y pon `robots: { index: false }`.

### Cómo comprobarlo

- `npm run test:e2e -- magia`: navega como un niño y falla si cualquier página pública, metadato, manifiesto,
  sitemap, robots o el portal del niño contiene una frase de la lista `DELATAN`, o si alguna ruta de mayores se abre
  sin la puerta. Si aparece una frase nueva peligrosa, añádela a esa lista.
- Revisar los textos nuevos con la lista de frases prohibidas de arriba.
- Cualquier cambio en `lib/characters.ts`, mensajes del niño o páginas públicas requiere esta revisión.

## Otras reglas del proyecto

- Pagos: la web puede ir en «modo gratis» con `PAYMENTS_OFF=1` (decisión del dueño, 30-nov: de momento todo gratis). Apaga los cobros y los límites de la prueba, y los textos pasan a «Gratis por ahora». Se vuelve a cobrar quitando la variable (las claves de Stripe no se tocan). Prueba: `PAYMENTS_OFF=1 node e2e/run.cjs gratis`.

- Tope de peques gratis por familia (decisión del dueño, 10-dic): con `EXTRA_PORTALS_PAID=1` (y `STRIPE_SECRET_KEY`, aunque siga `PAYMENTS_OFF=1`) el uso sigue siendo gratis, pero cada familia tiene `FREE_KIDS_PER_FAMILY` peques gratis (2 por defecto, contados por nombre de pila sin tildes ni mayúsculas) y, para el siguiente peque, hace falta el Pase de Navidad (el mismo pago único; vale hasta el 20 de enero). El mismo peque con otros personajes (Papá Noel, Reyes, elfo, Ratoncito…) no cuenta como otro: es gratis hasta `MAX_PORTALS_PER_KID` portales (5 por defecto). Se midió antes de activarlo (10-dic): de 21 familias con 3 o más portales, 15 tenían 2 peques o menos y solo 6 tenían 3 peques distintos; por eso se cuenta por peque y no por portal. `createRoom` lanza `PASS_REQUIRED`; `CreateRoomForm` enseña `PassOffer extra` y el checkout (`checkoutEnabled()`) funciona en este modo. Los textos siguen en «Gratis por ahora»; la letra pequeña va junto al botón de `/crear`, en `/precios` y en `/terminos` (solo con el modo activo). Los portales ya abiertos no se tocan. Se detecta la familia por su enlace guardado en el navegador (límite suave: otro móvil sin el enlace empieza otra familia; los formularios en inglés, italiano y francés no mandan el enlace y no se ven afectados). Eventos `extra_pase_bloqueo`, `extra_pase_clic`, `extra_pase_pagado` y tarjeta «Pase para más peques» en `/metricas`. Prueba: `STRIPE_FAKE=1 PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs extras`. Apagado por defecto; no cambiar el umbral a mitad de una medición.
- Portales de pruebas (decisión del dueño, 11-dic): si el nombre del peque o el del personaje (alias del elfo) contiene «test», «prueba», «probando», «asdf» o «qwerty» (`lib/testNames.ts`), el portal se crea igual pero **nunca se cuenta** en métricas (`portal_creado`, `familia_nueva`, `extra_pase_bloqueo`, `extra_pase_clic`). Al analizar la base de datos a mano, excluir también esos portales (`child_name` y `character_alias`) de cualquier cifra que se dé al dueño. Lo ya contado antes no se puede separar.
- Donativos (decisión del dueño, 1-dic; de cara al público se llaman **«apoyo voluntario»** desde el 2-dic, porque «donativo» suena a ONG y tiene sentido fiscal propio: botón «Apoyar con 5 €», enlace «💛 Apoyar»; los nombres internos `donar_*`, `DONATIONS_ON` no cambian): botón «Ayúdanos a mantener la magia» con Stripe (3, 5, 10 € u otra cantidad), **apagado** hasta `DONATIONS_ON=1` (necesita `STRIPE_SECRET_KEY`; es independiente de `PAYMENTS_OFF`). En la zona de los padres y, por decisión del dueño (2-dic), también en la portada (tarjeta bajo el vídeo y enlace «Colaborar» arriba) con un texto neutro, sin voces ni nada técnico; nunca dentro del chat ni del portal del peque. Es voluntario y no da ventajas: nunca crea pases (el webhook ignora `metadata.kind=donation`). Texto honesto: «de momento es gratis», nunca «gratis esta Navidad». Antes de activarlo, consultar con un gestor (Hacienda, normas de Stripe sobre donaciones). Prueba: `STRIPE_FAKE=1 DONATIONS_ON=1 PAYMENTS_OFF=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs donar`.
- Ayudante de mensajes (Gemini): `ASSISTANT_OFF=1` lo apaga sin tocar la clave (apagado desde el 1-dic por falta de saldo).
- Entornos: `desarrollo` (rama + servicio «Mensajeria-desarrollo» en Railway, almacén en memoria) y producción (rama `ccr-2a8d97cf-nbzebl` + `main`, Supabase real). Se prueba en desarrollo y se publica con fast-forward.

- Voces siempre en castellano de España. Nunca acento latinoamericano.
- Firma por mensaje en los portales de Reyes (`room_messages.signer`, migración `20261214000000_message_signer.sql`; `sender` sigue siendo `child|king|system`): en el portal de los tres (`reyes_magos`) el padre elige quién firma (`melchor|gaspar|baltasar|reyes`); en el de un solo Rey, solo ese Rey; en el resto de personajes no hay firma. «Los tres» (`reyes`) nunca lleva audio (CHECK en BD + 400 en la API). Reglas y textos en `lib/kings.ts`; las voces por Rey, en `VOICES` (`lib/voice.ts`, con `ELEVENLABS_VOICE_<REY>` como anulación); el audio se cachea por `hash(voz + modelo + texto)`. **Orden de despliegue: aplicar la migración en Supabase ANTES de publicar el código** (el código lee la columna `signer`). Pruebas: `node e2e/run.cjs firmas` (voz simulada con `VOICE_FAKE=1`) y `bash supabase/tests/message_signer.sh` (Postgres desechable).
- Web/PWA solo. Sin nombres, datos ni fotos de niños fuera de lo necesario; nunca niños en pantalla en redes.
- No crear PRs sin que se pidan. Sin cambios destructivos en Supabase sin confirmación.
- Los secretos (Railway, Stripe, claves de API) los pone el usuario; nunca pedirlos ni verlos en el chat.
- Nada que parezca «hecho con IA» a la vista: sin avisos de IA ni ✨ decorativos en la interfaz.
- Gasto de voz por portal (decisión del dueño, 2-dic): `lib/spend.ts` apunta cada audio de ElevenLabs en la tabla `voice_spend` (id del portal, tipo, caracteres; nunca texto ni nombre del peque) y `/metricas` lo muestra (total, hoy frente al tope, reparto y los 10 portales que más gastan). Los créditos son una estimación: calibrar `VOICE_CREDITS_PER_CHAR` con el saldo real de ElevenLabs.
- Correo y comentarios (decisión del dueño, 2-dic): el enlace de la familia es la única llave de los portales, así que se pide guardarlo por correo (`EmailLink` en la pantalla «portal abierto», `EmailNudge` arriba del panel y la página de la familia). Es opcional; las novedades son una casilla aparte, sin marcar y con versión (`CONSENT_VERSION`); el correo nunca se une al nombre del niño. El formulario «Cuéntanos qué mejorar» (`FeedbackForm`/`FeedbackButton`, `/contacto`, `POST /api/comentarios`, tabla `feedback`) solo vive en la zona de los padres y en `/contacto`, nunca en el portal del peque; avisa al dueño por correo (`NEXT_PUBLIC_CONTACT_EMAIL`, con «Responder» a la familia) y se lee en `/metricas/comentarios`. Nunca se guarda el token (la ruta se tapa) ni el nombre del niño. Prueba: `node e2e/run.cjs comentarios correo` (con `CHROMIUM_PATH` si hace falta).
- Contadores públicos de la portada (`portalesAbiertos`, `familiasAbiertas` en `lib/metrics.ts`): punto de partida (`PORTALES_BASE`, `FAMILIAS_BASE`, cambiables por variable) más un contador propio acumulado (`portal_creado`, `familia_nueva`), para que no bajen cuando los portales se borran. Se enseñan redondeados a la baja y solo desde 100. Se dice «familias», nunca «registradas»: no hay registro. Origen y botones: el origen de la visita (`?src=`, `utm_source` o la red de la que viene) se arrastra hasta `portal_creado` y `familia_nueva`; los clics de botones pasan por `/api/evento` con lista blanca (`trackClick`, `lib/clientEvents.ts`) y se ven en `/metricas` («Del origen al portal» y «Botones»). Prueba: `node e2e/run.cjs botones`.
- Métricas (`lib/metrics.ts`, `/metricas`): solo contadores propios sin cookies ni terceros (única excepción: la cookie firmada `lm_yo` que se pone al dueño al entrar al panel, para que su móvil no cuente; no sigue a nadie); nunca guardar IP, edad ni datos de niños. «Quién entra» (decisión del dueño, 4-dic): en cada visita a la portada se suma un contador anónimo de dispositivo, sistema, navegador, idioma y, si el hosting manda la cabecera (`cf-ipcountry`/`cf-ipcity`…), país y ciudad (`lib/visitorInfo.ts`, eventos `vis_*`, sección «Quién entra» de `/metricas`); sin IP ni texto del navegador, y enlazado en `/privacidad`. Además, al abrir un portal se guardan esas mismas etiquetas y el origen en `rooms` (`visit_*`, migración `20261204000000_rooms_visit.sql`, `createRoomAction`), para saber desde dónde abren los portales; se borran con el portal. Los portales anteriores se rellenan con su primer uso (`findRoomByToken` → `lib/roomVisit.ts`, solo si estaban vacíos, sin robots ni el móvil del dueño). Si el hosting no manda cabecera, país y ciudad quedan vacíos (comprobado el 6-dic en producción: 0 filas con país o ciudad; Railway no las envía). Mientras tanto, `vis_region` aproxima el país con la región del idioma del navegador (`es-MX` → México; `regionOf` en `lib/visitorInfo.ts`). Las mismas etiquetas se apuntan también al crear un portal (`pc_*`, `portal_creado`) y cuando el peque abre el suyo (`pa_*`, `portal_nino`), como contadores que no se borran con el portal; además `paje_vista` y `familia_vista` cuentan los accesos de los padres (y `paje_vista`/`portal_nino` guardan como origen el idioma del portal, `es`, `es_419`, `en`, `it`, `fr`, para la tabla «Por idioma del portal» de «Accesos y uso»), y `/metricas` suma «Accesos y uso» (mensajes y portales con actividad por día, `readUsage`). Para país y ciudad por IP haría falta una base offline (p. ej. `maxmind` + DB-IP, 16 MB, licencia CC-BY: pide atribución); no está instalada. Aviso «espera tu primer mensaje» (decisión del dueño, 6-dic): en el panel de los padres (`PajePanel`, solo en castellano) si el portal lleva más de 24 h y ningún mensaje de los padres; `roomCreatedAt` viene de `/api/rooms/<token>/messages` (solo al padre). Eventos `aviso_primero_vista` y `aviso_primero_clic` en «Accesos y uso». Nunca en el portal del peque. Aviso de apoyo (decisión del dueño, 8-dic): en el panel de los padres (`ApoyoAviso`, solo con `DONATIONS_ON=1`) a quien tiene 5 o más mensajes suyos; como mucho cada 30 días (`lm_apoyo_aviso`) y una vez por sesión. Eventos `apoyo_aviso_vista` y `apoyo_aviso_cerrar`. Nunca en el portal del peque. El panel va con `METRICS_TOKEN` y no se enlaza ni indexa.

## Marketing: el listón (decisión del dueño)

**Objetivo:** que la estrategia de marketing digital de Línea Mágica sea de nivel sobresaliente (matrícula de honor): rigurosa,
medible y bien documentada, y que sirva también como caso de estudio para el máster de marketing digital con IA del dueño.
Es una exigencia de calidad, no una promesa de resultados: nunca se inventan cifras ni se prometen ventas.

Toda propuesta de marketing (planes, calendarios, vídeos, anuncios, textos) debe traer, además de las piezas:

1. **Público y mensaje:** a quién habla (padres, 25-45, España), qué problema resuelve y una frase única de valor.
2. **Embudo con métricas reales:** de «han entrado» a «han comprado», con las cifras del panel `/metricas`, por red y por vídeo (`?src=`).
3. **Hipótesis y experimentos:** qué se prueba (gancho, nombre, regalo, hora, formato), cómo se mide y qué decisión se toma con el resultado.
4. **Calendario y recursos:** quién hace qué, cuánto tiempo y cuánto cuesta (créditos de generación, anuncios).
5. **Riesgos y límites:** plataformas (restricciones de anuncios, enlaces), legal (RGPD, menores) y la REGLA DE ORO.
6. **Registro de aprendizaje:** al cerrar cada semana, anotar qué funcionó, qué no y qué se repite, con datos.

Reglas que no se saltan por el marketing: la magia ante todo (sin explicar el truco en público), sin niños reales en pantalla,
sin datos personales ni de niños, y honestidad con los padres (lo que se promete en el anuncio existe en el producto).
