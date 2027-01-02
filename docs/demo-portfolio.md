# Demo pública de doble vista (portfolio)

Las dos pantallas del mismo portal a la vez, para incrustar en webs de Diego
(hoy, su portfolio en `diegodelacalle.vercel.app`): el visitante escribe como
los Reyes Magos en la vista de los padres y el mensaje llega —y suena— a la
vista del peque, que puede responder; la respuesta aparece en la de los padres.
Es el mecanismo real de los portales (mismos servicios, mismo tiempo real por
SSE con sondeo de respaldo), sobre UN portal demo compartido.

## URLs (listas para pegar en un iframe)

- Padres: `https://www.lineamagica.es/embed/demo/portfolio/padres`
- Peque: `https://www.lineamagica.es/embed/demo/portfolio/peque`

La sesión (`portfolio`) va fija en la propia URL: es la dirección de la sala
demo. Las dos vistas no necesitan sincronizarse entre sí; cada una resuelve la
misma sala en el servidor. Cualquier otra sesión devuelve 404.

En escritorio se muestran lado a lado; en móvil, apiladas (lo decide la web que
incrusta). Alturas sugeridas: la del peque, la de un móvil (~640-740 px); la de
los padres, parecida. Para que el micrófono funcione dentro del iframe
(dictado de los padres y notas de voz del peque), el iframe debe llevar
`allow="microphone"` — las rutas `/embed/*` ya delegan el permiso
(`Permissions-Policy: microphone=*`) y admiten cualquier origen en
`frame-ancestors` (como la prueba de voz `/embed/voz`).

## La sala demo

- Los Reyes Magos (los tres) y una peque ficticia, «Lucía». Jamás un portal de familia.
- El personaje lo fija `DEMO_CHARACTER_ID` en `lib/demo.ts` (`reyes_magos`).
  Al cambiarlo no basta con el código: la sala
  ya creada conserva su personaje, así que hay que borrarla de la base de
  datos (la fila de `rooms` con `visit_src = 'demo'` y sus `room_messages`)
  para que la siguiente visita la vuelva a crear con el personaje nuevo y su
  mensaje de bienvenida.

## Las tres voces (solo en la demo)

En los portales de verdad el trío habla con Melchor de portavoz; en la demo,
no: aquí los tres Reyes hablan, y es el escaparate de las tres voces.

- **El coro de apertura.** La primera nota de la sala es un «¡Hola!» con las
  tres voces mezcladas en un solo clip: se sintetiza en PCM (las muestras
  crudas sí se pueden sumar; el MP3, no), cada Rey entra a 0/120/240 ms con la
  ganancia equilibrada, y el resultado se guarda como WAV en el almacén de
  voces de la propia sala, como cualquier audio de la demo. Se genera una
  sola vez, al crear la sala; si el formato PCM no está disponible, no hay
  coro y la demo abre con la bienvenida, sin más.
- **Las respuestas, por turnos.** Cada nota de voz que genera la demo (la
  bienvenida y las respuestas que escriben los visitantes) se trocea por
  frases y cada frase la dice un Rey — Melchor, Gaspar, Baltasar, y vuelta —,
  con las síntesis en paralelo y los audios cosidos en UNA sola nota (el
  modelo de mensajes no cambia: un mensaje, un audio). El Rey que abre rota
  con cada nota de voz de la sala, así que hasta las respuestas de una sola
  frase van cambiando de voz. La lógica pura vive en `lib/demo.ts`
  (`splitSentences`, `assignDemoTurns`) y el camino en `addDemoKingReply`
  (`lib/demo-room.ts`): si los topes de voz saltan o una síntesis falla, se
  repliega al camino de siempre (una sola voz o texto) y la demo nunca se
  queda sin respuesta.
- **Coste:** una respuesta de N frases cuesta N síntesis (una por frase) en
  vez de una. Mandan los frenos de siempre: el tope diario de respuestas con
  voz (120, compartido), los topes globales por sala y de caracteres al día —
  que se comprueban igual antes de sintetizar — y los ritmos por IP y por
  navegador de la ruta.
- Sus tokens no están en el código ni en las URLs: se derivan en el servidor
  (HMAC) de un secreto ya presente en el entorno (`CRON_SECRET`, o en su
  defecto `PASS_SECRET` / `FINGERPRINT_SALT`). Sin secreto, la demo se apaga
  sola (404 y aviso en las páginas). Desde la demo no se puede listar salas ni
  alcanzar tokens reales: la API de la demo (`/api/demo/<sesión>/…`) solo sabe
  hablar de su sala, y no tiene rutas de borrar, editar, pase, PIN ni familia.
- Se crea sola la primera vez que se pide (con el coro de apertura y el
  mensaje de bienvenida de los Reyes, con voz si se puede), sin prueba que
  caduque; si algún día
  caduca, la siguiente visita la vuelve a crear igual.
- **Rotación**: cada vista enseña como mucho los últimos 40 mensajes. Al pasar
  la sala de 80 mensajes guardados, los más antiguos se borran (con sus audios
  y fotos) y quedan los últimos 40. La conversación nunca se queda vacía a la
  vista: el recorte conserva siempre el tramo reciente.

## Guardas de coste (cada respuesta con voz genera un audio de pago)

- Respuesta del personaje: máximo 300 caracteres (el esquema de los portales),
  filtro de contenido de la prueba de voz, 3/min por IP y 6/min por navegador,
  y **tope diario de 120 respuestas con voz** (`DEMO_DAILY_REPLY_LIMIT` lo
  ajusta sin tocar código). Además se aplican los topes globales de voz de los
  portales (por sala y de caracteres al día): si la voz no puede salir, el
  mensaje llega por escrito y la vista de los padres lo dice.
- Mensajes del peque: 20/min por navegador (texto, hasta 300 caracteres),
  notas de voz de hasta 60 s y fotos con los mismos límites y validaciones de
  firma que en un portal real.
- Sondeo y tiempo real con los mismos topes por sala que el resto de la API.

## Audio y autoplay (condición a tener en cuenta)

Los navegadores no dejan sonar audio sin un primer gesto en la propia vista:

- Si en la vista del peque aún no ha habido ningún toque y llega una nota de
  voz, NO suena sola: aparece una invitación grande («¡Los tres Reyes te han
  dejado un mensaje de voz! Toca para escucharlo»). El toque del sello de la pantalla
  de entrada también cuenta como primer gesto.
- Tras ese primer toque, las notas que lleguen suenan solas al llegar,
  encadenadas si vienen varias seguidas del mismo remitente (como en WhatsApp,
  con el reproductor compartido de siempre).
- Las notas del peque hacia los padres no suenan solas nunca: se escuchan
  tocándolas, como en el panel de verdad.

## También en la portada de lineamagica.es

La misma sala y las mismas dos vistas viven en la portada, justo tras el bloque
«Míralo en acción», en la sección «Pruébalo en vivo: escribe como padre,
escúchalo como tu peque» (`DemoDoble.tsx`). Allí la sección nace como fachada
ligera (titular, invitación y botón) y los iframes solo se montan al tocar
«Probar la demo en vivo»: en reposo no se hace ni una petición de la demo.

Medición propia de la portada (detalle/origen `web` en las tres listas de la
casa, para no mezclarla con la superficie del portfolio):

- `demo_doble_vista`: la fachada entra en pantalla (una por pestaña).
- `demo_doble_inicio`: se toca el botón y se montan las dos vistas.
- `demo_doble_ciclo`: con la demo abierta se completa el ciclo (mensaje nuevo
  del personaje y, después, respuesta del peque). La sección lo detecta
  sondeando la sala cada 5 s mientras está abierta (máx. 12 min). Como la sala
  es compartida, el evento certifica que el ciclo ocurrió a la vista de quien
  mira, no necesariamente que lo hiciera esa misma persona.

El tope diario de respuestas con voz (`DEMO_DAILY_REPLY_LIMIT`, 120/día) es
ÚNICO para las dos superficies — portada y portfolio comparten contador, además
de los topes globales de voz de los portales —: entre las dos no pueden gastar
más de ese techo en audios generados al día.
