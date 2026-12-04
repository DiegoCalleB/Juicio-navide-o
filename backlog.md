# Backlog

Ideas aparcadas. No están construidas ni verificadas.

## Monetización: DECIDIDO (12-nov)

- **Pasarela: Stripe** (Checkout, con Apple Pay y Google Pay). Claves en Railway, las pone Diego.
- **Gratis para todos: "Prueba mágica"**: 1 sala, texto y fotos sin límite durante 3 días. **Sin voz del personaje.** Al acabar, el aviso sale solo en el panel; el niño ve algo del personaje ("Papá Noel vuelve pronto"), nunca un muro de pago.
- **"Pase de Navidad"**: 3,99 € hasta el 1-dic, después 4,99 € (pago único). Hasta el 20-ene, todos los personajes, hermanos y salas ilimitadas (tope suave de ~10 salas por pase), sorpresas y **1 pase para regalar a otra familia** (motor viral). Se puede regalar (abuelos).
- **Sin cuentas**: tras pagar se genera un "enlace de pase" secreto (solo se guarda su hash), que llega en el recibo de Stripe. No guardamos correos.
- **Antiabuso (suave, nunca bloqueo duro por IP)**: marca en el navegador + huella cifrada (IP+UA con sal) con ~2 pruebas/mes por móvil. Aceptamos un 5–10 % de fuga.
- **Voz de los personajes: APAGADA en el lanzamiento** (decisión de Diego: si pronuncia mal, el niño lo nota). `NEXT_PUBLIC_ENABLE_VOICE` sin poner en Railway. Revisar más adelante solo con frases probadas a mano.
- Más adelante: Ratoncito Pérez ~2,99 €/año.
- Requisitos de Diego antes de cobrar: alta de autónomo o sociedad, condiciones de venta con IVA y casilla de renuncia al desistimiento (revisión de un abogado o una gestoría), cuenta de Stripe. Validar el precio con ~20 padres.

### App instalable, icono mágico y páginas compartibles (13-nov)
- **Icono nuevo** (`app/icon.svg` + PNG 192/512/maskable, apple-icon, favicon.ico): burbuja de chat con estrella dorada, cielo nocturno, destellos y rastro de polvo mágico. Iconos de cada personaje en `public/icons/characters/` (generados desde `RoyalAvatar`).
- **Instalable**: `public/sw.js` (solo página sin conexión; NO guarda salas ni enlaces), `public/offline.html`, `PwaRegister` (solo producción), `InstallApp` (botón en Android/PC y pasos en iPhone) en portada, familia y panel. **Manifiestos propios**: `/r/[token]/manifest.webmanifest` (la app se llama como el personaje y abre ese chat), `/paje/[token]/…` y `/familia/[token]/…`. Sin cachear, solo con el rol correcto.
- **Página pública /ideas-elfo** (24 noches, una URL por noche con su imagen de vista previa, compartir nativo/WhatsApp/copiar con utm_source, JSON-LD, mapa del sitio). `/?personaje=ID` deja elegido un personaje (enlaces de campaña).
- Verificado en producción (headless): el service worker se registra, controla la página y sin conexión sale el aviso, también en rutas secretas. **No verificado**: la comprobación de instalabilidad de Chrome (el Chrome sin interfaz de pruebas no procesa manifiestos). Probar en móvil real tras desplegar.
- Pendiente: analítica sin cookies que lea `utm_source`, foto real para la demo del elfo, vídeo de familia.

### Calendario, precios y portada de temporada (13-nov)
- **Precio:** 3,99 € todo el año (ya no sube a 4,99 € el 1-dic: ese día llegan los elfos, que es el pico de interés). **Black Friday: 2,99 € del 27 al 30 de noviembre**, automático (sin código), con aviso en la portada y la tarjeta del Pase. Sin "antes X €" tachado (riesgo legal por el precio previo; consultar gestoría). Configurable: `PASS_PRICE_CENTS`, `PASS_PRICE_BLACKFRIDAY_CENTS`, `BLACKFRIDAY=0`, `BLACKFRIDAY_FROM/UNTIL`.
- **Portada por fases** (`lib/brand.ts`): 1-nov→30-nov "Prepara la llegada del elfo" (con cuenta atrás hasta el 1-dic, `ELF_ARRIVAL_DATE`), 1-dic→14-dic elfo en casa, 15→25-dic Papá Noel, 26-dic→6-ene Reyes, resto Ratoncito. Cambia titular, demo y personaje preseleccionado. Pruebas con `npm run test:e2e -- --now=ISO` (reloj simulado `FAKE_NOW`, solo con almacén en memoria).
- Pendiente: página pública SEO "24 trastadas del elfo" (los datos ya existen en `lib/characters.ts`), analítica sin cookies, foto real de una trastada para la demo, banco de vídeos para redes.

### Cambio (15-nov): familias y enlace de familia
- Cadena de enlaces **familia → panel de cada sala → niño**: el enlace de familia (43 caracteres) reconstruye todos los paneles con HMAC y el `family_seed` de cada sala; la base de datos solo guarda huellas. Migración `20261115000000_families.sql` (`family_hash`, `family_seed`, `family_name`).
- Página `/familia/[token]`: lista las salas, abre cada panel, copia el enlace del niño, cambia el apodo, y recupera "Tus salas" en un móvil nuevo. El servidor no adopta enlaces de familia inventados (solo reutiliza uno si ya existe).
- Formulario: varios peques a la vez (hasta 5), desplegable "Tus peques", apodo opcional (dentro de la página, nunca en la dirección).
- El **pase cuelga de la familia**: al desbloquear una sala se desbloquean las demás y las nuevas nacen con él (tope: `rooms_limit` del pase, 10).
- Las salas anteriores a esta migración no tienen familia; siguen funcionando con su enlace de siempre.
- Sin hacer: enviar los enlaces por correo desde el servidor (falta dominio y Resend), código escrito a mano de recuperación, reenvío del enlace del pase.

### Cambio (14-nov): prueba para todos los hijos
- Cada familia puede preparar **una sala de prueba por peque, hasta 5 por móvil y mes** (`TRIALS_PER_DEVICE`, 5 por defecto), cada una con sus 3 días. Antes eran 2. El Pase sigue siendo lo que permite seguir después. Si más adelante se quiere una primera sala gratis para siempre (modelo B/C), está descrito en la conversación y no se ha hecho.

### Estado (13-nov): HECHO, falta activar
- Código listo y probado (E2E `--billing`, 27/27 con Stripe simulado): prueba de 3 días, bloqueo suave (el niño ve "se ha ido a preparar la magia", nunca precios), Pase con Stripe Checkout, webhook firmado e idempotente, pase guardado en el móvil, "Usar mi pase en esta sala", pase de regalo por WhatsApp, tope de 2 pruebas por móvil y mes.
- Pregunta "¿Ya lee?" al crear la sala (y editable en el panel): mayúsculas automáticas y consejos al escribir.
- Para activarlo: migración `20261113000000_reading_trial_passes.sql`, variables `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PASS_SECRET` en Railway, y el webhook en Stripe. Probar primero con claves `sk_test_`.
- Pendiente: limpiar pases caducados en el cron; el Ratoncito fuera de temporada usa el mismo "Pase de Navidad" (decidir nombre y precio propios); factura o recibo con datos fiscales (gestoría); revisar las condiciones de /terminos#pase con un abogado.

## Idiomas (13-nov): fases 1 y 2 hechas, falta la fase 3 (inglés)

- **Hecho:** `lib/i18n.ts` (detección por `Accept-Language`, cookie `lm-locale` con el selector 🇪🇸/🌎 de la portada, y diccionario `regionalize` español de España → Latinoamérica). La sala guarda su `locale` (migración `20261114000000_room_locale.sql`): padres y niño ven siempre el mismo idioma, aunque abran el enlace desde otro móvil. Stripe se abre en `es` o `es-419`.
- Palabras que cambian (ampliar en `WORDS` de `lib/i18n.ts`): móvil→celular, vosotros→ustedes, coche→auto, gafas→lentes, zapatillas→zapatos, "cogido"→"agarrado" (coger es vulgar en Latinoamérica), pasta de dientes→pasta dental.
- Pendiente de decidir: **la voz**. Si algún día se activa, las voces son de España (decisión de Diego: nunca latinas). Para el público latinoamericano habría que reconsiderarlo.
- Pendiente: precio y moneda para Latinoamérica (hoy siempre euros, 3,99 €/4,99 €); legal de cada país (México, Argentina, Colombia…) con un abogado; revisar con una persona latinoamericana el tono de los textos de los personajes; la imagen de vista previa (OG) y el manifiesto de la app siguen en español de España.
- **Fase 3, inglés:** otros personajes (Santa, Elf on the Shelf, Tooth Fairy; sin Reyes), catálogo de textos aparte, otra marca y dominio, COPPA/UK AADC con abogado. Solo si España funciona.

## Monetización: notas previas

- **Cobro solo en el panel de los padres** (`/paje/…`). El niño nunca ve avisos de pago:
  - Las rutas de pago aceptan solo el token de padres (con el del niño → 404).
  - La pasarela devuelve a los padres a su panel; el pago se asocia a la sala por su id interno, nunca por el token.
  - Se bloquea solo lo que decide el padre (voz del personaje, vídeo de reacción, personajes extra, duración del historial). El texto y las fotos del niño funcionan siempre, para no romper la ilusión.
  - Candado discreto en el panel, no carteles grandes (el niño podría ver el móvil).
- **Base técnica independiente de la pasarela**: columna `plan` en la sala (migración), control de funciones en el servidor, esqueleto de checkout y webhook idempotente.
- **Pasarela**: Stripe (más barato, IVA a cargo nuestro) frente a un intermediario como Lemon Squeezy o Paddle (más caro, ellos declaran el IVA). Valorar Bizum (Redsys) para España. Todo sin datos de conversión: hay que medirlo con una tanda pequeña de familias.
- **Momento del cobro**: justo después de que los padres vean la reacción del niño al primer mensaje.
- Modelo: "Pase de Navidad" por sala (hipótesis 3–5 €), recuerdo digital aparte, sala-regalo para abuelos y tíos, suscripción Ratoncito Pérez todo el año, campañas B2B. Sin publicidad en el chat del niño.
- Cuidado con: sociedad e IVA de la UE, desistimiento de 14 días en contenido digital, y el coste de voz, que crece con la viralidad.

## Limpieza del Supabase heredado (verificado el 4-nov, pendiente de decidir)

- Bucket público `evidence` con política `evidence_insert_public` (INSERT anónimo, 256 KB): quedó del "Juicio Navideño". Con la clave anon (pública) cualquiera puede subir archivos. La app actual no lo usa. Eliminar política y bucket.
- Tablas `trials` y `signatures` (1 fila cada una) también son del proyecto antiguo.
- `rooms.expires_at` tiene por defecto 45 días en la base de datos; la app lo fija ella misma (hasta pasadas las fiestas), pero conviene no depender de ello.

## Producto

- **Audio, por decidir**: notas de voz del niño como casilla por sala al crearla (hoy están activadas siempre), retención más corta para ellas (7 días) y voz del personaje como función de pago. Debe valer para niños que aún no leen.

- **Regla**: las voces de los personajes son siempre castellano de España, nunca latinas. Si ninguna candidata convence (Papá Noel y el Ratoncito siguen provisionales), diseñar una voz a medida en ElevenLabs.

- La ruta de los padres sigue llamándose `/paje/…` por dentro (nadie la ve más que los padres). Renombrarla a `/padres/…` exigiría migrar los enlaces ya compartidos.

- **Agenda mágica**: una sola entrada para el niño con varios contactos (Papá Noel, Reyes, Ratoncito Pérez) y un único panel para los padres. Hoy cada personaje es una sala aparte con su enlace. Solo merece la pena si los padres usan la app más allá de la Navidad.
- Voz del Ratoncito Pérez: la elegida (Lulu, acento latinoamericano) es provisional; probarla y, si hace falta, cambiarla con `ELEVENLABS_VOICE_RATON_PEREZ`.
- Más personajes por temporada (Conejo de Pascua, cumpleaños…).

- Notificaciones push a los padres (en iPhone solo con la PWA instalada).
- Personaje **Ratoncito Pérez**.
- Cuenta atrás "faltan N días" en la sala del niño.
- Varias réplicas: bus en tiempo real compartido (Supabase Realtime o Redis).
- Endpoint de salud (`/api/health`).

## Pendiente de verificar

- Los mensajes programados dependen del servidor: con Supabase real, comprobar que se entregan a su hora y que "cancelar" borra la fila.
- La política de borrado cambió (mínimo 45 días o pasadas las fiestas): revisar los textos legales con un profesional.

- Supabase real de extremo a extremo (esquema, triggers, permisos, advisors).
- Móviles reales (iPhone y Android) y WebKit.
- Voz definitiva de Papá Noel (`ELEVENLABS_VOICE_PAPA_NOEL`).
- Revisión legal de privacidad y términos.
- Prueba de carga real y plan de escalado para el 24–25 de diciembre.

## Ideas de magia (propuestas, sin decidir)

1. **Ficha mágica** (prioridad alta). Al crear la sala, los padres rellenan cinco datos: mascota, juguete favorito, mejor amigo, algo que aprendió este año y algo que le da miedo. Las plantillas los usan ("he visto que este año aprendiste a montar en bici"). Lo específico que solo sabe el niño hace que se lo crea más que algo genérico.
2. **Carta ritual.** El niño escribe o dicta su carta, la mete en un sobre con sello y la ve volar. Papá Noel contesta con otra carta que se despliega. Los padres reciben la lista de regalos ordenada, que les sirve para comprarlos.
3. **Libro de los niños buenos.** Pantalla en la que Papá Noel enseña la página del niño, con su nombre, lo bueno que ha hecho (lo escriben los padres) y un sello. Se abre como un libro. Muy compartible.
4. **Acciones para el niño, no solo chat.** En Nochebuena dejar una zanahoria a Rodolfo, y a la mañana siguiente aparece mordida. Con el Ratoncito, dejar el diente bajo la almohada y aparece la moneda. Gestos pequeños con animación que hacen la app más un juego.
5. **Trineo en directo.** El 24 de diciembre, cuenta atrás y mapa estilizado ("Papá Noel ya sobrevuela tu ciudad"). Sincronizado con los mensajes programados.
6. **Pruebas físicas.** Biblioteca de imágenes y sellos para que los padres envíen "huellas de reno en la nieve" o "la galleta mordida", y un sello de Polo Norte para sus propias fotos.

**No hacer todavía:** vídeo de Papá Noel con cara animada. Es caro y un fallo de sincronización lo vuelve inquietante.

**Advertencia:** los padres deben escribir como personaje, no como padres. Una guía corta en el panel: contestar con calma, sin emojis, con pequeños errores y con unos minutos de retraso.

**Orden sugerido:** ficha mágica y carta primero (más impacto por menos esfuerzo).

## Ubicación en tiempo real (idea, NO construir sin revisión legal y de seguridad)

**Idea:** que el niño (o los padres) vean dónde está Papá Noel o el Ratoncito "en directo".

**Riesgos graves:**
- Compartir la ubicación real de un menor, aunque sea "de juguete", crea un riesgo de seguridad: cualquiera con el enlace podría saber dónde está el niño.
- El enlace del niño es una credencial de acceso. Si se reenvía o se filtra, la ubicación queda expuesta.
- El tratamiento de datos de geolocalización de menores es categoría de especial cuidado en el RGPD. Exige base legal, evaluación de impacto y consentimiento informado.
- Con un personaje que "conoce" al niño, una ubicación en vivo puede aprovecharse para contactar o seguirle, y sería difícil de justificar ante una familia o ante la prensa.

**Alternativa segura (la que sí tiene sentido):**
- Trineo en directo con una ruta **ficticia** (ver idea 5 de "Ideas de magia"): un mapa estilizado que avanza por el tiempo y por los mensajes programados, sin usar la posición real de nadie.
- Si algún día se quiere algo con la ubicación real, solo para los padres, con precisión de ciudad (no de calle), sin persistencia, sin enlace del niño y tras revisión legal y de seguridad.

**Decisión pendiente:** no construir nada de esto antes de la revisión legal.

## Modo audio (activar)

- Hoy la voz del personaje está detrás de `NEXT_PUBLIC_ENABLE_VOICE=1` (se lee al compilar: hay que redeployar). Necesita `ELEVENLABS_API_KEY` en el servidor. Con la variable apagada, el panel no muestra el selector "Nota de voz / Por escrito".
- **Decidido: apagada en el lanzamiento.** Antes: ¿activarla para todas las salas, o elegirla por sala (con cobro)? Con topes actuales: 40 respuestas por sala y día, 150.000 caracteres al día en total.

## Antes de desplegar (orden obligatorio)

- **Aplicar la migración `supabase/migrations/20261109000000_message_edit.sql`** en Supabase ANTES de desplegar el código: el código lee la columna `edited_at`. Sin ella, la app falla al leer mensajes.
- Retirado el "Juicio Navideño" (`/juicio`). Pendiente de decidir en Supabase: borrar las tablas `trials` y `signatures` y el bucket público `evidence` (son destructivos; hay que confirmarlos).

## Elfo travieso (Chispa): pendiente

- La voz (Dani, castellano) es provisional; no la he escuchado.
- Nombre "Chispa" propuesto por mí: cambiable en `lib/characters.ts`.
- El calendario programa los mensajes por escrito; la voz de 24 mensajes gastaría demasiado.
- Marca: evitar el nombre y el aspecto de "Elf on the Shelf". No usar frases de vigilancia o amenaza ("te vigilo para Papá Noel").
- Ideas siguientes: avisar a los padres por la noche con la escena de mañana, y una página para compartir fotos de travesuras sin la cara del niño.

- **Migraciones a aplicar antes de desplegar, por orden:** `20261109000000_message_edit.sql` y `20261110000000_elf_alias.sql` (nombre y género del elfo). Ambas son aditivas.
- El calendario ya no programa 24 mensajes escritos por nosotros: la app propone la escena y los padres escriben y eligen las fotos, programándolas para cuando quieran.

## Bloqueo de padres con PIN

- **Migración a aplicar ANTES de desplegar:** `20261116000000_parent_pin.sql` (columnas `parent_pin` y `pin_recovery` en `rooms`; aditiva). El código las lee.
- El PIN (4–6 cifras) y el código de rescate se guardan solo como hash (scrypt). Nadie, tampoco nosotros, puede recuperarlos: si se pierden ambos, no hay vuelta atrás.
- Con PIN, el servidor no envía NINGÚN dato del panel ni de la familia sin la cookie de desbloqueo (`lm_u_*`, httpOnly, firmada, 30 min). Punto único de control: `findRoomByToken`.
- Límite de intentos en memoria (5 fallos → 15 min, se duplica hasta 6 h). Vale con una sola réplica; con varias habría que moverlo a la base de datos.
- Bloqueo automático al volver a la app tras más de 1 minuto fuera. Botón 🔒 en el panel.
- En el móvil con PIN la portada solo enseña "Zona de los padres" (marca local `magic-lock`; no oculta nombres de peques ni salas).
- Límite honesto: durante los 30 minutos posteriores a meter el PIN, el panel está abierto en ese móvil.
- Pendiente: mencionar el PIN y la cookie `lm_u_*` en la política de privacidad si se revisa el texto legal.

## Diseño para ordenadores

- Portada a dos columnas desde 1024 px (texto y botón a la izquierda, demo a la derecha), planes en dos columnas, formulario centrado. En móvil sigue igual.
- Panel de padres: ventana de 4xl centrada con tarjetas de preparativos en dos columnas. Familia: salas en dos columnas (centrada si hay una). Sala del peque: marco de móvil centrado.
- Prueba `desktop`: sin desbordes horizontales a 1440, 1024, 768 y 390 px en 7 pantallas.
- Pendiente: lista de personajes del formulario en rejilla en escritorio; probar en un ordenador real con pantalla muy ancha (>1920 px) y en Safari.

## Las 24 trastadas (versión viral)

- Reescritas con los clásicos que más se repiten en internet (tirolina, pesca en el váter, láseres de lana, bigotes en las fotos, nevera con ojos, puerta envuelta, leche verde…), adaptadas a seguras y baratas. No hay un ranking oficial de "las más virales": es una selección editorial.
- Cada una: título con gracia, paso a paso, material, minutos, nivel de lío, "por qué arrasa" y mensaje del elfo. El panel de padres usa la misma fuente.
- Compartir: menú nativo con la imagen (Instagram, TikTok, estados), WhatsApp, Pinterest (con imagen vertical), Facebook, X, Telegram, copiar enlace y guardar imagen. Todo con utm_source. Etiqueta #TrastadasDelElfo.
- Imagen vertical 1000x1500 por trastada: `/ideas-elfo/N/imagen` (`?descargar=1` para bajarla).
- Ideas siguientes: compartir la foto real de la trastada desde el panel (sin la cara del peque), un reto en redes con premio, y medir en analítica qué red trae más visitas.
- 15 trastadas exprés ("sin tiempo / se me olvidó"): página `/ideas-elfo/sin-tiempo` con chuleta vertical para Pinterest (`/ideas-elfo/sin-tiempo/imagen`) y pestaña "⚡ Sin tiempo" en el panel de padres que rellena el mensaje.
- Ilustraciones con IA por trastada (elfo propio "Chispa", rojo, sin copiar el muñeco de la marca): `public/elfo/trastadas/N.jpg` (1024x768). Se convierten con `node scripts/elf-art.mjs <png> <noche>`. Si existe, sale en la lista, en la página de la noche (con "Ilustración creada con IA"), en la imagen para Pinterest y en la vista previa de WhatsApp. Generadas en Fish Audio (gpt-image-2, plan gratis: 3 al día).

## Ilustraciones de las 24 trastadas (hecho)
- Generadas con Gemini (gemini-3.1-flash-image) a partir de una imagen de referencia de Chispa (elfo rojo de fieltro, delgado, sin bufanda, botas marrón oscuro). Sin texto dentro de las imágenes.
- Archivos: `public/elfo/trastadas/1..24.jpg` (1024x768). Se muestran en la lista, la ficha, la imagen para compartir y la vista previa; la foto del chat de muestra de la portada es la de la trastada 10.
- Hecho (15-nov): ilustraciones de las 15 trastadas "sin tiempo" en public/elfo/sin-tiempo/<id>.jpg.

## Voz de los personajes (activada el 14-nov)
- Voces (las más usadas en castellano de la biblioteca de ElevenLabs): Papá Noel = Julio Alonso, Chispa = Johnny The Rogue, Ratoncito = Raquel; Reyes sin cambios (Luis, Antonio Lobo, Rafael). Modelo eleven_v3.
- Padres: «Con voz / Solo texto» por mensaje (voz por defecto) y «▶ Escuchar» antes de enviar (se reutiliza el audio al enviar).
- Prueba gratis: 3 mensajes con voz (servidor y panel). Pase: sin ese límite, con tope por sala/día (VOICE_ROOM_DAILY_LIMIT=40) y global (VOICE_DAILY_CHAR_LIMIT=20000).
- Saludo al abrir el sello: «¡Hola, {nombre}!» generado por sala + cuerpo pregrabado (public/voces/saludo). Elfa: sin saludo hablado (la voz es de chico) → pendiente voz femenina.
- El plan Creator de ElevenLabs no permite sobrecoste: sin créditos, todo va por escrito.
- Voces definitivas (15-nov): Papá Noel Ezequiel · Elfo diseñada (GaI7…) · Elfa Lía · Ratoncito Sara Martín · Melchor Arconte · Gaspar y Baltasar diseñadas (guardadas en la cuenta de ElevenLabs como «Linea Magica - …»). Verificado en producción: saludo y escucha previa funcionan.

## SEO y contenido: ideas siguientes (4-dic)

Ya hecho: landings por personaje con su historia (Papá Noel, Reyes, Ratoncito, Chispa, Olentzero, Tió, Apalpador, un Rey por página, Befana y Saint Nicolas), chat con los tres Reyes a la vez, sitemap con fechas reales (18 páginas leídas por Google el 4-dic).

**Orden sugerido: la 1 primero (volumen de búsquedas y fecha); ver el análisis de keywords de abajo.**

1. **«Carta a los Reyes Magos» y «carta a Papá Noel»** (mucho volumen cada diciembre). Página con modelo de carta para copiar, ideas y botón para que el personaje conteste por chat. Es el contenido que más conecta con el producto.
2. ~~San Nicolás en castellano~~ **Rebajada (4-dic):** la búsqueda posterior muestra que en España no hay tradición de San Nicolás (los regalos los traen los Reyes); la costumbre de los zapatos es de Países Bajos, Bélgica y Alemania. Solo merece la pena si se busca ese público. Ver el análisis de keywords más abajo.
3. **Santa Lucía (13 de diciembre)**, conocida en Suecia y el norte de Europa.
4. **Esteru (Asturias)**: otra tradición regional, con pocas búsquedas.
5. **«Cuándo vienen los Reyes / cuándo llega Papá Noel»** con cuenta atrás, fácil de compartir por WhatsApp.
6. **Páginas regionales «Cómo se celebra la Navidad en Galicia, el País Vasco o Cataluña»**, enlazando a Apalpador, Olentzero y Tió.
7. **Páginas para abuelos**: «un mensaje de Papá Noel para un nieto que vive lejos» (otra intención de búsqueda, poca competencia).
8. **Botón de WhatsApp «cuéntaselo a otra familia»**: WhatsApp es el origen que más trae.

### Pendientes de lo hecho hoy
- **Voz del Apalpador** (provisional: la de Olentzero) y **voz de los tres Reyes juntos** (provisional: la de Melchor; una sola voz para tres suena raro). Decidir y diseñar en ElevenLabs.
- **Apalpador en gallego** (hoy solo castellano con su «Bo Nadal»): exige idioma nuevo `gl`, migración de `rooms.locale`, textos propios y selector.
- Retrato de fieltro propio para el Apalpador: la foto actual lleva boina y pipa y se parece a Olentzero.
- **Search Console**: pedir indexación a mano de `/chat-reyes-magos`, `/chat-rey-melchor`, `/chat-rey-gaspar`, `/chat-rey-baltasar` y `/chat-apalpador`; revisar «Indexación de páginas» a los 3-4 días. Dar de alta Bing Webmaster.
- Rellenar volúmenes de `docs/seo/keywords.csv` (Keyword Planner o Trends) y medir cada semana `docs/seo/geo-prompts.csv`.
- Elegir dominio canónico (con o sin `www`) y revisar los Core Web Vitals reales (PageSpeed o CrUX).
- Revisar a mano las fechas y datos de las historias (Ratoncito Pérez hacia 1894, poema de 1823, etc.).

## Análisis de keywords y cadenas de keywords (4-dic)

**Límites, para no engañarnos:** no tengo acceso a Keyword Planner ni a Google Trends, así que **no hay volúmenes**: no se inventa ninguno. Lo de abajo sale de revisar quién posiciona hoy en Google para cada búsqueda (competencia observada), de la intención de cada búsqueda y de lo que ya hace el producto. La prioridad es una **hipótesis cualitativa** que hay que validar con Search Console, Trends y Keyword Planner (ver «Cómo validarlo»). Las búsquedas de la herramienta salen sesgadas a EE. UU. y a Latinoamérica: conviene repetirlas desde España.

### 1. Cómo se organiza (embudo)
- **Descubrimiento (informacional):** el padre busca algo que necesita ya («carta a los Reyes para imprimir», «ideas elfo travieso»). Mucho volumen, mucha competencia de medios grandes. Sirve para traer gente y llevarla al chat.
- **Solución (comercial):** el padre busca justo lo que hacemos («chat con Papá Noel», «mensaje personalizado de Papá Noel», «videollamada de los Reyes»). Menos volumen, intención de usar ya. Competencia: apps y servicios.
- **Marca y asistentes de IA:** «Línea Mágica» y las preguntas que se hacen a ChatGPT, Gemini o Perplexity (`docs/seo/geo-prompts.csv`).
- **Regla de la web:** cada cadena acaba en una landing con botón a `/crear`. Los textos de cada landing pueden explicar que los padres escriben los mensajes (excepción del 3-dic en `AGENTS.md`).

### 2. Cadenas de keywords (de la palabra madre a la cola larga)

**A. Carta a los Reyes Magos / a Papá Noel** · informacional · volumen alto (hipótesis) · competencia **alta**
- Madre: `carta a los reyes magos` → `carta a los reyes magos para niños` → `…para imprimir` / `…modelo` / `…plantilla` / `…para colorear` / `…con dibujos` / `…ejemplo` / `cómo escribir una carta a los reyes magos`.
- Salto al producto: `carta a los reyes magos online` → `escribir a los reyes magos` → `respuesta de los reyes magos` → `carta de los reyes magos a los niños`.
- Gemela: `carta a papá noel`, `carta a papá noel para imprimir`, `carta de papá noel para niños`.
- Quién posiciona: Quillbot, Guía Infantil, Educación 3.0, C&A, Canva, Slidesgo, QuéEs, OKDiario y una app de iOS. Son plantillas para imprimir: no ofrecen respuesta del personaje.
- **Ángulo propio:** «escribe la carta y que los Reyes te contesten», es decir, la carta + la respuesta. La respuesta no la ofrece casi nadie en la primera página (solo Quillbot trae plantillas de «respuesta de los Reyes»).
- Destino: página nueva `/carta-reyes-magos` (+ gemela de Papá Noel) con modelo para copiar y botón al chat. **Prioridad 1.**

**B. Hablar con Papá Noel o con los Reyes (nuestro negocio)** · comercial · volumen medio (hipótesis) · competencia **media**
- Madre: `hablar con papá noel` → `chat con papá noel` / `chat con papá noel para niños` / `mensaje personalizado de papá noel` / `carta personalizada de papá noel` / `llamada de papá noel` / `videollamada con papá noel`.
- Gemela: `videollamada con los reyes magos`, `mensaje de los reyes magos para niños`, `hablar con los reyes magos`.
- Quién posiciona: guías de medios (Infobae, Genbeta, Xataka, Digital Trends, Time Out), apps de llamada y videollamada (PNP, «Llamar a Papá Noel», «Habla con Papá Noel»), Iberia (videollamada con los Reyes, y con Papá Noel este año, con IA), Etsy (vídeos personalizados) y servicios de carta personalizada para encargar. Mucho contenido de Latinoamérica.
- Huecos que podemos ocupar: **castellano de España**, **chat escrito privado sin descargar nada**, **lo escribe la familia** (sin IA que improvise con el niño: los medios avisan de edad mínima de 13 años en ChatGPT y de datos que piden las apps) y **gratis por ahora**.
- Destino: ya existen `/chat-papa-noel` y `/chat-reyes-magos`. Faltan keywords «videollamada» y «llamada» en sus textos (no ofrecemos vídeo: no prometerlo; aclararlo en el texto). **Prioridad 2.**

**C. Elfo travieso** · informacional · volumen alto en diciembre (hipótesis) · competencia **alta**
- Madre: `elfo travieso` → `elfo travieso ideas` / `…fáciles` / `…para hoy` / `…calendario 24 días` / `trastadas del elfo` / `ideas elf on the shelf` / `qué hace el elfo cada noche`.
- Conexas: `cuándo se va el elfo` / `cuándo se quita el elfo`, `carta del elfo travieso`, `nombre para el elfo`, `el elfo de navidad que escribe a los niños`.
- Quién posiciona: OKDiario, Consumer, Xataka Android (ideas hechas con Gemini), ADSLZone, Merca2.0, Quillbot (carta del elfo), Compradicción, Maldita.es (advierte de menores en vídeos de TikTok).
- Ángulo propio: Chispa **escribe** al niño, no solo se mueve. Y calendario de 24 trastadas con foto (ya existe en `/ideas-elfo`).
- **Decisión pendiente del dueño:** `/ideas-elfo/*` está en la zona de mayores por la REGLA DE ORO y no sale en el sitemap. Es la cadena con más volumen de diciembre. Valorar ampliar la excepción de SEO a una versión pública de «24 trastadas del elfo» sin explicar que lo hacen los padres. Hoy se pierde todo este tráfico. **Prioridad 1 si se decide.**

**D. Ratoncito Pérez (todo el año)** · informacional y comercial · volumen medio y **constante** (hipótesis) · competencia **media**
- Madre: `ratoncito pérez` → `carta del ratoncito pérez` / `…personalizada` / `…para imprimir` / `nota del ratoncito pérez` / `qué deja el ratoncito pérez` / `cuánto deja el ratoncito pérez` / `primer diente ratoncito pérez` / `cuento del ratoncito pérez` / `casa museo del ratoncito pérez`.
- Gemela: `hada de los dientes` (más Latinoamérica).
- Quién posiciona: Colgate (varios países), QuéEs y Merca2 (contenido pagado de un servicio de cartas), servicio «Carta Personalizada».
- Por qué importa: no tiene temporada, así que da tráfico en enero-noviembre cuando lo demás se apaga. Preguntas como «cuánto deja» son muy buscadas por padres.
- Destino: `/chat-ratoncito-perez` más una pieza informativa («qué dejar y cuánto: guía del Ratoncito Pérez») con botón al chat. **Prioridad 2.**

**E. Personajes regionales** · informacional y comercial · volumen bajo y **sin competencia de chat** (hipótesis) · competencia **baja**
- Apalpador: `apalpador` / `el apalpador` / `quién es el apalpador` / `apalpador galicia` / `apalpador castañas` / `pandigueiro` o `pendigueiro` / `cuándo viene el apalpador` / `canción del apalpador` / `carta al apalpador`.
- Olentzero: `olentzero` / `quién es olentzero` / `canción de olentzero` / `cuándo viene olentzero` / `olentzero carta`.
- Tió de Nadal: `tió de nadal` / `caga tió` / `canción del tió de nadal` / `cómo se hace el tió` / `cuándo se da de comer al tió` (empieza el 8 de diciembre).
- Quién posiciona: turismo de Galicia, Mundo R, Escapada Rural, El Español, Voz Pópuli, El Cronista y webs de colegios. Todos explican la tradición; **ninguno ofrece un chat con el personaje.**
- Dato a corregir: las fuentes dicen que el Apalpador viene en **Nochebuena o en Nochevieja** y que también se llama Pandigueiro o Pendigueiro. Nuestros textos solo dicen Nochebuena: ampliar. (También: toca la barriga cuando duermen.)
- Destino: ya están las tres landings con su historia. Añadir el nombre alternativo y la fecha. **Prioridad 3** (poco volumen, pero gana fácil).

**F. Fechas y cuenta atrás** · informacional · picos muy cortos · competencia **media**
- `cuándo vienen los reyes magos`, `cuándo llega papá noel`, `cuántos días faltan para reyes` / `para navidad`, `cuándo se quita el elfo`, `a qué hora llegan los reyes`.
- Quién posiciona: medios generalistas y calendarios.
- Ángulo: página con cuenta atrás compartible por WhatsApp y botón al chat. **Prioridad 3** (fácil de hacer).

**G. Fuera de España** · comercial · competencia desconocida · **no priorizar**
- Italia: `lettera di babbo natale`, `la befana messaggio bambini`, `chat con la befana`. Francia: `lettre du père noël`, `saint nicolas message enfants`. Inglés: `santa claus message for kids`, `chat with santa`.
- Mantener lo que hay y medir. Decisión previa del backlog: no abrir más mercados hasta que España funcione.

**H. Marca y asistentes de IA**
- `línea mágica`, `linea magica chat`, `lineamagica.es`. Medir cada semana con `docs/seo/geo-prompts.csv` si ChatGPT, Gemini, Claude y Perplexity nos citan para «chat con Papá Noel para niños» y similares.

**I. Cadenas que NO se trabajan (choca con el producto o con la REGLA DE ORO)**
- `carta de despedida de los reyes magos`, `cómo decirle a mi hijo que los reyes son los padres`, `papá noel no existe`: es contenido para revelar la verdad. Aunque tenga mucho volumen, no encaja con la marca y atrae al público contrario.
- `regalos para niños`, `juguetes navidad`: intención de tienda, no es lo nuestro.

### 3. Prioridad (hipótesis, a validar)
| # | Cadena | Intención | Competencia observada | Ajuste al producto | Esfuerzo | Cuándo |
|---|---|---|---|---|---|---|
| 1 | A · Carta a los Reyes y a Papá Noel | informacional | alta | alto (carta + respuesta) | medio | **ya** (pico 26-dic a 5-ene) |
| 2 | C · Elfo travieso (si se amplía la excepción) | informacional | alta | alto | medio | **ya** (diciembre) |
| 3 | B · Hablar con Papá Noel o los Reyes | comercial | media | máximo | bajo (ajustar textos) | **ya** |
| 4 | D · Ratoncito Pérez (qué deja y cuánto) | mixta | media | alto | medio | enero (evergreen) |
| 5 | F · Cuenta atrás y fechas | informacional | media | medio | bajo | antes de Reyes |
| 6 | E · Regionales (nombres alternativos, fecha) | informacional | baja | alto | bajo | esta semana |
| 7 | G · Italia, Francia, inglés | comercial | desconocida | medio | alto | después |

### 4. Cómo validarlo (lo hace el dueño, gratis)
1. **Google Trends** (España, 12 meses): comparar `carta a los reyes magos`, `hablar con papá noel`, `elfo travieso`, `ratoncito pérez`, `apalpador`, `olentzero`, `tió de nadal`. Anotar el pico de cada una.
2. **Keyword Planner** (cuenta de Google Ads sin campaña): pegar las keywords de `docs/seo/keywords.csv` y rellenar `volumen`.
3. **Search Console** (ya está leyendo el sitemap): a los 7 y 28 días, ver consultas, impresiones, clics y posición de cada landing. **Decisión:** si una cadena tiene impresiones pero sin clics, mejorar título y descripción; si no tiene impresiones, mejorar contenido y enlaces.
4. **Bing Webmaster** (alimenta también a los asistentes de IA).
5. **Panel `/metricas`**: ver `google` en «Del origen al portal» y `portal_creado` por landing (`?src=`).

### 5. Métricas de éxito
- Páginas indexadas de las 18 del sitemap (meta: 18 en 4 semanas).
- Clics y posición media por cadena en Search Console (meta inicial: entrar en el top 20 de las colas largas B y E).
- Visitas con origen `google` y portales abiertos desde ellas (hoy: 5 portales y 3 personas el 3-dic; sirve de línea base).
- Citas en asistentes de IA (`geo-prompts.csv`), semanal.

### 6. Riesgos
- **Competencia:** los medios grandes dominan A y C. Se compite en cola larga y con la respuesta del personaje, no con la plantilla.
- **Estacionalidad:** el pico acaba el 6 de enero; el Ratoncito Pérez (D) es lo que sostiene el resto del año.
- **REGLA DE ORO:** cualquier página nueva pública debe pasar la prueba de «¿un niño de 6 años lo lee y sospecha?». Las landings de SEO tienen excepción; la portada y el portal del peque, no.
- **Promesas:** no prometer vídeo ni llamada (no los hacemos), ni «IA» (no la usamos). Gratis solo «por ahora».
- **Datos:** las fuentes de las fechas de las tradiciones son blogs y medios, no etnografía; revisar antes de publicar.

### 7. Siguientes pasos concretos (ordenados)
1. Decidir la excepción de `/ideas-elfo` (cadena C).
2. Crear `/carta-reyes-magos` y `/carta-papa-noel` (cadena A) con botón al chat. Añadirlas al sitemap, a `llms.txt` y a la prueba `seo`.
3. Ajustar textos de `/chat-papa-noel` y `/chat-reyes-magos` con «hablar con», «llamada», «mensaje personalizado» (cadena B), sin prometer vídeo.
4. Corregir el Apalpador: nombre alternativo (Pandigueiro o Pendigueiro) y fecha (Nochebuena o Nochevieja).
5. Pieza del Ratoncito: «qué deja y cuánto» (cadena D).
6. Página de cuenta atrás (cadena F).
7. Rellenar volúmenes y repetir este análisis con datos reales.

### Fuentes consultadas (competencia observada, 4-dic)
- [Quillbot: carta a los Reyes Magos](https://quillbot.com/es/blog/redaccion-de-cartas/carta-reyes-magos/), [Guía Infantil](https://www.guiainfantil.com/articulos/navidad/carta-a-los-reyes-magos-para-imprimir/), [Educación 3.0](https://www.educaciontrespuntocero.com/familias/plantillas-de-cartas-reyes-magos/)
- [Infobae: hablar con Papá Noel](https://www.infobae.com/tecno/2024/12/16/asi-puedes-hablar-con-papa-noel-en-espanol-para-pedirle-los-regalos-de-navidad-solo-activa-esta-ia/), [Xataka Móvil: videollamada de Papá Noel](https://www.xatakamovil.com/listas/como-recibir-videollamada-papa-noel-movil-estas-apps-emocionaran-a-pequenos), [videollamadas con los Reyes Magos](https://wwwhatsnew.com/2026/01/03/videollamadas-con-los-reyes-magos-la-propuesta-cordobesa-que-lleva-la-ilusion-al-movil-con-inteligencia-artificial/)
- [OKDiario: elfo travieso](https://okdiario.com/navidad/solo-necesitas-galletas-pasta-dientes-mejor-idea-elfo-travieso-que-dejara-tus-hijos-sin-palabras-15892486), [Xataka Android: calendario de trastadas](https://www.xatakandroid.com/inteligencia-artificial/mejores-ideas-para-elfo-travieso-he-sacado-gemini-asi-facil-montar-calendario-trastadas), [Maldita: elfo travieso y menores en TikTok](https://maldita.es/malditatecnologia/20241219/elfo-travieso-menores-videos-tiktok)
- [QuéEs: carta personalizada del Ratoncito Pérez](https://www.que.es/2021/10/28/una-carta-personalizada-escrita-por-el-ratoncito-perez-la-forma-de-mantener-la-ilusion-y-la-fantasia-en-los-ninos-que-estan-perdiendo-los-dientes/), [Colgate: cartas del Ratón Pérez](https://www.colgate.com/es-gt/oral-health/tooth-fairy/letter-ideas-for-the-mouse-perez)
- [Turismo de Galicia: el Apalpador](https://blog.turismo.gal/the-apalpador-galician-christmas-tradition/), [Mundo R: el Apalpador](https://blog.mundo-r.com/es/apalpador/), [Escapada Rural: el Apalpador](https://www.escapadarural.com/blog/papa-noel-gallego-nochevieja-apalpador/)
- [Qué.es: San Nicolás, 6 de diciembre](https://www.que.es/2025/12/06/san-nicolas-bari-santoral-6-diciembre/)

### Cuenta atrás por personaje (4-dic)
- Hecha en las landings (`components/seo/Countdown.tsx`, campo `countdown` de cada landing): Papá Noel (24-dic), los tres Reyes y el Reyes juntos (5-ene), Chispa (24-dic), Olentzero (24-dic), Tió (25-dic), Apalpador (24-dic, con nota de Nochevieja), Befana (5-ene) y Saint Nicolas (5-dic). El Ratoncito Pérez no la lleva (no tiene fecha). Hora de Madrid; se repite cada año.
- Hecho también dentro del **portal del peque** (`lib/daysUntil.ts`, `RoyalChat`, solo `LiveChildChat`, en castellano o inglés, desde 60 días antes): «Faltan N días para Nochebuena / la noche de Reyes / Navidad». No sale en euskera, catalán, italiano ni francés (faltan los textos) ni en el Ratoncito.
- Pendiente: página propia de fechas («cuándo vienen los Reyes»), cadena F del análisis de keywords.
- **Las 24 trastadas del elfo, públicas (4-dic):** `/ideas-elfo` y `/ideas-elfo/sin-tiempo` entran en el sitemap (cadena C), enlazadas desde `/chat-elfo-navidad`. Las 24 páginas por noche siguen fuera del sitemap.
