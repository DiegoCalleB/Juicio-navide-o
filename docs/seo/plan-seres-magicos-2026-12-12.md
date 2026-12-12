# Plan SEO por ser mágico y promoción rápida · 12 de diciembre de 2026

> Estrategia, sin cambios de código ni PR. Marco: `AGENTS.md` (REGLA DE ORO histórica, excepción de las landings SEO del 3-dic, «Marketing: el listón»).
> **Honestidad:** ninguna acción garantiza el puesto 1 en todas las búsquedas. Lo que sí depende de nosotros: que las páginas estén indexadas, sean las mejores respuestas para cada intención y tengan enlaces de calidad. Todos los volúmenes están **sin medir**; no se inventan cifras.

## 1. Inventario: qué ser tiene página hoy

| Ser | Público | Páginas (ES) | Otros idiomas / regiones | Hueco |
|---|---|---|---|---|
| Papá Noel | España | `/chat-papa-noel`, `/carta-papa-noel`, `/como-escribir-carta-papa-noel`, `/renos-de-papa-noel` | `/it/babbo-natale`, `/fr/pere-noel`, `/en/santa-claus` | Sin página de «llamada/videollamada» (no ofrecemos vídeo: no prometer) |
| Reyes Magos | España | `/chat-reyes-magos`, `/carta-reyes-magos`, `/como-escribir-carta-reyes-magos`, `/historia-reyes-magos` | — | Sin cuenta atrás propia (`cuándo vienen los reyes`, `cuántos días faltan`) |
| Rey Melchor / Gaspar / Baltasar | España | `/chat-rey-melchor`, `/chat-rey-gaspar`, `/chat-rey-baltasar` | — | Bajo volumen; útiles como cola larga |
| Ratoncito Pérez | España | `/chat-ratoncito-perez`, `/carta-ratoncito-perez`, `/cuento-ratoncito-perez` | `/en/tooth-fairy` | Sin página «qué deja / cuánto deja» (está en la FAQ, no como página) |
| Elfo travieso (Chispa) | España | `/chat-elfo-navidad`, `/carta-elfo-travieso`, `/nombres-elfo-travieso`, `/ideas-elfo`, `/ideas-elfo/sin-tiempo`, `/diario-de-chispa`, `/guia` | `/en/elf`, `/it/elfo`, `/fr/lutin` | `/ideas-elfo` sigue en la zona de mayores: decisión pendiente (dueño, pendiente nº 2) |
| Olentzero | País Vasco y Navarra | `/chat-olentzero`, `/carta-olentzero` | `/eu/olentzero-txata` | Sin página de canción/origen propia |
| Tió de Nadal | Cataluña | `/chat-tio-de-nadal`, `/carta-tio-de-nadal` | `/ca/xat-tio-de-nadal` | Sin página «caga tió canción» |
| Apalpador | Galicia | `/chat-apalpador`, `/carta-apalpador` | — | **Sin versión en gallego**. La keyword research lo marca como hueco regional prioritario |
| La Befana | Italia | — (solo `/it/befana`) | `/it/befana` | Fuera de España: sin prioridad |
| San Nicolás | Francia / Cataluña-Países Bajos | — (solo `/fr/saint-nicolas`) | `/fr/saint-nicolas` | Fuera de España: sin prioridad |

**Resumen del inventario:** 9 seres tienen página en castellano o en alguna lengua. Los dos huecos reales en España son el Apalpador en gallego y la cuenta atrás de Reyes. El resto son cola larga o fuera del mercado.

**Lo que frena:** la indexación. El 5-dic `site:lineamagica.es` daba 29 resultados en Google y 1 en Bing (`docs/seo/linea-base-2026-12-06.md`). Search Console todavía no tiene datos en el repo. Sin Search Console no se sabe qué páginas entran.

## 2. Mapa de intenciones por ser

Leyenda: **I** informacional · **T** transaccional (quiere crear algo ya) · **E** estacional (fecha fija) · **CL** cola larga. Volumen: **sin medir** en todos los casos.

| Ser | Intenciones principales (ejemplos) | Preguntas que una IA respondería | Ventana |
|---|---|---|---|
| Papá Noel | T: «mensaje de papá noel personalizado», «carta de papá noel para niños». I: «cómo escribir la carta a papá noel», «dónde vive papá noel». CL: «carta de papá noel para mi hija» | ¿Papá Noel puede escribir a mi hijo? ¿Cómo hago una carta de Papá Noel? | Pico hasta el 24-dic. Después cae |
| Reyes Magos | T: «carta a los reyes magos», «carta a los reyes magos para imprimir». I: «historia de los reyes magos para niños», «cuándo vienen los reyes magos». CL: «respuesta de los reyes magos a la carta» | ¿Cuándo escribir la carta a los Reyes? ¿Qué pasa si no llega el regalo? | Pico 1-5 ene. Hoy ya crece |
| Ratoncito Pérez | I: «qué deja el ratoncito pérez», «cuánto deja el ratoncito pérez», «cuento del ratoncito pérez». T: «carta del ratoncito pérez para imprimir» | ¿Cuánto deja el Ratoncito Pérez? ¿Cuál es la historia del cuento? | Evergreen: sube con cada caída de diente |
| Elfo travieso | I: «ideas elfo travieso fáciles», «calendario elfo travieso 24 días», «cuándo se va el elfo». T: «carta del elfo travieso». CL: «nombre para el elfo travieso» | ¿Qué le hace el elfo a mi hijo cada noche? ¿Cuándo llega y cuándo se va? | Pico nov-dic. Tendencia en crecimiento en España |
| Olentzero | T: «olentzero carta niños». I: «canción de olentzero», «cuándo viene olentzero» | ¿Cuándo llega Olentzero? ¿Qué le escribo? | Pico 24-dic. Regional |
| Tió de Nadal | T: «tió de nadal mensaje». I: «caga tió canción», «cuándo se cuida el tió» | ¿Qué es el Tió de Nadal y cuándo se «caga»? | Pico 8-25 dic. Regional |
| Apalpador | T: «apalpador carta niños». I: «quién es el apalpador», «cuándo viene el apalpador», «pandigueiro» | ¿Qué es el Apalpador? ¿Cuándo viene? | Pico 31-dic. Regional, muy poco volumen |
| Befana / San Nicolás | I/T: «la befana messaggio bambini», «saint nicolas message enfants» | (fuera de España) | Befana: 6-ene. San Nicolás: 6-dic (pasado) |

**Preguntas para IA a respaldar (medir con `docs/seo/geo-prompts.csv`):** las seis de arriba más «¿qué es línea mágica?» y «¿hay un servicio para que Papá Noel escriba a mi hijo?». Hay que responder en la primera frase de cada página, con un dato verificable y sin prometer lo que la app no hace (no hay videollamada).

## 3. Prioridad: impacto, esfuerzo y estacionalidad (hoy 12-dic)

| # | Acción | Impacto | Esfuerzo | Ventana | Decisión |
|---|---|---|---|---|---|
| P1 | Reyes: cuenta atrás + respuesta directa en `/chat-reyes-magos` y `/carta-reyes-magos` | Alto (6-ene es el pico) | Bajo | Ya | Hacer ya |
| P2 | Papá Noel: refresco de títulos y primera frase de `/carta-papa-noel` y `/chat-papa-noel` | Alto | Bajo | Hasta el 23-dic | Hacer ya |
| P3 | Indexación: enviar sitemap en Search Console y Bing; «Solicitar indexación» para las 5 páginas de P1 y P2 | Alto (condiciona todo) | Muy bajo | Hoy | Hacer ya (lo hace el dueño) |
| P4 | Olentzero y Tió: FAQ y canción en su página (ya tienen las bases) | Medio | Bajo | Hasta el 24-dic | Después de P1-P3 |
| P5 | Apalpador en gallego (`/gl/...`) | Medio (hueco real, poco volumen) | Medio (texto + ruta nueva) | Hasta el 31-dic si se hace ya | Decisión del dueño (pendiente nº 6 del plan de regiones) |
| P6 | Ratoncito Pérez: página «qué deja / cuánto deja» | Medio, evergreen | Bajo | Todo el año | Hacer en enero |
| P7 | Elfo: decidir `/ideas-elfo` indexable (pendiente nº 2) | Alto en el año (tema más buscado) | Ninguno (decisión) | Ya | Decisión del dueño |
| P8 | Befana, San Nicolás, versiones EN | Bajo para España | Medio | Después de enero | No ahora |
| P9 | Hablar con Rey Melchor/Gaspar/Baltasar: enlazar desde `/chat-reyes-magos` | Bajo-medio | Bajo | Hasta el 6-ene | Hacer si sobra tiempo |

**Lo que depende de cada cosa:**
- **Código:** metadatos, sitemap, JSON-LD, enlaces internos, la ruta gallega (P1-P5). La web ya tiene la base; falta afinar.
- **Contenido:** las respuestas directas, FAQs, la cola larga y el diario. Es lo que más mueve las citas de IA.
- **Autoridad:** menciones externas (sección 5). Sin ellas, las páginas compiten solo con su propio texto contra medios y Etsy/Quillbot.

## 4. Promoción rápida · próximas dos semanas (12-25 dic)

Premisa: en dos semanas no vamos a ganar a medios ni a Etsy en búsquedas sin tráfico previo. Lo que sí se puede es llevar visitas directas, medir qué origen convierte (`?src=`) y conseguir un par de menciones de calidad que sirvan después para el SEO.

| Canal | Qué hacer | Esfuerzo | Coste | Plazo | Riesgo | Métrica de éxito |
|---|---|---|---|---|---|---|
| Redes propias (Instagram, TikTok, Facebook) | 3-4 piezas por semana, solo magia (sin truco, sin niños en pantalla), con `?src=` distinto por pieza | Medio (2-3 h/semana) | 0 € (+ créditos de generación si se usan) | Desde hoy | Bajo | Visitas con `?src=` y portales creados por origen (`/metricas`) |
| Comunidades de padres (grupos de Facebook de crianza, foros locales por barrio: San Blas, Canillejas, Las Rosas) | Aportar valor (ideas, respuestas) sin spam; enlace solo cuando lo piden o en su hilo de recursos, si el grupo lo permite | Medio | 0 € | Desde hoy | Medio: baneo si parece publicidad. Leer las normas de cada grupo y pedir permiso al admin | Portales creados desde `?src=grupos`. Objetivo: 10 visitas útiles por semana |
| Blogs de crianza y medios locales (digital PR) | Propuesta de artículo o dato: «la carta de los Reyes para imprimir», «qué pasa si el elfo no hace nada» (tono honesto). Sin pagar enlaces | Medio (1 h por contacto) | 0 € | 1 semana para respuesta | Medio: no todos contestan. Nunca reseñas pagadas | 2 menciones con enlace en 2 semanas. Enlaces que traigan visitas |
| Notas de prensa (medios locales de Madrid, prensa de consumo/familia) | Una nota por ángulo: «app para escribir cartas de Reyes desde Madrid», «la cuenta atrás de los Reyes sin spam» | Medio | 0 € o servicio de notas (~50-150 €) | Publicación en 3-7 días | Bajo-medio: los medios pueden no recogerla | 1 publicación con enlace |
| Pinterest (cartas imprimibles, ideas elfo) | Pines de `/carta-*` y `/ideas-elfo` con título de búsqueda. Pinterest rinde en Navidad y se indexa rápido | Bajo (1 h para 10 pines) | 0 € | Desde hoy | Bajo | Clics desde Pinterest (`?src=pinterest`) |
| YouTube Shorts (magia, clips de 15-30 s) | Clips del diario de Chispa, sin niños en pantalla y sin mostrar cómo se hace | Medio | 0 € | 1 semana | Bajo | Visualizaciones y clics al enlace de la descripción |
| Alianzas con otras webs de Navidad (no competidoras: crianza, juguetes sin marca, ayuntamientos) | Intercambio de contenido: un artículo propio a cambio de enlace en su página de recursos | Medio | 0 € | 2-3 semanas | Medio: pocas aceptan en diciembre | 1 alianza firmada |
| Google Ads (búsqueda, España, audiencia adultos, pujas por clic) | Una campaña con un grupo (carta de Reyes y Papá Noel). Sin audiencias de menores ni datos de niños | Bajo-medio (2 h para montar) | 20 € en total (única inversión de pago) | 1-2 días para aprobación | Medio: políticas de anuncios sobre menores | Coste por portal creado (`?src=google_ads_navidad`). Decisión: ≥3 portales y ≤7 € por portal para repetir |
| Meta Ads | No en este plan | — | 0 € | — | — | Se descarta con 20 €: la creatividad de vídeo pide más pruebas |

### Presupuesto de pago: 20 € en total (dato del dueño, 12-dic)

Con 20 € no compensa repartir. Un solo canal, una sola prueba:

- **Canal:** Google Ads, campaña de búsqueda en España, con palabras de intención clara («carta de papá noel para niños», «carta a los reyes magos para imprimir», «elfo travieso ideas»). Audiencia de adultos, sin segmentar a menores. Sin Meta: la creatividad de vídeo exige más pruebas que 20 €.
- **Estructura:** 1 campaña, 1 grupo de anuncios de carta de Reyes y Papá Noel, pujas por clic con tope bajo (0,15-0,25 €), enlace con `?src=google_ads_navidad`. Presupuesto diario limitado para que los 20 € duren hasta agotarse, sin subir nunca.
- **Pregunta que responde la prueba:** ¿los buscadores de pago llevan a `/crear` y se crea algún portal con poco dinero?
- **Métrica de decisión:** portales creados con `?src=google_ads_navidad` (`portal_creado`) y coste por portal. Si tras los 20 € hay al menos 3 portales y el coste por portal es de 7 € o menos, se repite. Si no, se para y el dinero se queda como reserva. Además se mira el CTR y el coste por clic en Google Ads, que dan señal aunque no haya portales.
- **Antes de lanzar:** revisar la política de Google Ads sobre contenido dirigido a menores. Ningún anuncio con niños en pantalla ni con promesas que la app no cumple.

Todo lo demás de la sección 4 es orgánico y sin coste. Es donde está el peso del plan.

### Métrica de decisión (resto de canales)

- Visitas y portales creados por `?src=` en cada canal orgánico, con revisión a los 14 días.
- Tasa de «3 días gratis» iniciados desde la portada (`clic_crear`) por origen.

## 5. Plan de autoridad externa (sin reseñas falsas ni spam)

| Tipo de sitio | Ejemplos (buscar en cada ciudad) | Qué ofrecer | Cómo se consigue |
|---|---|---|---|
| Blogs de crianza españoles | Blogs de madres/padres con sección de Navidad | Dato o guía propia, sin pagar | Contacto directo por correo con una propuesta concreta |
| Medios locales de Madrid | Secciones de planes con niños, agenda infantil | Nota con dato local | Nota de prensa, contacto con redactor de sección |
| Medios regionales (País Vasco, Cataluña, Galicia) | Diarios y radios locales en fechas de Olentzero, Tió y Apalpador | Pieza regional en euskera, catalán o gallego | Nota de prensa con el ángulo regional |
| Directorios y recursos | Directorios de actividades infantiles, listados de «cosas que hacer en Navidad» con criterio editorial | Ficha honesta con descripción y categoría | Solo los que no cobren por enlace o sean de ayuntamientos o asociaciones |
| Recursos educativos | Blogs de docentes con recursos de Navidad | Plantilla imprimible (carta) | Propuesta de uso en aula, sin venta |

**Prohibido:** reseñas falsas o pagadas, comprar enlaces, comentarios con enlace en foros, granjas de enlaces, contenido copiado. Cada enlace debe ser una mención real de alguien que la ha decidido.

## 6. Plan de 30 días (orden de ejecución)

| Semana | Tarea | Responsable | Entregable |
|---|---|---|---|
| S1 (12-18 dic) | P3: Search Console y Bing. Solicitar indexación de las 5 páginas de P1-P2 | Dueño | Cobertura en Search Console |
| S1 | P1 y P2: refresco de títulos, respuesta directa y FAQ en Reyes y Papá Noel | Código + contenido | PR de esas páginas (no lo abro aún: falta permiso de Diego) |
| S1 | Promoción: redes (3 piezas/semana), Pinterest, primeros contactos con blogs de crianza | Dueño (con apoyo) | Calendario de 2 semanas |
| S1 | Revisar la política de Google Ads sobre menores y montar la campaña en borrador (20 €) | Dueño | Campaña lista, sin lanzar |
| S2 (19-25 dic) | Lanzar la campaña de 20 € con `?src=google_ads_navidad`. Notas de prensa y pitch a medios locales | Dueño | Campaña activa con `?src=` |
| S2 | P4: Olentzero y Tió (FAQ) | Contenido | Páginas actualizadas antes del 24-dic |
| S2 | Decisión sobre `/ideas-elfo` indexable (pendiente nº 2) y sobre el gallego (pendiente nº 6) | Dueño | Decisión registrada |
| S3 (26 dic-1 ene) | Medir: GSC, `/metricas`, prompts de IA (`geo-prompts.csv`). Parar lo que pase el tope | Dueño | Registro semanal (plan §9) |
| S3 | P5: Apalpador en gallego, si se aprueba | Código + contenido | Página nueva |
| S4 (2-8 ene) | Pico de Reyes: cuenta atrás, enlaces internos desde Rey Melchor/Gaspar/Baltasar (P9) | Código | Enlaces internos |
| S4 | P6: página del Ratoncito («qué deja») | Contenido | Página nueva |
| S4 | Revisión de los 30 días: qué canal dio portales, qué entrada de SEO subió | Dueño | Registro y decisión para enero |

**Lo que no depende de nosotros:** cuánto tarda Google en reindexar, qué medio publica, y si alguien enlaza. Por eso el plan mide, no promete.

## 7. Riesgos y límites
- **REGLA DE ORO y `magic-safe-copy`:** cada texto público, anuncio y pitch se revisa antes de publicar. Anuncios sin niños en pantalla y sin truco.
- **RGPD / menores:** ningún dato de niños en segmentación de anuncios. Audiencia de adultos 25-45.
- **Plataformas:** políticas de anuncios sobre menores y magia infantil (revisar antes de lanzar).
- **Honestidad:** no prometer posiciones ni ventas. Si el coste por portal es alto, se para.
- **Estacionalidad:** la mayor parte del tráfico de Papá Noel llega antes del 24-dic. Lo que no esté indexado para entonces, se capta en la siguiente temporada (septiembre-octubre).

## 8. Decisiones pendientes del dueño
1. Presupuesto: 20 € en total, un solo canal (Google Ads). Confirmado por Diego el 12-dic.
2. ¿Permiso para abrir los PR de P1 y P2 (AGENTS.md: no abrir PR sin que lo pida)?
3. `/ideas-elfo` indexable: decidido por Diego el 12-dic («De conservador nada»). Pasa a sitemap.
4. ¿Apalpador en gallego ahora o en enero? (pendiente nº 6 de regiones)
5. ¿Enviar correos a blogs y medios desde una cuenta propia? (con su nombre o con el de la marca)

## 9. Siguiente paso
Diego decide el tramo y da permiso para P1 y P2. Mientras, Search Console (P3) lo puede hacer ya.
