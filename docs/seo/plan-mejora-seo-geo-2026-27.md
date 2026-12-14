# Plan de mejora SEO y GEO · Línea Mágica España · dic 2026 – dic 2027

> Fecha: 2026-12-14. Sustituye como hoja de ruta a `plan-accion-seo-geo.md` y se apoya en `Plan-SEO-Primer-Puesto.md`, `docs/seo/enlaces.md` y `docs/seo/marca-entidad-autoridad.md`.
> Reglas: nada de cifras inventadas. Todo número lleva fuente y fecha. Las **metas** son hipótesis de trabajo, no promesas. Sin niños reales en pantalla, sin datos de niños, honestidad con los padres.

## 0. Resumen ejecutivo

1. **La demanda es estacional y se concentra en diciembre.** Con datos de Google Keyword Planner (España, vía HYPD), los términos grandes multiplican entre 10 y 20 veces su volumen de noviembre en diciembre. Lo que queda de esta Navidad son tres semanas, sobre todo de Reyes.
2. **Nuestro nombre apenas se busca:** «linea magica» tiene 10 búsquedas al mes. Posicionar la marca no es la palanca. Lo es captar búsquedas útiles (cartas, ideas, fechas) y convertirlas en portales.
3. **El orgánico, aunque pequeño, convierte:** 15 portales con origen Google entre el 4 y el 14 de diciembre (rooms, sin portales de prueba), con 23 clics de Search Console entre el 2 y el 10 (ventanas distintas, lectura orientativa).
4. **El hueco más grande es la autoridad externa:** no hay enlaces editoriales confirmados. Es lo que decide si en octubre de 2027 aparecemos para «ideas elfo travieso».
5. **Decisión de fondo:** el rendimiento del SEO se juega en 2027 (construir de enero a septiembre, cosechar de octubre a diciembre). Para esta Navidad solo se atiende la ventana de Reyes y se deja de micro-optimizar.

## 1. Diagnóstico con datos

### 1.1 Rendimiento en Google (Search Console, propiedad `sc-domain:lineamagica.es`, 2–10 dic 2026, datos finales)
- 23 clics y 68 impresiones en 9 días (CTR agregado ≈ 34 %, muestra pequeña).
- 11 de los 23 clics son del 2 de diciembre; después, de 0 a 3 al día.
- Antes del 2 de diciembre no hay datos en la propiedad.
- Consultas visibles: solo «linea magica» (4 impresiones, 2 clics, posición 17,75). Google oculta las consultas raras, así que no sabemos qué buscó el resto.

### 1.2 Demanda real (Keyword Planner, España, 14-dic-2026; mensual dic-2025 → nov-2026)
| Búsqueda | Pico (mes) | Nov-2026 | Qué dice |
|---|---|---|---|
| elfo travieso ideas | 60.500 (dic-25) | 2.900 | Mayor volumen del proyecto; página: `/ideas-elfo` |
| elfo de navidad | 40.500 (dic-25) | 22.200 | Amplio, competencia alta |
| carta a los reyes magos | 18.100 (dic-25); 8.100 (ene-26) | 3.600 | Principal de Reyes |
| dónde vive papá noel | 14.800 (dic-25) | 4.400 | Informacional, competencia baja |
| carta a papá noel | 12.100 (dic-25) | 2.900 | Competencia alta |
| travesuras del elfo | 8.100 (dic-25) | 720 | `/ideas-elfo` |
| nombres de los renos de papá noel | 6.600 (dic-25) | 880 | Guía `/renos-papa-noel` |
| carta a los reyes magos para imprimir | 6.600 (dic-25); 1.000 (ene-26) | 880 | `/carta-reyes-magos` |
| cuándo vienen los reyes magos | 5.400 (dic-25); 6.600 (ene-26) | 880 | `/cuenta-atras-reyes-magos` |
| carta olentzero | 4.400 (dic-25) | 1.000 | `/carta-olentzero` |
| llamada de papá noel | 3.600 (dic-25) | 590 | Intención «llamada» (el producto no es una llamada) |
| carta del elfo travieso | 2.900 (dic-25) | 880 | `/carta-elfo-travieso` |
| mensaje de papá noel personalizado | 2.400 (dic-25) | 70 | **Término de producto, muy pequeño** |
| hablar con papá noel | 2.400 (dic-25) | 390 | Producto |
| hablar con los reyes magos | 2.400 (ene-26) | 210 | Producto, pico en enero |
| videollamada con los reyes magos | 1.300 (dic-25); 1.000 (ene-26) | 260 | Intención «videollamada» |
| chat con papá noel | 210 (dic-25) | 90 | Plano todo el año: casi no se busca |
| carta del ratoncito pérez | 50 (ene-26) | 40 | Plano: casi no se busca |
| cuento del ratoncito pérez | 320 (abr-26) | 210 | Plano, competencia alta |
| línea mágica / linea magica | 10 | 10 | La marca no genera demanda |

Lectura:
- Las búsquedas **informacionales y utilitarias** (cartas, ideas, fechas) son entre 10 y 100 veces más grandes que las de producto («chat», «mensaje personalizado», «hablar con»). El embudo debe ser: **contenido útil → portal**.
- Reyes es la segunda ola: enero 2026 tuvo 8.100 para «carta a los reyes magos» y 6.600 para «cuándo vienen los reyes magos». Esa ventana aún se puede captar.
- Ratoncito Pérez y Tió/Apalpador son pequeños: no justifican más páginas.
- Varias búsquedas que teníamos como candidatas no tienen volumen medible (por ejemplo «chat con el rey melchor», «calendario elfo travieso 24 días», «cuánto deja el ratoncito pérez»): Google devuelve vacío, es decir, muy pequeñas o agrupadas con otras.

### 1.3 Embudo propio (Supabase, tablas `metrics_daily` y `rooms`, 14-dic-2026, portales de prueba excluidos)
| Paso | Cifra | Ventana |
|---|---|---|
| Portales creados (contador acumulado) | 183 (120 únicos) | 2–14 dic |
| Familias nuevas | 64 (58 únicas) | 3–14 dic |
| Portales abiertos por el peque | 1.224 aperturas, 405 únicas | 17 nov–14 dic |
| Accesos de los padres (`paje_vista`) | 423, 175 únicos | 7–14 dic |
| Portales con origen registrado | directo 46, google 15, wa 3, web 2 | 4–14 dic |
| Portales sin origen (antes de registrarlo) | 235 | 4 nov–4 dic |
| Bloqueos por tope de peques gratis | 6 | 11–14 dic |

Nota: el origen solo se registra desde el 4 de diciembre. No se pueden atribuir los 235 anteriores.

### 1.4 GEO (visibilidad en asistentes de IA)
- Gemini cita lineamagica.es en primer lugar en las preguntas 1 y 2 de las 20 del protocolo (`docs/marketing/visibilidad-ia-protocolo.md`). ChatGPT no nos menciona. Las otras 18 preguntas y Perplexity/Claude siguen sin medir.
- Ya publicados: `llms.txt` y `llms-full.txt`, definición canónica de la marca, JSON-LD (`WebApplication`, `FAQPage`, `Organization`).

### 1.5 Técnico (auditoría estricta en producción, 14-dic-2026)
- 111 URLs: 0 errores y 0 avisos.
- Pendiente de verificar: cabecera `no-store` en páginas públicas y HSTS; informe «Enlaces» de Search Console; Bing Webmaster.

## 2. Público y mensaje
- **A quién:** madres y padres de España, 25–45 años, con hijos de 3 a 9 años, que buscan algo para Navidad y Reyes (cartas, ideas del elfo, fechas) o una forma de sorprender a su peque.
- **Problema:** «me quedo sin ideas / sin tiempo / no sé qué escribir y quiero que mi peque se ilusione».
- **Frase de valor:** «Un chat privado en el que Papá Noel, los Reyes o el elfo escriben a tu peque por su nombre. Gratis por ahora.»
- **Qué no es:** una llamada ni una videollamada en directo. Hay que decirlo claro, porque una parte de la demanda busca justo eso (llamada y videollamada).

## 3. Objetivos y métricas
| Indicador | Línea base | Meta de trabajo (hipótesis, no promesa) | Cuándo se revisa |
|---|---|---|---|
| Clics de Google por semana | ≈ 18 (23 clics en 9 días, extrapolado) | Doblar entre el 21 y el 28 dic frente al 7–14 dic | 29 dic y 7 ene |
| Portales con origen Google | 15 en 11 días | Crecer semana a semana hasta Reyes | Semanal |
| Enlaces editoriales confirmados | 0 | 3–5 antes del 31-ene | 31 ene |
| Citas en Gemini (de las 20 preguntas) | 2 de 2 medidas | Medir las 20; subir en las no citadas | 31 ene |
| Impresiones para búsquedas no de marca | sin datos (consultas ocultas) | Abrir la ventana de datos: pedir informe de páginas con impresiones | Semanal |
| Cobertura de páginas de utilidad (cartas, ideas) para octubre de 2027 | 24 noches + cartas | Páginas en producción antes del 1-sep-2027 | 1 sep 2027 |

## 4. Estrategia en tres ventanas

### Ventana 1 · Sprint de Reyes (14 dic – 6 ene)
Captar la demanda que queda: «carta a los reyes magos» (y «para imprimir»), «cuándo vienen los reyes magos», «hablar con los reyes magos», «videollamada con los reyes magos» (explicando que no es llamada).
- No crear más landings. Revisar las que existen: `/carta-reyes-magos`, `/cuenta-atras-reyes-magos`, `/chat-reyes-magos`, `/chat-rey-melchor|gaspar|baltasar`.
- Enviar los correos preparados (medios, blogs de crianza, listados de apps). Los envía Diego.
- Mantener Pinterest (25 pins).

### Ventana 2 · Construir (7 ene – 31 ago 2027)
Esto es lo que hace aparecer en octubre.
- **Autoridad:** enlaces de medios de ideas del elfo y blogs de crianza (ver `docs/seo/enlaces.md` y `docs/marketing/blogs-crianza.csv`).
- **Contenido pilar:** una página fuerte por grupo (ideas del elfo, cartas, Reyes, fechas), actualizada con la fecha del año.
- **Perennes:** Ratoncito Pérez y regionales, sin más páginas.
- **GEO:** respuestas directas en las landings, medición mensual.

### Ventana 3 · Cosechar (1 sep – 6 ene 2028)
- Congelar contenido el 1 de septiembre, actualizar fechas y años.
- Segunda ronda de contactos a medios: publican listas de elfo en noviembre.
- Medir con GSC semanal.

## 5. Líneas de trabajo

### A. Demanda y contenido
| Tarea | Responsable | Tiempo | Coste |
|---|---|---|---|
| Actualizar `keywords.csv` con los volúmenes medidos (hecho 14-dic) | Claude | hecho | 0 |
| Revisar títulos y primer párrafo de las 5 páginas de Reyes con la búsqueda real («carta a los reyes magos para imprimir», «cuándo vienen») | Claude | 1 h | 0 |
| Página o sección para «dónde vive Papá Noel» (14.800 en dic-25, competencia baja): decidir si encaja con `/polo-norte` o con guías | Diego decide, Claude redacta | 2 h | 0 |
| Informe mensual de GSC por página y consulta | Claude | 30 min/mes | 0 |

### B. Autoridad externa (off-page)
| Tarea | Responsable | Tiempo | Coste |
|---|---|---|---|
| Enviar 10 correos del grupo A (ideas del elfo) y 5 del grupo B (listados de apps) | Diego | 1 h | 0 |
| Blogs de crianza: contacto de Guiainfantil y Bebés y más, y plantilla (`docs/marketing/plantilla-blogs-crianza.md`) | Diego envía, Claude prepara | 1 h | 0 |
| Seis medios grandes: enviar a partir del 7-ene | Diego | 1 h | 0 |
| Perfiles con nombre exacto (YouTube, TikTok, Facebook, Pinterest) | Diego | 1 h | 0 |
| Nota con datos propios (enero): cifras agregadas y anónimas | Claude redacta | 1 h | 0 |

### C. GEO
| Tarea | Responsable | Tiempo | Coste |
|---|---|---|---|
| Completar las 20 preguntas en Gemini, ChatGPT, Perplexity y Claude; registrar en `visibilidad-ia-registro.csv` | Diego pasa capturas, Claude anota | 1 h/mes | 0 |
| Respuesta directa (dos líneas) al principio de las landings; revisar que el texto coincida con el JSON-LD | Claude | 3 h | 0 |
| Corregir frases que los asistentes repiten mal («conversaciones simuladas en tiempo real», «llamadas», «vídeos») | Claude | 1 h | 0 |

### D. Técnico
| Tarea | Responsable | Tiempo | Coste |
|---|---|---|---|
| Verificar `Cache-Control: no-store` en páginas públicas y decidir si se cambia | Claude | 1 h | 0 |
| Verificar HSTS | Claude | 15 min | 0 |
| Auditoría de producción antes de cada publicación (con el sitemap completo) | Claude | automático | 0 |
| Bing Webmaster: comprobar URLs prioritarias (`bing-urls-prioridad.txt`) | Diego | 30 min | 0 |

### E. Medición
- Semanal: GSC (clics, impresiones, posición), `/metricas` (portales por origen), registro en `Plan-SEO-Primer-Puesto.md` §9.
- Mensual: GEO, enlaces confirmados, informe «Enlaces» de GSC.

## 6. Experimentos
| # | Hipótesis | Cómo se mide | Regla de decisión |
|---|---|---|---|
| E1 | Un título con «para imprimir» o «para copiar» sube el CTR de las cartas | CTR en GSC por página, 14 días, mínimo 100 impresiones por variante | Quedarse con la variante de mayor CTR; si no se llega a 100 impresiones, no se decide |
| E2 | El ángulo «recurso gratuito (24 trastadas)» obtiene más respuestas de medios que «carta que contesta Papá Noel» | Respuestas por cada 10 correos, 14 días | Repetir el ángulo con más respuestas; no insistir a quien no responde |
| E3 | Pinterest trae portales a coste cero | Sesiones y portales con `?src=pin`, 4 semanas | Mantener si trae portales; si no, parar |
| E4 | Una respuesta directa al principio de la landing sube las citas de los asistentes | Citas en las 20 preguntas antes y después, 30 días | Extender a todas las landings si sube |
| E5 | Publicar las páginas de utilidad antes del 1 de septiembre mejora la indexación en octubre | Impresiones y URLs indexadas en sep–oct 2027 | Repetir el calendario el año siguiente |
| E6 | (Opcional) Una prueba pagada de 5 €/día, 14 días, a «carta a los reyes magos» da portales | Portales por origen de campaña | Decisión de Diego antes de gastar |

Regla: una variable cada vez y sin concluir con muestras pequeñas.

## 7. Calendario (semanas)
| Semana | Qué |
|---|---|
| 14–20 dic | Revisar páginas de Reyes. Enviar correos grupo A y B. Contacto de Guiainfantil y Bebés y más. Responder Madrid Secreto/Fever si interesa |
| 21–27 dic | Registro semanal. Medir E1. Medir primeras citas GEO |
| 28 dic–3 ene | Pico de Reyes. Solo vigilancia y registro. IndexNow si se publica algo |
| 4–10 ene | Cierre de temporada: informe completo de GSC. Enviar seis medios grandes |
| Ene | Nota con datos propios. Completar GEO. Revisar enlaces |
| Feb–Mar | Perennes (Ratoncito, regionales). Perfiles. Bing |
| Abr–Jun | Páginas pilar. Segunda ronda de contactos |
| Jul–Ago | Actualizar fechas y años. Congelar contenido |
| Sep–Dic | Cosecha: contactos a medios, medición semanal |

## 8. Recursos y coste
- Tiempo de Diego: unas 2 horas por semana hasta el 6 de enero; 1 hora por semana después.
- Herramientas: HYPD (Search Console y Keyword Planner), Supabase, Resend, Pinterest, Gemini y ChatGPT para medir. Sin coste añadido.
- Opcional: prueba pagada (E6), 70 € en 14 días a 5 €/día. Decisión de Diego.

## 9. Riesgos y límites
- **Páginas plantilla (doorway):** las landings de chat se parecen. Ya diferenciadas las tres de los Reyes; vigilar Olentzero y el Apalpador. Regla: nada de landings por variante de búsqueda.
- **Datos de tradición:** verificar con fuente antes de afirmar detalles.
- **Datos estructurados:** el JSON-LD debe coincidir con el texto visible.
- **Enlaces:** nada de compra, intercambios masivos ni reseñas pagadas sin declarar.
- **Colaboraciones:** si se paga, se marca como publicidad. Sin niños en pantalla.
- **Plataformas:** cambios de algoritmo y de políticas de anuncios.
- **RGPD y menores:** ningún dato de niño en el contenido ni en la segmentación.
- **Honestidad:** no es una llamada ni una videollamada. Si el modelo cambia, se avisa antes de cobrar.

## 10. Registro de aprendizaje

### Semana del 14/12/2026
- **Datos:** 23 clics y 68 impresiones en 9 días; 15 portales con origen Google (4–14 dic); 6 bloqueos por tope de peques.
- **Qué hemos aprendido:** la marca casi no se busca (10 al mes); la demanda grande es de utilidad y estacional; las páginas de producto compiten por volúmenes muy pequeños.
- **Qué corregimos:** dejamos de tratar el posicionamiento de marca como prioridad y pasamos a captar utilidad y construir autoridad.
- **Qué no funcionó:** la auditoría de desarrollo no veía el sitemap completo (68 frente a 111); se corrige usando el mismo sitemap o auditando antes de publicar.
- **Siguiente experimento:** E1 (títulos «para imprimir»), E2 (ángulo de los correos).

### Plantilla semanal
```
Semana del __/__/____
- GSC (clics / impresiones / CTR / posición): __
- Portales por origen (/metricas): __
- Enlaces nuevos confirmados: __
- Citas en IA (de __ preguntas): __
- Qué funcionó (con datos): __
- Qué no funcionó: __
- Decisión y siguiente experimento: __
```
