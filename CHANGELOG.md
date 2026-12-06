# Cambios por fecha

> Generado con `node scripts/changelog.mjs` a partir del historial de git (sin merges). No editar a mano; **no hace falta leerlo para trabajar**.

## 2026-12-06

- Acota la comprobación de alertas del spec correo a las de su propio tipo
- Añade pruebas unitarias de servicios, mide la cobertura con suelo en la CI y deja el lint sin avisos
- Actualiza los 12 specs e2e obsoletos, vacía STALE y arregla el fallo de /metricas sin clave de Supabase

## 2026-12-05

- Lote de limpieza: next 15.5.29 y vitest 5.1.2 (audit a 0), avisos de lint de 50 a 8, comentario de la puerta y notas de regla derogada en Marketing/SEO
- CI: e2e estables bloquean y 12 specs obsoletos corren aparte; calidad medida y regresiones descartadas
- Calidad: CI bloqueante, ESLint, Vitest, /api/health, logger único, ADRs, operaciones y README con arquitectura
- AGENTS.md: reescritura (producto, tracción, comandos, mapa, ahorro de tokens, reglas vigentes); detalle y regla de oro histórica pasan a docs/
- Páginas de personajes: la historia va justo debajo del titular, antes del botón y la cuenta atrás
- Verificación de Bing Webmaster Tools (msvalidate.01)
- Páginas de personajes: la historia va justo debajo de la cuenta atrás y se añade a las que no la tenían (en, it, fr, ca, eu)
- GEO: rastreadores de IA permitidos de forma explícita en robots.txt; hoja de medición semanal y registro
- GEO: desambiguación de marca (llms.txt, es-ES, WebApplication) y título del Apalpador con las búsquedas reales
- Portadas en/it/fr: las tarjetas de personajes llevan a su página
- Presencia: se muestra desde 3 familias
- Portada en español: bloque con acceso a los personajes de otros países
- Portadas en/it/fr: enlaces a los personajes de cada país (antes solo se enlazaban entre ellos)
- Gente conectada: histórico cada 5 minutos por país y pico diario en /metricas
- Presencia: cifra exacta siempre (sin «más de»)
- Presencia: se muestra desde 1 persona; cifra exacta por debajo de 10
- Presencia: el contador se guarda en Supabase (tabla presencia) para que cuenten todas las instancias
- Presencia: se muestra desde 5 personas (redondeo de 5 en 5)
- Presencia: el panel de los padres también late (cuenta en el «ahora mismo» sin enseñarse)
- Portada: «ahora mismo» cuántas familias hay en la web (general, redondeado, solo desde 20)
- Portada: la invitación a apoyar con donativo va antes que compartir
- Precios: la tarjeta de apoyo voluntario va antes de la de gratis por ahora
- Apoyo: quien no puede apoyar con dinero tiene los botones de compartir (WhatsApp y redes) en la portada y en /precios
- Tarjeta de compartir (WhatsApp y redes) en /precios y en la pantalla de gracias tras apoyar

## 2026-12-04

- Landings ca/eu: unidades de la cuenta atrás
- SEO: landings en catalán (Tió de Nadal) y euskera (Olentzero), borrador para revisión nativa
- Influencers: oferta sin «regalar» algo gratis (primicia, sorteo, colaboración)
- Guía y mensajes para contactar microinfluencers
- Marca «En temporada» en el selector a los personajes que llegan el 25 de diciembre
- Métricas: el origen real sustituye a «directo», «web» ya no es origen, portal sin origen = «Sin origen guardado», quita el contador muerto landing_nueva
- Pruebas magia al día (sin puerta ni pregunta de edad) y lista de revisión jurídica IT/FR
- Portadas /en, /it y /fr: cuenta atrás hasta Nochebuena
- Landings propias para Santa, el elfo y el Hada en inglés; Babbo Natale y el elfo en italiano; Père Noël y el lutin en francés. Cuenta atrás en todas menos el Hada de los dientes
- Diario público: la noche 1 ya no dice «Me llamo Chispa»
- Chispa solo para los vídeos promocionales: la web pública dice «el elfo travieso» (portada, landings, diario, Polo Norte, manifiesto, metadatos)
- SEO: título y descripción de la portada con «elfo travieso» en lugar de Chispa; diario igual
- SEO de marca: título de la portada empieza por Línea Mágica; Organization con sameAs, areaServed y alternateName
- AGENTS.md: el dueño deroga la REGLA DE ORO (4-dic-2026)
- Hada de los dientes: retrato definitivo (imagen del dueño) en los iconos
- Hada de los dientes (solo inglés): personaje, retrato provisional, selector y portada /en; inglés con ortografía de EE. UU.
- Correo del enlace: mensaje claro si la familia tiene PIN y la pantalla de portal abierto no pide otro PIN
- Portada en español: fila «Quién le escribe» con el retrato de cada personaje (enlaza a su página); el pie conserva solo los enlaces de los tres Reyes
- Cuenta atrás dentro del portal del peque y ideas del elfo (/ideas-elfo) indexables en el sitemap
- Cuenta atrás en la landing de cada personaje (con fecha escrita en el HTML); pruebas apalpador y reyes registradas en el ejecutor
- Backlog: análisis completo de keywords y cadenas de keywords; keywords.csv ampliado con cadenas y prioridad
- Backlog: ideas de SEO y contenido y pendientes del 4-dic
- Sitemap: fecha real de última modificación en la portada y en las landings
- Reyes Magos: chat con los tres a la vez, una página por Rey y historia en las páginas de la Befana y Saint Nicolas
- Apalpador: retrato definitivo (foto del dueño) en los iconos y la tarjeta para compartir
- Landings: sección con la historia detrás de cada personaje mágico
- Apalpador (Galicia): personaje nuevo y landing propia /chat-apalpador (perfil, avatar, retrato provisional, sitemap, llms.txt, prueba)
- SEO: portada más rápida en móvil (póster del vídeo en WebP: LCP 3,3 s → 1,6 s) y bases de keywords y de prompts de IA
- Portadas EN/IT/FR: retratos de los personajes en lugar de emojis
- San Nicolás: retrato provisional recortado (avatar, iconos y tarjeta para compartir)
- La Befana: retrato realista propio (avatar, iconos de la app y tarjeta para compartir)
- Contadores en EN/IT/FR: familias y portales por separado (IT/FR enseñaban los portales como familias)
- Los portales ya creados rellenan con qué se abren la primera vez que se usan (sin pisar nada, sin robots)
- Cada portal guarda con qué se abrió (dispositivo, sistema, navegador, idioma, origen, país y ciudad si hay) en rooms, sin IP
- Métricas «Quién entra»: dispositivo, sistema, navegador, idioma y, si el hosting lo manda, país y ciudad (sin IP)
- Idioma: todo el español se sirve como castellano de España y el selector queda en ES · EN

## 2026-12-03

- SEO: landings de Olentzero, Tió de Nadal, Befana y Saint Nicolas; html lang por ruta
- SEO: noindex por host en el middleware (no altera el 404 de portales borrados)
- SEO: landings por personaje, noindex por host, WebApplication/FAQ/Breadcrumb, OG, sitemap y prueba seo
- SEO: lastmod real del diario, x-default en hreflang, llms.txt con IT/FR/EN, lista de auditoría
- Abrir IT y FR: selector de idioma, portadas indexables, hreflang y sitemap
- IT/FR: etiquetas de momentos, titular del sello traducido
- magia: frases delatoras IT/FR
- Páginas legales IT/FR (borrador sin publicar)
- Portada y creación de portal en /it y /fr (borrador, noindex)
- Panel IT/FR en /paje
- Panel de los padres en italiano y francés (PanelItFr, solo texto)
- Portal del peque y formulario de creación en italiano y francés
- Retratos provisionales de la Befana y San Nicolás (dibujo vectorial propio)
- Personajes para Italia y Francia: la Befana (IT) y San Nicolás (FR), solo texto
- Personajes en italiano y francés: Babbo Natale / Père Noël y el elfo Chispa
- Idiomas: base para italiano y francés (tipos, validación, evento, restricción de sala)
- Portada del vídeo del elfo: añade el signo de interrogación de cierre del rótulo
- SEO: keyword research cualitativa por regiones (Papá Noel, elfo travieso, personajes locales)
- Zona de mayores: quitar la frase que delata la zona en /mayores (título, menú y botón de salir)
- SEO: JSON-LD Blog con una BlogPosting por noche contada en el diario
- SEO: canonical y JSON-LD (Organization, WebSite) en la portada; llms.txt con solo el mundo mágico
- SEO: noindex en la zona de mayores aunque la puerta esté apagada; sitemap sin fechas falsas
- Docs: apuntes de marketing y SEO del máster y plan de posicionamiento
- Diario: firma «Vuestro elfo travieso»
- Portada: «el elfo travieso» en lugar de Chispa en la frase principal
- Portada: número de familias que han abierto su portal (contador propio que no baja) y familias nuevas por origen

## 2026-12-02

- Diario de Chispa completo: las 24 noches visibles, páginas más cuidadas y contador de noches contadas
- Los padres pueden borrar el portal cuando quieran (apartado propio en Ajustes y botón en la página de la familia); la portada deja de decir «se borra solo»
- Métricas de origen hasta el portal y de botones (redes, compartir, instalar, idioma, vídeos, contacto)
- Portada: botón de WhatsApp para compartir (con ?src=wa y contador de clics) y sección «Compartir y redes» en /metricas
- Estructura más ordenada: botones y títulos comunes, barra superior compacta, portada, precios y crear más limpios
- El donativo pasa a llamarse «apoyo voluntario» (botón Apoyar, términos, Stripe e inglés «support»)
- Donativo: «…y a seguir mejorando 😄»
- Experimento del titular del donativo (A/B sin cookies) y tabla en /metricas
- Donativo: mensaje más cercano («¿Cuánto vale la ilusión de tu peque?»), honesto y sin culpa
- Precios: el donativo voluntario también sale en /precios (en modo gratis)
- Portada en inglés: contador de portales mágicos abiertos
- Portada: miniatura del segundo vídeo (Chispa con la llave mágica)
- Correo y comentarios: guardar el enlace por correo (portal abierto y panel), formulario «Cuéntanos qué mejorar», aviso al dueño y bandeja en /metricas
- Contador público de portales mágicos abiertos en la portada (acumulado, redondeado hacia abajo, desde 100)
- Portada: la tarjeta de apoyo lleva los iconos de todas las redes (Instagram, Facebook, TikTok, YouTube)
- Portada ordenada: sin chat de ejemplo ni chips, dos vídeos de Instagram deslizables, un solo bloque de apoyo (comentar, seguir, donar)

## 2026-12-01

- Voz propia de Olentzero (diseñada a medida, castellano de España)
- Retratos realistas de Olentzero y el Tió de Nadal (foto de perfil y iconos del portal)
- Olentzero (castellano/euskera) y Tió de Nadal (castellano/catalán): personajes, iconos, selector de idioma y prueba
- WIP: personajes Olentzero y Tió integrados, selector de idioma, panel en español
- WIP: idiomas ca/eu, textos de Olentzero y Tió, dibujos, migración
- Métricas: audios y minutos por portal (histórico) con reparto y top 10
- Control de gasto de voz por portal: tabla voice_spend, registro en cada audio y sección en /metricas
- Chat de los padres: la voz ya no va por defecto (se elige a mano) para ahorrar créditos de voz
- Compartir y donar a la vista: botón 💛 en el panel de padres y bloque en «Mi cuenta»; invitación dice «gratis por ahora»
- Donativo: el texto añade que también lleva mucho tiempo y trabajo
- Donativo visible: tarjeta en la portada bajo el vídeo y enlace «Colaborar» arriba (texto neutro)
- Portada: llamada a la acción bajo el vídeo (comentar en el reel y seguir el perfil), con contadores
- Portada: el reel de Instagram correcto (DgYZrDuoFRF)
- Portada: enlace «Cuéntanos qué te ha parecido en Instagram» bajo el vídeo (cuenta video_ig_clic)
- Portada: el vídeo sube bajo el título y es el reel de Instagram incrustado (se carga al pulsar, cuenta video_ver, MP4 de respaldo)
- Vídeo en la portada («Míralo en acción»): versión web 720p de 6,5 MB con «Gratis por ahora», sin descarga hasta pulsar; prueba videoportada
- Donativos voluntarios con Stripe (apagados con DONATIONS_ON), nunca crean pases; «Gratis por ahora» en vez de «Gratis esta Navidad»; AGENTS.md actualizado
- Ayudante de mensajes: interruptor ASSISTANT_OFF=1 para apagarlo sin tocar la clave de Gemini
- Panel de padres: cuadro de escribir más limpio (voz/texto, cuándo llega y 💡 Ideas); momentos, mensajes de ejemplo, ayudante, programar, travesuras y modo sorpresa dentro de la hoja Ideas
- Métricas: el móvil del dueño no cuenta (cookie firmada al entrar al panel)

## 2026-11-30

- Vídeos en el chat: los padres mandan un vídeo como el personaje y el peque lo ve en su chat y a pantalla completa
- Portada: la pregunta de Chispa va lo primero y más grande (casi nadie la contestaba abajo)
- Modo gratis (PAYMENTS_OFF=1): sin cobros ni límites y textos «Gratis esta Navidad»; el menú y la guía enlazan a /guia

## 2026-11-28

- Más portales y pagos: CTA en portada, bloque de confianza en /crear y /precios
- Apagar la puerta de adultos de 5 s
- Quitar la pregunta de la edad: accesos siempre visibles y puerta directa
- Guía: capturas reales del formulario, el panel y el chat en cada paso
- Guía paso a paso (/guia) en la zona de mayores, enlazada desde la portada, /prueba y /crear
- Entrada a la cuenta: redirección relativa (detrás del proxy iba a localhost)
- Portada guiada para quien dice ser mayor: pasos «Así de fácil» y botón «Crear el portal de mi peque»; entra sin pasos intermedios

## 2026-11-26

- Acceso a la cuenta solo con la pregunta de edad de Chispa (sin cuenta de cabeza ni bloqueos)
- Puerta de adultos: cuentas más fáciles (sin llevadas); 10 de cada 18 personas fallaban
- Papá Noel: retrato fotográfico realista en la sala del peque, el icono y la vista previa

## 2026-11-22

- Página «Pruébalo gratis» (zona de mayores): qué recibe el peque, 3 pasos, por qué es privado y botón de prueba. Métrica prueba_vista

## 2026-11-20

- Métricas: TikTok, Instagram y Facebook se reconocen por su navegador interno y el panel agrupa por red con desglose por vídeo
- AGENTS.md: se quita la regla de publicar en redes solo por la noche

## 2026-11-19

- Un pago, un pase: se quita el pase de regalo que se creaba con cada compra

