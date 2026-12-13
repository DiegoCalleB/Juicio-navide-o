# Plan de acción SEO y GEO · Línea Mágica

> Fecha: 2026-12-13. Base: Search Console (vía HYPD, 3–9 dic.), Keyword Planner (dic. 2025 a nov. 2026), sitemap y auditoría de enlaces del 13-dic. Objetivo: más visitas desde búsqueda y más portales abiertos desde esas visitas, dentro de las reglas del proyecto (`AGENTS.md`: zona de padres y de niños privadas; sin promesas de resultados).

## 1. Diagnóstico en cuatro líneas

- **Demanda**: casi toda la búsqueda de Navidad infantil es de noviembre a enero. El pico del elfo ya pasó para 2026; lo que queda es Reyes (6 de enero) y Olentzero (24–25 de diciembre y enero).
- **Visibilidad actual**: la portada tiene 9 clics y 32 impresiones en 7 días. Las páginas del elfo aparecen en posiciones 2 a 6, pero casi sin clics: el título y la descripción no convencen.
- **Indexación**: de las tres cartas recientes, dos no están indexadas («detectada, sin indexar» y «URL desconocida»). El sitemap tiene 68 URLs enviadas.
- **Enlaces**: la portada ya enlaza las cuatro cartas principales. Las cartas regionales y la de llamada tienen pocos enlaces internos.

## 2. Prioridades (por valor y por facilidad)

| # | Acción | Dónde | Por qué | Estado |
|---|---|---|---|---|
| 1 | Títulos con la frase exacta de búsqueda: carta de Olentzero, Apalpador, Papá Noel y Reyes | `lib/seoLandings.ts` y `opengraph-image` | Olentzero 22 200/mes con competencia baja; «carta a Papá Noel para imprimir» 2 900 | **Hecho** (`7bbf049`), pendiente de publicar |
| 2 | Corregir «Rudolph» por «Rodolfo» en las páginas en español | `lib/seoGuides.ts`, `lib/seoKwEdades.ts` | Error visible y nombre que la gente busca | **Hecho** (`42c2e12`), pendiente de publicar |
| 3 | Enlazar «llamada a Papá Noel» (2 900/mes, competencia baja, CPC 0,53) desde la página de videollamada | `lib/seoGuides.ts` | Una búsqueda comercial con un solo enlace interno | **Hecho** (en esta rama), pendiente de publicar |
| 4 | Pedir indexación de `/carta-elfo-travieso` y `/carta-ratoncito-perez` | Search Console | Una de ellas aún no la conoce Google | **Pendiente**: lo hace Diego en Search Console |
| 5 | Página de contenido sobre Mari Domingi (3 600/mes, competencia casi nula; no es un personaje nuestro) | Nueva página en `lib/seoGuides.ts` | Demanda sin competencia, pero sin personaje propio | **Propuesta**: necesita tu sí (es contenido nuevo) |
| 6 | Página de contenido sobre el caga tió (22 200/mes, competencia alta) | Nueva página | Es la tradición con más volumen | **Propuesta**: competencia alta, empezar después de la 5 |
| 7 | Calendario de temporada para 2027: todo listo en septiembre | `docs/marketing/historia-temporada-navidad.md` | La demanda se concentra en noviembre; Google tarda semanas | **Hecho** (documento), pendiente de tu revisión |
| 8 | Medir cada semana: GSC (clics, impresiones, indexación), `/metricas` (origen `google`, `prensa`, `youtube`) | `Plan-SEO-Primer-Puesto.md` §9 | Sin medida no sabemos qué funciona | **En marcha**: registro del 12-dic |

## 3. Qué se publica y qué no

- **Publicar** (subir de la rama de la sesión a `desarrollo` y luego a `main`): los puntos 1, 2 y 3. Son cambios de texto y de enlaces, sin tocar URLs ni zonas privadas.
- **No publicar sin tu sí**: páginas nuevas (puntos 5 y 6), cualquier cambio en `robots.txt` o en `noindex`, y cualquier cambio de precios o de reglas del producto.
- **Nunca**: abrir las zonas de padres o de niños al buscador sin cambiar antes `AGENTS.md`.

## 4. Calendario

| Cuándo | Acción | Responsable |
|---|---|---|
| Ya | Revisión de este plan y decisión sobre publicar los puntos 1–3 | Diego |
| Esta semana | Indexación de las dos cartas en Search Console (punto 4) | Diego |
| Esta semana | Publicación de los puntos 1–3 en `desarrollo` y, después, en `main` | Claude, con tu sí |
| 20 de diciembre | Revisión: ¿qué páginas están indexadas? ¿cuántos clics de las cartas? | Claude |
| 3 de enero | Revisión antes de Reyes: CTR de la carta de Reyes y de la de Olentzero | Claude |
| 7 de enero | Balance de la temporada: qué subió, qué no, qué se cambia para 2027 | Claude y Diego |
| Septiembre 2027 | Empezar la temporada: páginas listas y indexadas antes de noviembre | Todos |

## 5. Métricas y criterios de éxito

- **Indexación**: número de páginas públicas indexadas en Search Console (sobre las 68 del sitemap), y estado de las cartas nuevas.
- **Visibilidad**: impresiones y clics por consulta (las del punto 1), y posición media de «carta a los Reyes Magos» y de «carta de Olentzero».
- **Visitas**: clics desde Google a la web y visitas con origen `google` en `/metricas`.
- **Portales**: visitas desde búsqueda que llegan a abrir un portal (dato de `/metricas`, sin inventar cifras).
- **Criterio de decisión**: si tras dos semanas una página tiene impresiones y no clics, se cambia el título; si no tiene impresiones, se revisa si está indexada.

## 6. Límites

- Solo hay un ciclo de datos de búsqueda: no se puede saber si el crecimiento es sostenido.
- Google decide la indexación y el orden de resultados; nada de esto garantiza posiciones.
- «Todas las páginas indexadas y públicas» no es un objetivo que dependa de nosotros: las zonas privadas siguen privadas por las reglas del proyecto.
