# SEO (y GEO) · Apuntes del Máster aplicados a Línea Mágica

> Fuente: temario SEO y «Posicionamiento en los LLM» del Máster BIG School (solo títulos de lecciones; el detalle son prácticas estándar *(general)*).
> **Aviso honesto:** nadie puede garantizar «el primer puesto siempre» en Google ni que ChatGPT, Gemini o Claude nos citen. Se puede **maximizar la probabilidad**, medirla y mejorarla. Este documento es la base; el plan de acción está en `Plan-SEO-Primer-Puesto.md`.
> **Límite que manda sobre todo:** la REGLA DE ORO de `AGENTS.md`. El SEO nunca puede obligar a explicar el truco en una página pública.

## 0. La tensión central: SEO vs REGLA DE ORO

Google y los LLM premian páginas que **explican con claridad** qué es el servicio y cómo funciona. Nuestro producto no puede explicar en público que los padres escriben. Reglas de resolución:

1. **Lo indexable (público) habla en voz del mundo mágico**: Papá Noel, los Reyes, el elfo travieso y el Ratoncito Pérez en primera persona, o descripciones del resultado («cartas y mensajes que llegan a tu peque»). Sin «app», «IA», «los padres contestan», «mensaje programado».
2. **Lo que explica el mecanismo** (`/guia`, `/prueba`, `/crear`, `/precios`, `/familia`, `/paje`) **no se indexa** (`noindex`, fuera del sitemap) y vive tras la puerta de adultos cuando esta se reactive. *Decisión del dueño 2026-11-28: puerta apagada; esas rutas hoy no están en el sitemap ni se enlazan a buscadores.*
3. **Pendiente de decisión del dueño:** ¿se admite una página indexable «para padres» (p. ej. «cómo mantener la magia de Navidad») redactada sin revelar el truco? Es lo que más necesitan las búsquedas de padres. Sin ella, el techo de posicionamiento comercial es bajo. Hasta que se decida: **no crear**.
4. Todo texto nuevo pasa `npm run test:e2e -- magia` y la pregunta del niño de 6 años.

## 1. Cómo funcionan los buscadores y los LLM

- **Búsqueda tradicional:** rastreo (crawl) → indexación → ranking por relevancia, calidad, autoridad y experiencia de página. *Crawl budget* importa poco en un sitio pequeño.
- **Búsqueda generativa (GEO):** el modelo recupera fragmentos de la web (o de su índice) y compone una respuesta citando fuentes. Citan páginas que **responden directo**, son **fáciles de extraer**, tienen **autoridad temática** y **menciones de marca** fuera de tu web.
- Orden de trabajo del máster: *Del SEO al GEO: panorama honesto → búsqueda generativa por dentro → qué hace que te citen (evidencia) → on-page y extractabilidad → off-page, marca y autoridad temática → medición → control técnico de crawlers → estrategia.*
- La base GEO **es** buen SEO: sin páginas indexables, claras y con marca conocida, no hay citas.

## 2. Keyword research (módulo de 20 lecciones)

Proceso: **intención** (informacional, transaccional, navegacional) × **etapa del journey** × **estacionalidad** × **dificultad**. Herramientas: Google Keyword Planner, Google Trends, Search Console, Ahrefs (optativo), AnswerThePublic *(general)*, sugerencias de Google/People Also Ask y preguntas reales a chats de IA.

Semillas a validar (⚠ sin volúmenes verificados; medirlas antes de decidir):
- **Transaccionales (padres):** «mensaje de Papá Noel personalizado», «carta de Papá Noel para niños», «mensaje de los Reyes Magos para niños», «vídeo/audio de Papá Noel para mi hijo», «elfo de Navidad que escribe a los niños».
- **Ratoncito Pérez (evergreen todo el año):** «carta del Ratoncito Pérez», «mensaje del Ratoncito Pérez», «Ratoncito Pérez diente».
- **Informacionales:** «ideas elfo travieso», «travesuras del elfo», «qué hace el elfo de Navidad cada noche», «cómo se llama el elfo de Papá Noel».
- **Estacionalidad:** pico Papá Noel nov-dic, Reyes 1-6 ene, Ratoncito Pérez constante. Planificar contenido **con 4-8 semanas de antelación** (hoy, 3-dic, ya vamos justos para Navidad; los Reyes y el Ratoncito Pérez dan más margen).
- **Concatenar** palabras clave (verbo/tipo de mensaje × personaje × lugar × situación) para encontrar colas largas.

Entregable por keyword: tabla `keyword · intención · volumen · dificultad · URL destino · estado` (hoja en `docs/seo/keywords.csv`, por crear).

## 3. Arquitectura web
- **Silos por personaje y evergreen:** `/` (marca) → `/diario-de-chispa` (diario, contenido fresco diario) → `/polo-norte` → futuras `/reyes` (ya existe la ruta), `/ratoncito-perez`, `/papa-noel`.
- Cada URL con **una intención y una keyword principal**; evitar **canibalizaciones** (dos páginas para la misma consulta).
- Profundidad ≤ 3 clics desde la portada; migas de pan donde aplique.
- Idiomas: existe `/en`. Si se mantiene, **hreflang** es-ES / en y no indexar traducciones pobres (SEO internacional).

## 4. SEO on-page
Por página pública:
- `title` 50-60 caracteres con keyword + marca; `meta description` 140-155 con gancho. Todo en tono mágico, sin revelar el truco.
- Un solo `h1`; `h2/h3` jerárquicos con subtemas y preguntas. («Mandamientos de los encabezados»: sin saltos de nivel, sin h usados como estilo.)
- URLs cortas, minúsculas, con guiones, sin parámetros (`?src=` es solo de medición: canonical a la URL limpia).
- Imágenes: nombre de archivo descriptivo, `alt` mágico y útil, WebP/AVIF, `width/height`, carga diferida salvo la principal.
- **Contenidos de valor:** E-E-A-T *(general)*: experiencia, autor identificable, fecha de actualización, contenido original (el diario de Chispa lo es). Evitar contenido duplicado/delgado.
- Enlazado interno: «teoría del primer enlace» (cuenta el primer enlace a una URL), anclas descriptivas, bloques de enlazado (relacionados al pie del diario).

## 5. SEO técnico
Estado actual del repo (`app/sitemap.ts`, `app/robots.ts`, `app/layout.tsx`):
- ✅ `sitemap.xml` solo con `/`, `/diario-de-chispa`, `/polo-norte`. ✅ `robots.txt` con `Disallow: /r/ /api/ /mayores`. ✅ `metadataBase`, OG y Twitter por defecto. ✅ `opengraph-image` y `manifest`.
- ⚠ **Mejoras:** `lastModified: now` en el sitemap miente (Google lo ignora si no es real): usar fecha de la última entrada del diario. Añadir `alternates.canonical` por página. **Verificado en el código (2026-12-03):** con la puerta apagada (`gateEnabled()` = `false`) el middleware ya no añade `X-Robots-Tag`, así que solo protege el `robots: { index: false }` de cada página. Lo tienen `/crear`, `/prueba`, `/guia`, `/familia/*`, `/paje/*`, `/pase/listo`, `/contacto`, `/demo/mensajeria`, `/metricas`. **Les falta** `/precios`, `/privacidad`, `/terminos`, `/ideas-elfo` (+ `/sin-tiempo` y `/[noche]`), `/pase` (raíz) y `/en`. `robots.txt` solo bloquea `/r/`, `/api/` y `/mayores`. `/ideas-elfo` explica cómo se montan las trastadas: si Google la indexa por un enlace, rompe la REGLA DE ORO. **Prioridad 0:** añadirles `noindex` (o que el middleware envíe `X-Robots-Tag` en rutas de mayores aunque la puerta esté apagada). No he tocado código.
- **Rendimiento (Core Web Vitals):** LCP < 2,5 s, INP < 200 ms, CLS < 0,1. Medir con PageSpeed Insights / Lighthouse (hay Chromium en el entorno). Vídeo de la portada: carga diferida y póster.
- **Datos estructurados (JSON-LD):** `Organization`/`WebSite` en portada; `Article`/`BlogPosting` en cada entrada del diario (con `datePublished`); `BreadcrumbList`; `FAQPage` solo si las preguntas son visibles y en voz mágica. **Nada que declare «app», «IA» o precio falso**. Validar con Rich Results Test. *(Speakable* opcional para asistentes de voz).*
- Indexación: dar de alta **Google Search Console** y **Bing Webmaster Tools** (verificación DNS o meta), enviar sitemap, inspeccionar URLs, vigilar cobertura. Bing alimenta a ChatGPT Search y a otros asistentes *(general)*: no es opcional.
- HTTPS, redirecciones 301 www ↔ no-www, 404 útil (`not-found.tsx` ya existe, que no rompa la magia), sin cadenas de redirecciones.
- **Dominio propio:** la autoridad se acumula en un dominio. Si hoy se sirve desde un subdominio de Railway, valorar dominio propio + redirección 301 desde el antiguo.

## 6. Off-page: enlaces y marca (módulos de enlaces + «Off-page, marca y autoridad temática»)
- **Linkbaiting:** el diario de Chispa, un calendario de adviento mágico, la «cuenta atrás de Reyes» compartible, el mapa del Polo Norte: contenido que enlazan blogs de crianza y medios locales.
- **Digital PR / menciones:** blogs de maternidad y padres, medios locales, agendas de planes navideños, directorios infantiles. Las **menciones de marca sin enlace** también cuentan para los LLM.
- Perfiles consistentes (misma descripción, nombre y enlace) en Instagram, TikTok, YouTube, Pinterest, Facebook, LinkedIn.
- **Prohibido:** comprar enlaces masivos o granjas (penalización; «Qué hacer si me penalizan»). Afinidad temática y calidad por encima de cantidad.
- Revisar perfil de enlaces (Ahrefs/Search Console) y desautorizar spam si aparece.

## 7. GEO: visibilidad en ChatGPT, Gemini, Claude, Perplexity y AI Overviews
1. **Permitir rastreo de los bots de IA en lo público** (decisión consciente): `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Google-Extended`, `ClaudeBot`/`Claude-SearchBot`, `Applebot-Extended`. Distinguir *entrenamiento* de *búsqueda en vivo*. Mantener `/r/` y `/api/` bloqueados. Revisar nombres vigentes en la documentación de cada proveedor (cambian).
2. **Extractabilidad:** respuesta directa en las 2 primeras líneas, párrafos cortos, listas y tablas, titulares en forma de pregunta, fechas visibles, datos concretos propios (p. ej. «X noches de diario»). HTML renderizado en servidor (Next.js lo cumple; no esconder contenido tras JS).
3. **`llms.txt`** *(estándar emergente, sin garantía de uso)*: índice breve de páginas públicas con descripción mágica; **sin** explicar el truco.
4. **Autoridad temática:** cubrir el universo (Navidad, Reyes, Ratoncito Pérez, elfo) con muchas páginas útiles que se enlazan entre sí.
5. **Consistencia de entidad:** mismo nombre «Línea Mágica», misma descripción en todos los perfiles, `Organization` con `sameAs`. Wikipedia/Wikidata solo si hay notoriedad real: **no forzar**.
6. **Medición** («Medición de visibilidad en IA»): lista fija de 20-30 prompts (p. ej. «¿qué servicios mandan mensajes de Papá Noel a niños en España?») lanzados cada semana en ChatGPT, Gemini, Claude y Perplexity; anotar si aparece la marca, si enlazan y qué fuentes citan. Registro en `docs/seo/geo-prompts.csv` (por crear). Es manual al principio; no inventar posiciones.
7. Tráfico desde IA: se ve en referrers (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`) → ya los recoge el origen de visita en `/metricas` (comprobar que se normalizan).

## 8. Blog / diario (módulo «Blog»)
- **Diario de Chispa = motor de contenido fresco**: una entrada diaria con título propio, `h1`, fecha, imagen con `alt`, 100-200 palabras y enlace al siguiente/anterior. Esto es SEO de frescura y linkbait a la vez, **y ya cumple la regla de oro**.
- Calendario editorial: 4-8 semanas antes de cada pico (Navidad, Reyes, Ratoncito Pérez estable). Brief por pieza: keyword, intención, estructura, enlaces internos, CTA mágico.
- Evitar canibalización (una keyword = una URL). Actualizar en vez de duplicar.

## 9. Imágenes, local e internacional (optativos)
- Imágenes: nomenclatura, `title`/`alt`, peso y formato, sitemap de imágenes. Marca de agua/copyright propio.
- Local: **no aplica** (servicio nacional). SEO internacional: solo si se mantiene `/en`; si no, `noindex`.

## 10. Medición SEO (sin romper el modelo sin cookies)
| Qué | Herramienta | Cookies web |
|---|---|---|
| Impresiones, clics, posición, consultas | Google Search Console | No |
| Indexación y consultas en Bing | Bing Webmaster Tools | No |
| Visitas, origen, embudo | `/metricas` propio (`?src=`) | No |
| Core Web Vitals | PageSpeed Insights / CrUX | No |
| Auditoría técnica | Screaming Frog (optativo), Lighthouse | No |
| Rankings y enlaces | Ahrefs (optativo, de pago) | No |
| Visibilidad en IA | Registro manual de prompts | No |
| GA4 / GTM | **No activar** sin decisión del dueño (banner de cookies y RGPD) | Sí |

## 11. Lista de comprobación rápida (auditoría)
- [x] Rutas de mayores con `noindex` en metadata (no solo en robots).
- [x] `canonical` por página y sin parámetros.
- [x] `lastModified` real en sitemap.
- [x] JSON-LD válido (`Organization`, `WebSite`, `BlogPosting`).
- [x] Un `h1` por página, jerarquía correcta.
- [x] `title`/`description` únicos y mágicos.
- [x] Core Web Vitals en móvil (medición de laboratorio local, 4-dic: portada LCP 1,6 s, diario 2,2 s, landings ~1 s, CLS 0; falta comprobar con datos reales de CrUX/PageSpeed).
- [ ] Search Console y Bing con sitemap enviado.
- [x] Bots de IA permitidos en lo público; `llms.txt`.
- [ ] Prueba `magia` en verde y revisión «niño de 6 años».

## 12. Landings por personaje y protección de entornos (2026-12-03)
- Rutas: `/chat-papa-noel`, `/chat-reyes-magos`, `/chat-ratoncito-perez`, `/chat-elfo-navidad` (copy en `lib/seoLandings.ts`, plantilla `components/seo/CharacterLanding.tsx`). Una intención por URL, `h1` único, 3 pasos, ejemplo de chat, ideas copiables, FAQ con JSON-LD `FAQPage`, `BreadcrumbList`, enlaces cruzados y desde la portada.
- La portada lleva título estable con keywords y `WebApplication` (con `offers` a 0 € solo mientras `PAYMENTS_OFF` esté activo).
- `noindex` automático por host (`lib/seoHost.ts`): `localhost`, `*.railway.app` distinto del dominio público y el entorno de pruebas (`ROOMS_STORE=memory`). Un dominio propio nunca se bloquea. `SEO_NOINDEX=1` lo fuerza; `SEO_NOINDEX=0` solo desactiva la regla del entorno de pruebas (e2e).
- Prueba: `node e2e/run.cjs seo` (HTML inicial sin JS: `h1`, canonical, OG, JSON-LD, sitemap, robots, host).
- Pendiente del dueño: alta en Search Console y Bing; enviar las 4 URLs nuevas («Inspección de URLs → Solicitar indexación»); decidir el dominio canónico (`www` vs sin `www`); medir Core Web Vitals.

## 13. IndexNow (Bing y ChatGPT Search, 2026-12-05)
- Diagnóstico del 5-dic: la web en vivo está técnicamente limpia (200, canonical, JSON-LD, robots, sitemap de 29 URLs, sin `noindex`), pero `site:` en Bing no devuelve ninguna página del dominio. El cuello de botella es el rastreo y la autoridad, no el código.
- `public/b1fa03f36aff5d3b4ceff3ed7338f940.txt` es la clave de IndexNow (pública por diseño, no es un secreto). `scripts/indexnow.mjs` lee el sitemap en vivo y avisa a Bing: `node scripts/indexnow.mjs --dry` para ver qué enviaría, sin flag para enviar, o con rutas (`/chat-papa-noel`) para avisar solo de esas. Se niega a enviar si la clave no está desplegada.
- Cuándo lanzarlo: tras desplegar y cada vez que cambie o se añada una página pública. Google no usa IndexNow: allí sigue valiendo Search Console («Solicitar indexación»).
- En este sandbox de Claude hace falta `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`; en un ordenador normal no.

## 14. Colas largas (2026-12-05)
- Fuente: sugerencias reales del autocompletado de Google en español (www.google.com/complete/search, hl=es, gl=es) para cada personaje. **Son búsquedas reales pero sin volumen**: sirven para elegir temas, no para medir tráfico. Medir con Search Console.
- Hallazgos: mucha demanda de **textos para copiar** («carta del elfo travieso de llegada / bienvenida / despedida», «carta Ratoncito Pérez primer / último diente», «mensaje de Papá Noel personalizado gratis») y de preguntas («cuándo llega y se va el elfo», «qué regalar / para qué quiere los dientes el Ratoncito», «cuándo viene Olentzero / cómo se pronuncia»). Las búsquedas de «para imprimir / colorear» están saturadas de webs de plantillas: no se compite ahí.
- Hecho: 2 páginas nuevas, `/carta-elfo-travieso` y `/carta-ratoncito-perez` (6 cartas copiables cada una, FAQPage, sitemap, llms.txt, enlaces desde sus landings). Títulos y descripciones nuevos en `/chat-papa-noel` y `/chat-ratoncito-perez`, y 31 preguntas nuevas con respuesta directa en las 10 landings en español (`lib/seoLandings.ts`). `docs/seo/keywords.csv` recoge las keywords y su URL.
- Medir (2-4 semanas tras indexar): impresiones y clics por URL en Search Console y portales con `?src=carta-elfo` / `?src=carta-ratoncito`. Decisión: si las cartas traen clics, hacer lo mismo con Papá Noel y Reyes; si no, recortar.
- Pruebas: `node e2e/run.cjs seo` (212/212). Fallos previos y ajenos: `landing` («portada corta»), `ideas` («imagen sin sesión» y «mapa del sitio sin las ideas»), por decisiones del 4-dic.

## 15. Las 24 noches del elfo, al sitemap (2026-12-05)
- Hallazgo (captura del dueño): Google ya indexa 29 páginas de `lineamagica.es`, entre ellas `/ideas-elfo/<noche>`, que no estaban en el sitemap. Mi comprobación desde el sandbox (0 resultados) era un falso negativo: **fiarse de Search Console y del navegador real, no de bots**.
- El problema ya no es de indexación sino de **posición**. Las noches son las mejores páginas de cola larga («ideas elfo travieso», «elfo travieso papel higiénico»…).
- Hecho: las 24 noches en `sitemap.xml`; título `Idea de elfo travieso: <título>` y descripción con la búsqueda al principio; bloque «Más ideas de elfo travieso» en cada noche (4 noches siguientes + `/ideas-elfo` + cartas + chat); enlaces desde el pie de la portada (ideas, cartas del elfo y del Ratoncito), una sección en `/diario-de-chispa` con 6 noches, el índice `/ideas-elfo` y `/carta-elfo-travieso`.
- Pruebas: `seo` 216/216; `ideas` 45/46 (el fallo restante es el de la puerta de mayores apagada, anterior). Se actualizaron dos pruebas de `ideas` que asumían las ideas en la zona de mayores.
- Medir: en Search Console, «Rendimiento» filtrado por `/ideas-elfo/` y la columna «Posición» (las que estén en 11-20 son las que más rinden con un buen título y enlaces).
- **Corrección importante (mismo día):** `next.config.ts` enviaba `X-Robots-Tag: noindex, nofollow` en **todo** `/ideas-elfo/*` (incluido `/ideas-elfo` y `/sin-tiempo`, que el sitemap ya listaba desde el 4-dic). La decisión del dueño no se había aplicado en esa cabecera y la prueba solo miraba la meta del HTML, no las cabeceras. Se quita `ideas-elfo` de esa regla (las fichas `/imagen` siguen en noindex) y la prueba SEO ahora comprueba las cabeceras de 5 URLs de ideas, la ficha de imagen y `/precios`/`/guia`. Lección: **comprobar siempre cabecera y meta**, y revisar tras publicar con `curl -I` en producción.

## 16. Segunda tanda de mejoras (2026-12-06)
- **Auditoría automática:** `node scripts/seo-check.mjs` recorre todas las URLs del sitemap en vivo y comprueba estado, redirecciones, `noindex` (cabecera y meta), canonical, título, descripción, `h1`, JSON-LD y duplicados. Primera pasada en producción: 55/55 sin errores y 38 avisos de longitud (títulos > 60 y descripciones > 165). **Ejecutarla tras cada despliegue** (`--allow-noindex` en desarrollo).
- **Títulos y descripciones:** noches (`Idea de elfo travieso: …`, sin sufijo, ≤ 60), índice y «sin tiempo», portada, Apalpador, Reyes y Tió recortados. Quedan sin tocar los textos en inglés, italiano y francés.
- **Marcado:** las 24 noches llevan `Article` + `HowTo` (pasos, minutos y material) + `BreadcrumbList`. `/guia` lleva `HowTo` + `FAQPage` + `BreadcrumbList`.
- **`/guia` indexable** («Cómo funciona Línea Mágica: guía para padres»): es la página de entidad que faltaba para GEO y para «¿qué es / cómo funciona Línea Mágica?». Enlazada desde el pie de la portada y de las landings, en sitemap y en `llms.txt`. Si se reactiva la puerta de mayores, hay que sacar `/guia` de `ADULT_PATHS` (`lib/adultGate.ts`), o Googlebot recibirá una redirección.
- **Bloques por tipo en `/ideas-elfo`:** «fáciles y rápidas», «con papel higiénico», «con peluches», «con harina o azúcar», «en el baño» y «con comida», con enlaces a cada noche.
- **Plan de enlaces:** `docs/seo/enlaces.md` con objetivos reales (medios que ya listan ideas del elfo y apps de Papá Noel), plantilla de correo, Pinterest y calendario. **Es lo que más mueve ahora.**
- Pruebas: `seo` 226/226; `landing` 16/16; `ideas` 45/46 (el fallo restante es el de la puerta apagada).
- **Cartas de Papá Noel y de los Reyes** (`/carta-papa-noel`, `/carta-reyes-magos`): misma plantilla que las del elfo y el Ratoncito (6 cartas copiables con `[Nombre]`, FAQPage, sitemap, llms.txt, enlaces desde sus landings y el pie de la portada). Intención: «carta de Papá Noel para niños / personalizada», «respuesta de los Reyes a la carta», «cuando no llega un regalo». Mismo ciclo que las anteriores: medir en Search Console a las 2-4 semanas.
- Tras publicar: `node scripts/seo-check.mjs --strict` (producción: 0 errores y 0 avisos en las URLs del sitemap) y `node scripts/indexnow.mjs`.

## 17. Trabajo autónomo del 6-dic (noche) y avisos pendientes
- **Velocidad (Playwright, móvil, 4G lento y CPU ×4, producción):** LCP 0,76-1,54 s en guía, cartas, landings, ideas y noches; portada 2,48 s y diario 2,34 s (elemento principal = imagen, ya precargada); CLS 0 en todas. Sin cambios necesarios.
- **Entidad de marca:** `Organization` de la portada ahora lleva `description`, `disambiguatingDescription` («servicio web … de España; no es una aplicación móvil») y `contactPoint` (si existe `NEXT_PUBLIC_CONTACT_EMAIL`).
- **Correos de enlaces:** `docs/seo/correos-enlaces.md` (10 correos personalizados, sin destinatarios: no se pudieron leer las páginas de contacto).
- **Aviso para el dueño (registrador):** el reenvío de `lineamagica.es` (sin `www`) manda **cualquier ruta a la portada** (`/ideas-elfo/4` → `/`). Cambiarlo a reenvío «con ruta» (301) en el panel del registrador, o apuntar el apex a Railway.

## 18. Guías informativas y auditor ampliado (2026-12-06, tarde)
- **Auditor** (`scripts/seo-check.mjs`): ahora también comprueba cada `og:image`, imágenes sin `alt`, saltos de encabezado y **todos los enlaces internos** de las páginas del sitemap. Primer hallazgo real: `/ca/xat-tio-de-nadal` y `/eu/olentzero-txata` enlazaban a `/ca` y `/eu` (404) en las migas de pan y el JSON-LD. Arreglado (`CharacterLanding`); hay prueba.
- **4 guías informativas** (plantilla `components/seo/GuidePage.tsx`, datos en `lib/seoGuides.ts`), elegidas con autocompletado real de Google: `/nombres-elfo-travieso` (63 nombres por estilo), `/renos-de-papa-noel` (9 renos, Rudolph, dónde vive Papá Noel), `/cuento-ratoncito-perez` (versión libre del cuento de Luis Coloma e historia), `/historia-reyes-magos` (Evangelio vs. tradición, regalos, cabalgata). Cada una con `Article` + `FAQPage` + migas, sitemap, `llms.txt` y enlaces desde sus landings y cartas.
- Revisar con calma los datos históricos antes de promocionarlas (todos dichos con cautela: «según la tradición»; casa-museo en la calle Arenal, mosaico de Rávena del siglo VI, cabalgata de Alcoy, poema de 1823, Rudolph en 1939).
- Pruebas: `seo` 245/245.
- **Línea base** (`docs/seo/linea-base-2026-12-06.md`): Google indexa 29 páginas y Bing 1 (capturas del dueño); en cinco consultas objetivo no aparecemos aún, y los competidores son Quillbot y Etsy (cartas, nombres) y medios de tecnología (ideas). **Corrección de contenido:** las fuentes no coinciden en la fecha del cuento del Ratoncito Pérez (1891, 1894, 1902); la guía lo dice así y enlaza al original en Project Gutenberg. Se retiró de mi resumen la frase de que la reina pidió ayuda al ratón, que no se puede respaldar.
- **Guías de la carta que escribe el niño:** `/como-escribir-carta-reyes-magos` y `/como-escribir-carta-papa-noel` (cuándo se escribe, las 5 partes, ejemplos de 3 a 10 años, consejos y a dónde enviarla). Enlazadas con las cartas de respuesta, que son nuestro diferencial. Competidas: medir antes de insistir.
- **Cartas regionales** (`/carta-olentzero`, `/carta-tio-de-nadal`, `/carta-apalpador`): 6 cartas copiables cada una con la misma plantilla; FAQ con respuesta dinámica de precio (`__FREE__`: ahora `CharacterLanding` la sustituye también dentro de una frase, así ninguna página afirma «gratis» si se activan los cobros).
- **Script de publicación con puerta:** `deploy.sh` (en el scratchpad de la sesión, no versionado): desarrollo → auditor estricto → solo si 0 errores y 0 avisos, `main` → auditor en producción → IndexNow. Tras un despliegue anterior que pasó a `main` con 1 aviso por no parar la cadena, la puerta es ya obligatoria.
- **Índice `/recursos`** («Cartas, ideas y guías de Navidad para familias»): `CollectionPage` + `ItemList` con las 26 páginas de recursos por tema, en sitemap y `llms.txt`, enlazado desde el pie de la portada, de las landings y de las guías. Si se crea una página de recursos nueva, **añadirla también ahí** (`app/recursos/page.tsx`).
- **Primera posición medida (dueño, 6-dic):** puesto 22 en Google para «línea magica» (ver `docs/seo/linea-base-2026-12-06.md`), aún con el título antiguo de la portada.
- **Noches del elfo:** cada una lleva ahora 4 preguntas con respuesta sacada de sus datos (tiempo, material, lío y mensaje del elfo) y `FAQPage`; `Article` con `dateModified`. Las guías muestran «Actualizado el …» y llevan `datePublished`/`dateModified` (`CONTENT_UPDATED` en `lib/seo.ts`: subirlo solo cuando cambie el texto). El sitemap usa la fecha real de creación (6-dic) para las páginas nuevas.
- **Cierre (6-dic, 21:xx UTC):** las 24 noches van con su imagen en el sitemap (`image:image`) y un `alt` con «idea de elfo travieso» (Google Imágenes). Se actualizó la prueba antigua «sin sesión de mayores, la imagen no se sirve» a la realidad actual (puerta apagada: la ficha se sirve y lleva `noindex`): `ideas` 46/46 y `seo` 265/265, por primera vez sin fallos conocidos.
- **Reloj:** los despliegues de Railway sirven de referencia verificable (primero tras fijar el objetivo: 09:22 UTC; el último, 21:11 UTC). El `date` del sandbox coincide con Railway.
- **hreflang entre equivalentes** (`HREFLANG_GROUPS` y `landingAlternates()` en `lib/seo.ts`): Papá Noel (es/en/it/fr), elfo (es/en/it/fr) y Ratoncito/Tooth Fairy (es/en), recíprocos y con `x-default` en español. Si se crea otra landing equivalente en otro idioma, añadirla al grupo.
- **Caché de imágenes estáticas** (`next.config.ts`): 7 días + `stale-while-revalidate` en `/elfo`, `/video`, `/brand`, `/og`, `/icons` y `/guia/*.webp` (solo ficheros: `/guia` es también una página y sigue sin caché).
- **Auditor:** ahora comprueba también la reciprocidad de `hreflang` (error si no es recíproco). Pruebas: `seo` 267/267.
- **Última ronda (6-dic):** sin contenido mixto (`http://`) en 12 páginas clave; `robots.txt` no bloquea CSS/JS; el `Article` de las guías lleva `image` (su imagen de vista previa, comprobada). `seo` 268/268.
- **10 borradores de correo** de enlaces en el Gmail del dueño (ver `docs/seo/correos-enlaces.md`).
- **Pendiente solo del dueño:** enviar los correos, reenvío del dominio sin `www` en el registrador y Search Console (solicitar indexación y CSV del 12-dic).

