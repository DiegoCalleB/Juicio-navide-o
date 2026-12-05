# Marketing digital · Apuntes del Máster (BIG School, Máster de Marketing Digital con IA, 9.ª ed.)

> **Nota (2026-12-05):** la REGLA DE ORO que se cita en este documento fue **derogada por el dueño el 4-dic-2026** (`AGENTS.md` §6, `docs/regla-de-oro-historico.md`). Los pasajes que la mencionan son el marco **histórico** con el que se redactó y ya no restringen el diseño, los textos ni las redes; la estrategia de abajo no se ha reescrito y hay que revisarla con esto presente. Siguen vigentes: sin niños en pantalla, sin datos de niños y honestidad con los padres.

> Fuente: índice del campus (módulos y lecciones) pegado el 2026-12-03. **Solo tenemos los títulos de las lecciones, no su contenido.**
> Lo que sigue es el mapa del máster más cómo lo aplicamos a Línea Mágica. Cuando algo sea conocimiento general mío y no del temario, se marca *(general)*.
> Marco: `AGENTS.md` (§5 reglas vigentes y §10 «Marketing: el listón»). Nada de cifras inventadas ni promesas de ventas.

## 1. Mapa del máster

| Bloque | Qué cubre (por títulos) | Estado del alumno al pegar el índice |
|---|---|---|
| Introducción | Bienvenida, Fundae, Discord, doble titulación | 100 % |
| Primeros pasos | Datos, buyer persona, tipos de negocio, customer journey, SEO, email, publicidad y RRSS, KPIs | 100 % |
| Negocios digitales | Conversiones, plataformas, mercados, B2B/B2C, ejemplos reales | 100 % |
| Introducción a la IA | Chat → Agente, Projects, Skills, vibe coding, navegadores con IA, flujos | 0 % |
| Buyer persona · Propuesta de valor | Tipos, definición, errores, buyer persona con IA · problema, competencia, beneficios, ChatGPT como asistente | 25 % / 0 % |
| Social Media | Branding, Facebook, Instagram, TikTok, YouTube, X, LinkedIn, comunidades, estrategia RRSS | 12-90 % |
| **SEO** | Intro, keyword research, arquitectura, on-page, URLs, headings, contenidos, metadatos, enlazado interno, robots, sitemap, datos estructurados, indexación, blog, perfil de enlaces, linkbuilding/linkbaiting, adquisición de enlaces (impacto en LLMs y AI Overview), estrategia SEO | 0 % (desde 4-dic-2026) |
| SEM | Tipos de publicidad, Google Ads, Search, Display, PMax, Shopping, Demand Gen, YouTube Ads, Meta Ads, retargeting, estrategia SEM | 0 % (desde 11-dic-2026) |
| Inbound Marketing | Content marketing, plan de contenidos, funnel, marketing automation, email marketing | 0 % (desde 8-ene-2027) |
| Copywriting | Email, RRSS, Ads (AIDA, PAS, PPPP, 18 disparadores), landing pages | 0 % (desde 22-ene-2027) |
| Analítica | GA4, Google Tag Manager | 0 % (desde 22-ene-2027) |
| **Marketing digital con IA** | **Posicionamiento en los LLM (GEO)**, imágenes/vídeo con IA, redes con IA, SEO con IA, IA para SEM, email con IA, automatizaciones (Make), webs con IA | 0 % (desde 29-ene-2027) |
| TFM | Kick-off con cliente, SEO/SEM/EM/RRSS/branding, entregables, presentación | desde 12-feb-2027 |
| Optativos | Pinterest, Twitch, influencers, ecommerce, SEO local/internacional/imágenes, Search Console, Ahrefs, Screaming Frog, SEM avanzado, CRM, CRO, UX/UI, closer de ventas, Looker Studio, business cases | desde 19-feb-2027 |
| Bonus 6 · Growth | Experimentación, método científico, North Star Metric, sesgos, priorización, métricas de retención/monetización | desde 19-feb-2027 |

Para el caso de estudio (TFM) el entregable natural es **este mismo proyecto**: auditoría inicial → KWR → arquitectura → calendario → técnica → funnel → RRSS → medición.

## 2. Conceptos que usamos, aplicados a Línea Mágica

### 2.1 Público y mensaje
- **Comprador (buyer persona):** madres y padres de 25-45 años en España con hijos de 3-10 años que quieren alargar la ilusión de Navidad/Reyes/Ratoncito Pérez. *Dolor:* quieren que la magia se note «de verdad» sin montar ellos todo cada noche. *(Hipótesis: validar con entrevistas y con `/metricas`.)*
- **Usuario final:** el niño. **Nunca se le habla de marketing**; solo recibe magia (REGLA DE ORO).
- **Propuesta de valor (frase única, a probar):** «El elfo travieso, Papá Noel y los Reyes escriben a tu peque de verdad.» El problema: mantener la fantasía viva con un recurso que sorprende y es privado.
- **Competencia «que no siempre es competencia»:** cartas/vídeos personalizados de Papá Noel, el Elf on the Shelf, apps de llamadas, juegos y calendarios de adviento, y el propio «ya lo hago yo». Mapear en el TFM.

### 2.2 Customer journey / embudo (medible con `/metricas`)
`Descubrimiento (búsqueda, RRSS, IA) → Visita portada → clic «3 días gratis» → /crear → portal abierto → enlace guardado por correo → uso → apoyo voluntario / renovación`.
Métricas reales que ya existen: visitas por `?src=`, `portal_creado`, `familia_nueva`, clics de botones (`trackClick`), «Del origen al portal». **Pendiente:** definir la *North Star Metric* (propuesta: **portales con ≥1 mensaje respondido en 48 h**).

### 2.3 Redes sociales (reglas del proyecto)
- Se publica **la magia, no el truco**: el resultado («mirad lo que ha hecho el elfo esta noche»). Sin niños en pantalla, sin instrucciones.
- Estrategia por red: Instagram (reels + carruseles), TikTok (SEO de TikTok: palabras clave en texto en pantalla, descripción y voz), YouTube (títulos/miniaturas, CTR), Pinterest (ideas de Navidad, tráfico evergreen), Facebook (grupos de madres). Cada pieza lleva `?src=<red>-<vídeo>`.
- Calendario: reutilizar `diario-de-chispa` como fuente de contenido diario.

### 2.4 Copywriting *(general + temario)*
AIDA / PAS / PPPP para anuncios y landings; asuntos de email cortos; **todo con voz del personaje en lo público y honestidad en lo que se promete a los padres** (lo anunciado existe en el producto). Los textos de padres solo en la zona de mayores.

### 2.5 Email e inbound
Ya hay captura opcional de correo (`EmailLink`, `EmailNudge`) con consentimiento versionado. Secuencia posible: bienvenida (guardar enlace) → recordatorio de uso → Reyes → Ratoncito Pérez → renovación. Sin unir el correo al nombre del niño.

### 2.6 Ads (SEM)
- Búsqueda de pago para *palabras comerciales* en pico de temporada (dic) y Reyes (1-5 ene). Restricciones: menores y publicidad dirigida a niños; **la audiencia de los anuncios son adultos** (RGPD y políticas de Google/Meta). Presupuesto y estimación: ver `Plan-SEO-Primer-Puesto.md`.
- Retargeting solo con consentimiento y sin segmentos infantiles.

### 2.7 Analítica
Hoy: contadores propios sin cookies ni terceros (decisión del dueño, RGPD). GA4/GTM implicarían banner de cookies: **decisión pendiente** (ver SEO.md §Medición). Search Console y Bing Webmaster **no** necesitan cookies en la web: usarlos ya.

### 2.8 Growth y experimentación (Bonus 6)
Método: hipótesis → experimento → métrica → decisión. Registro semanal obligatorio (plantilla en `Plan-SEO-Primer-Puesto.md` §9). Priorizar con ICE (impacto, confianza, facilidad) *(general)*.

## 3. Checklist de «listón» (AGENTS.md) para cada pieza
1. Público y mensaje · 2. Embudo con métricas reales por red/vídeo · 3. Hipótesis y experimento · 4. Calendario y recursos (quién, horas, coste) · 5. Riesgos (plataformas, RGPD/menores, REGLA DE ORO) · 6. Registro de aprendizaje semanal.
Prueba final antes de publicar: *«¿podría un niño de 6 años leerlo o verlo y sospechar algo?»*
