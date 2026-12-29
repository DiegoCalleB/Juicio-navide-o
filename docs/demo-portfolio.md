# Demo pública de doble vista (portfolio)

Las dos pantallas del mismo portal a la vez, para incrustar en webs de Diego
(hoy, su portfolio en `diegodelacalle.vercel.app`): el visitante escribe como
Papá Noel en la vista de los padres y el mensaje llega —y suena— a la vista del
peque, que puede responder; la respuesta aparece en la de los padres. Es el
mecanismo real de los portales (mismos servicios, mismo tiempo real por SSE con
sondeo de respaldo), sobre UN portal demo compartido.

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

- Papá Noel y una peque ficticia, «Lucía». Jamás un portal de familia.
- Sus tokens no están en el código ni en las URLs: se derivan en el servidor
  (HMAC) de un secreto ya presente en el entorno (`CRON_SECRET`, o en su
  defecto `PASS_SECRET` / `FINGERPRINT_SALT`). Sin secreto, la demo se apaga
  sola (404 y aviso en las páginas). Desde la demo no se puede listar salas ni
  alcanzar tokens reales: la API de la demo (`/api/demo/<sesión>/…`) solo sabe
  hablar de su sala, y no tiene rutas de borrar, editar, pase, PIN ni familia.
- Se crea sola la primera vez que se pide (con un mensaje de bienvenida de
  Papá Noel, con voz si se puede), sin prueba que caduque; si algún día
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
  voz, NO suena sola: aparece una invitación grande («¡Papá Noel te ha dejado
  un mensaje de voz! Toca para escucharlo»). El toque del sello de la pantalla
  de entrada también cuenta como primer gesto.
- Tras ese primer toque, las notas que lleguen suenan solas al llegar,
  encadenadas si vienen varias seguidas del mismo remitente (como en WhatsApp,
  con el reproductor compartido de siempre).
- Las notas del peque hacia los padres no suenan solas nunca: se escuchan
  tocándolas, como en el panel de verdad.
