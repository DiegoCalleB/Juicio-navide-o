# Medición de marca · 13 de diciembre de 2026

> Objetivo del dueño: ganar en buscadores a la vía de escalada «Línea Mágica»
> (Puig Campana / Peñón de Ifach) y a lineamagica.app (empresa mexicana de
> llamadas de voz con IA por minutos). Foto tomada con el índice de búsqueda
> consultado desde Muse: **no es Google en vivo** ni sustituye a Search
> Console. Sirve como serie comparable si se repite con la misma herramienta.

## Posiciones observadas (índice consultado, 2026-12-13)

| Consulta | lineamagica.es | @lineamagica.es | Vía de escalada | lineamagica.app/.mx |
|---|---|---|---|---|
| `linea magica` | **1** (`/guia`) | no aparece | 2 (pickapeak, Peñón de Ifach) y 5 (blog) | no aparece |
| `línea mágica` | **1** (`/guia`) | no aparece | no aparece en los 6 primeros | no aparece |
| `linea magica papa noel` | no aparece el dominio | **1, 2, 4 y 7** (reels/posts) | no aparece | no aparece |
| `chat con papá noel` | **1** (`/chat-papa-noel`) | no aparece | no aparece | no aparece |
| `lineamagica.app` | no aparece | no aparece | no aparece | **1** (`/terminos`) |

## Lectura frente a la línea base

- 2026-12-06 (captura del dueño en Google): `línea magica` → portada en
  posición 22 con título antiguo. Hoy, en el índice consultado, `/guia` es el
  primer resultado para la marca con y sin tilde, por encima de la vía de
  escalada. La mejora es real en este índice, pero la cifra que manda es la
  de Search Console (impresiones, clics y posición media de «linea magica» y
  «línea mágica»).
- **Hueco principal:** quien posiciona por la marca es `/guia`, no la portada
  `/`. La portada no aparece en los resultados de marca del índice. La PR #19
  (entidad de marca) ataca esto; hasta que se mergee, el hub `/recursos`
  enlaza la marca primero (portada, `/sobre-linea-magica`, `/guia`,
  `/seres-magicos`) para reforzar la entidad con enlazado interno.
- **.app solo gana su propio dominio.** En consultas de marca e intención en
  español no aparece; el riesgo es de confusión de entidad en asistentes de
  IA, no de posiciones hoy. La desambiguación vive en la PR #19 y en
  `llms.txt`/`llms-full.txt` (PR #20).
- Instagram domina `linea magica papa noel` (4 de los 7 primeros) pero el
  dominio no aparece: las landings de Papá Noel deben recoger esa intención
  cuando se indexen las PR #18/#20.

## Qué medir después de mergear #18–#23

1. Search Console: posición media y clics de «linea magica», «línea mágica»,
   «chat con papá noel» y «linea magica papa noel», semanal.
2. Bing Webmaster Tools + `node scripts/indexnow.mjs` tras cada despliegue
   con páginas nuevas (Bing alimenta a ChatGPT Search).
3. Repetir esta tabla con la misma herramienta cada semana y anotar cambios.
4. Prompts GEO de `docs/seo/geo-prompts.md`: ¿citan lineamagica.es o .app
   cuando se pregunta por mensajes de Papá Noel en España?
