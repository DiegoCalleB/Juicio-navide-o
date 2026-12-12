# Plan de acción · Llegar lo más alto posible en Google, ChatGPT, Gemini y Claude

> Resumen ejecutable de `Marketing.md` y `SEO.md`. Fecha de partida: 2026-12-03. Marco: `AGENTS.md` (REGLA DE ORO + «Marketing: el listón»).
> **Honestidad:** «siempre el primero» no se puede garantizar ni prometer; el objetivo medible es **estar en el top 3 para un conjunto de consultas objetivo y aparecer citados en las respuestas de IA**, y subir cada semana con datos. No se inventan cifras: las líneas base se miden primero.

## 1. Público y mensaje
- **A quién:** madres y padres 25-45, España, hijos 3-10 años. **Problema:** mantener viva la ilusión de la Navidad, los Reyes y el Ratoncito Pérez sin esfuerzo diario. **Frase única (a testear):** «El elfo travieso, Papá Noel y los Reyes escriben a tu peque de verdad.»
- **Lo público habla solo en voz mágica.** La explicación del mecanismo queda fuera del índice de buscadores.

## 2. Embudo y métricas (fuente: `/metricas` + Search Console)
`Impresiones (GSC) → Clics (GSC) → Visitas por origen (`?src=`) → clic «3 días gratis» → portal creado → mensaje respondido ≤ 48 h (North Star propuesta) → correo guardado → apoyo voluntario`.
Cada semana se anota: impresiones, clics, CTR, posición media de las 15 consultas objetivo, portales creados por origen, citas en IA (§7).

## 3. Decisiones pendientes del dueño (bloquean parte del plan)
1. ¿Se permite una página pública «para padres» que hable de mantener la magia **sin revelar el truco**? (Sin ella, el posicionamiento comercial queda muy limitado.)
2. ¿Dominio propio? (La autoridad se acumula en un dominio; hoy puede ser un subdominio de Railway.)
3. ¿GA4/GTM con banner de cookies, o seguir solo con contadores propios + Search Console? **Recomendación: lo segundo.**
4. ¿Presupuesto de Google Ads para dic-ene? (Cantidad máxima y objetivo.)
5. ¿Mantener `/en` indexable o `noindex` hasta que esté bien traducida?

## 4. Fases

### Fase 0 · Esta semana (seguridad de la REGLA DE ORO + fundamentos)
| # | Tarea | Resultado | Esfuerzo |
|---|---|---|---|
| 0.1 | `noindex` en `/precios`, `/privacidad`, `/terminos`, `/ideas-elfo/*`, `/pase`, `/en` (o `X-Robots-Tag` en middleware con la puerta apagada) | Nada de la zona de mayores indexable | 30 min |
| 0.2 | Alta en **Google Search Console** y **Bing Webmaster Tools**; enviar `sitemap.xml` | Datos reales de consultas | 30 min (el dueño verifica el dominio) |
| 0.3 | Sitemap con `lastModified` real (fecha última entrada del diario) | Señal de frescura honesta | 20 min |
| 0.4 | `canonical` por página pública; JSON-LD `Organization`+`WebSite` en `/` | Entidad clara | 1 h |
| 0.5 | Medir línea base: PageSpeed móvil de `/`, `/diario-de-chispa`, `/polo-norte` | Cifras de partida | 30 min |
| 0.6 | Test `magia` en verde tras cada cambio | Sin romper la fantasía | continuo |

### Fase 1 · Antes de Reyes (≈ 2 semanas)
- **Keyword research real** con Search Console (si ya hay datos), Google Trends y Keyword Planner; rellenar `docs/seo/keywords.csv` (keyword · intención · volumen · dificultad · URL · estado).
- **Arquitectura:** `/reyes` (ya existe), `/ratoncito-perez` (evergreen, **la mejor oportunidad todo el año**), `/papa-noel`. Una intención y una keyword por URL; enlaces internos por silo.
- **Diario de Chispa** como motor diario: título único, `h1`, fecha, `alt`, JSON-LD `BlogPosting`, enlaces anterior/siguiente.
- **On-page** de las 3-4 páginas públicas: title/description mágicos, h2 en forma de pregunta, respuesta directa arriba.
- **GEO básico:** permitir bots de búsqueda de IA en `robots.txt` para lo público; crear `llms.txt`; preparar lista de 20-30 prompts de medición.
- Core Web Vitals en verde en móvil.

### Fase 2 · Enero-febrero (Reyes, Ratoncito Pérez)
- Linkbaiting: «cuenta atrás de Reyes» y «mapa del Polo Norte» compartibles; contacto con blogs de crianza y medios locales (digital PR, sin comprar enlaces).
- Pinterest/YouTube/TikTok con `?src=` por pieza (SEO en cada plataforma: palabras clave en título, texto en pantalla y descripción).
- Primer ciclo de experimentos (§6). Revisión mensual de arquitectura y canibalizaciones.

### Fase 3 · Todo el año
- Ratoncito Pérez y evergreen; actualizar en vez de duplicar; preparar la campaña del año siguiente con 8 semanas de antelación (septiembre-octubre).
- Si se decide: dominio propio con 301, hreflang, revisión de perfil de enlaces.

## 5. Calendario, recursos y coste
| Recurso | Dedicación estimada | Coste |
|---|---|---|
| Desarrollo (metadatos, sitemap, JSON-LD, páginas) | 1-2 días en Fase 0-1 | tiempo |
| Contenido (diario + 3 páginas + calendario editorial) | 2-3 h/semana | tiempo; imágenes/vídeo con créditos de generación |
| Search Console, Bing, PageSpeed, Lighthouse | — | gratis |
| Ahrefs / Screaming Frog | opcional, auditoría puntual | de pago (probar versión gratuita/trial) |
| Google Ads (opcional, pico dic-ene) | 2 h/semana | presupuesto del dueño, a decidir |
Las cifras económicas de volumen, CPC y retorno **no se estiman hasta tener datos**; el Keyword Planner dará el CPC real.

## 6. Hipótesis y experimentos (método de growth)
| Hipótesis | Experimento | Métrica | Decisión |
|---|---|---|---|
| Un title con «carta/mensaje de Papá Noel» sube el CTR vs. el actual | A/B en tiempo (2 semanas cada versión) | CTR en GSC | Quedarse con el mayor |
| `/ratoncito-perez` capta tráfico todo el año | Publicar y vigilar | Impresiones y clics | Invertir más contenido o no |
| El diario diario mejora la indexación y las menciones | 14 días de publicación constante | URLs indexadas, impresiones | Mantener cadencia |
| Citas en IA suben con `llms.txt` + respuestas directas | Medir 30 prompts antes/después | Nº de citas / menciones | Ampliar contenido extractable |
| Un reel/pin con `?src=` concreto convierte más | 3 piezas distintas, mismo CTA | portales/visita por origen | Duplicar el formato ganador |
Se decide con la regla: una sola variable cada vez y mínimo 2 semanas, **sin concluir con muestras minúsculas**.

## 7. Medición de visibilidad en IA (semanal)
Prompts fijos en ChatGPT, Gemini, Claude y Perplexity («servicios de mensajes de Papá Noel para niños en España», «cartas del Ratoncito Pérez», «ideas para el elfo travieso», etc.). Registrar: ¿nos citan?, ¿con enlace?, ¿qué fuentes citan en su lugar? Archivo `docs/seo/geo-prompts.csv`. Las respuestas varían: repetir 2-3 veces y anotar el rango, no una foto.

## 8. Riesgos y límites
- **REGLA DE ORO:** cualquier texto, metadato, JSON-LD, `llms.txt`, alt o FAQ público pasa la prueba del niño de 6 años y `npm run test:e2e -- magia` (añadir frases nuevas a `DELATAN`).
- **RGPD / menores:** nada de datos ni fotos de niños, ni en contenido ni en segmentación de anuncios; audiencia de ads = adultos; correo nunca unido al nombre del niño.
- **Plataformas:** políticas de anuncios sobre menores, enlaces en bio y tráfico, cambios de algoritmo y de bots de IA (revisar documentación oficial cada mes).
- **SEO sucio:** sin compra masiva de enlaces, sin contenido duplicado ni texto escondido para bots.
- **Estacionalidad:** hoy es 3-dic; para esta Navidad el margen orgánico es corto. Priorizar Reyes y el Ratoncito Pérez.
- **Promesa:** no prometer posiciones ni ventas a nadie; honestidad con los padres.

## 9. Registro de aprendizaje semanal (copiar y rellenar)
```
Semana del __/__/____
- Impresiones / clics / CTR / posición media (GSC): __
- Portales creados (por origen): __
- Citas en IA (de __ prompts): __
- Qué funcionó (con datos): __
- Qué no funcionó: __
- Qué se repite / qué se corta: __
- Decisión y siguiente experimento: __
```

### Registro · revisión del 2026-12-12 (automática desde el entorno, sin Search Console ni Bing Webmaster)
- Sitemap: 68 URLs. Todas responden 200, ninguna con `noindex` (cabecera ni meta). Las cartas `/carta-elfo-travieso` y `/carta-ratoncito-perez` están en el sitemap.
- Bing, desde el entorno (`site:` y dos consultas de cartas): ningún resultado propio. Las búsquedas desde el entorno dan falsos negativos (SEO.md §15): no es una medida válida.
- Search Console (vía HYPD, permiso de propietario), 3–9 dic, datos finales: portada 9 clics, 32 impresiones, CTR 28 %, posición media 13,2. Páginas del elfo con impresiones y posiciones 2–6 (por ejemplo `/ideas-elfo/4` pos. 2, `/ideas-elfo/24` pos. 4, `/ideas-elfo/17` pos. 3), pero sin clics casi. `/polo-norte` 11 impresiones, `/terminos` 9.
- Consulta «línea magica» en 28 días: 4 impresiones, posición media 17,75 y 2 clics. Muestra muy pequeña: el puesto 11 que se comentó es de otro momento, no de esta media.
- Sitemap: 68 enviadas, 0 errores; Search Console indica «0 indexadas», cifra que contradice los clics de la portada. Puede ser retraso de informe; no sacar conclusiones de ese número.
- Inspección de URL: `/carta-elfo-travieso` → «URL desconocida para Google» (todavía no la ha visto). `/carta-ratoncito-perez` → «Detectada, actualmente sin indexar».
- Bing Webmaster: no está conectado; sin datos.
- Nota: el recordatorio hablaba de 31 URLs en el sitemap; el sitemap real tiene 68. Revisar qué se consideraba «nuevo» antes de contar.

## 10. Skills y herramientas
**Búsqueda hecha el 2026-12-03:** tu cuenta de claude.ai **no tiene** skills de SEO, keyword research, schema, GEO ni analítica (solo tiene las genéricas: docs, xlsx, pdf, pptx, docx, skill-creator, deep-research…). Opciones:

1. **Crear skills propias en el repo** con `skill-creator` (recomendado: viven con el proyecto y llevan la REGLA DE ORO dentro). Propuesta:
   | Skill | Para qué |
   |---|---|
   | `seo-audit` | Revisa metadata, canonical, noindex, sitemap, JSON-LD, headings, Core Web Vitals; compara con la lista de §11 de `SEO.md` |
   | `keyword-research` | Construye y mantiene `keywords.csv` (intención, estacionalidad, canibalizaciones) |
   | `magic-safe-copy` | Reescribe/valida cualquier texto público contra la REGLA DE ORO y `DELATAN` |
   | `schema-jsonld` | Genera y valida JSON-LD sin delatar el truco |
   | `geo-visibility` | Ejecuta/registra los 30 prompts y resume citas |
   | `content-brief` | Briefs y calendario editorial del diario y los silos |
   | `weekly-growth-log` | Rellena el registro §9 con datos de `/metricas` y GSC |
2. **Sugerencias del catálogo:** he lanzado una búsqueda en el catálogo de skills; si aparece alguna de SEO, añádela desde la tarjeta.
3. **Conectores que ya tienes y sirven:** Metricool (programar y medir redes), Windsor.ai (Instagram, TikTok, YouTube, Facebook, LinkedIn, GBP), Wireflow (investigación en TikTok/Reddit/YouTube/Instagram/anuncios de Meta, tendencias), Resend (correo), Railway (despliegue, métricas de peticiones), Supabase. **No hay** conector de Search Console ni de Ahrefs: el dueño exporta CSV o los pega en el chat.
4. Cuando el máster llegue a las lecciones (SEO desde 4-dic, GEO desde 29-ene) contrastar este plan con el contenido real de las clases y corregir lo que difiera.

## 11. Siguiente paso recomendado
Fase 0, tarea 0.1 (no dejar indexable `/ideas-elfo` y compañía) y 0.2 (Search Console y Bing). Luego, decidir §3.
