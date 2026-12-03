# Keyword research · Elfo travieso y Papá Noel por regiones (España)

Fecha: 2026-12-03. Estado: **investigación cualitativa, sin volúmenes.** No tengo acceso a Google Keyword Planner ni a Google Trends por región; las cifras reales hay que sacarlas (ver §4). No se inventan volúmenes.

## 1. Lo que sí se puede afirmar (fuentes públicas)
- **Papá Noel y los Reyes conviven:** los españoles asocian la Navidad más a Papá Noel que a los Reyes, aunque las familias suelen combinar ambos. Los Reyes siguen siendo el día fuerte (6 de enero) en todo el país. *(Flat101; Znaki.fm)*
- **Personajes locales por región:** el Olentzero (País Vasco y Navarra, Nochebuena), el Tió de Nadal (Cataluña, y Aragón según fuentes) y el Apalpador (Galicia, visita en Nochevieja y Navidad). En Canarias no encontré fuentes fiables. *(El Debate; Escapada Rural; Barceló)*
- **Elfo travieso:** tradición importada de EE. UU. (libro de 2005), que se ha extendido en España sobre todo por redes (TikTok, reacciones de niños grabadas). Se describe como «nuevo fenómeno» en el último año en varias regiones. *(Gasteizhoy; Menorca.info; Maldita)*

## 2. Qué implica para la app (ya tenemos parte)
| Región | Personaje local que pesa | Qué ofrecer | Estado en la app |
|---|---|---|---|
| Resto de España (mayoría) | Papá Noel, Reyes Magos, Ratoncito Pérez, elfo Chispa | Base de la web | ✅ |
| País Vasco y Navarra | Olentzero | Pieza «Olentzero» en euskera y castellano | ✅ existe (`characters.regional.ts`) |
| Cataluña (y Aragón, a confirmar) | Tió de Nadal (Caga Tió) | Pieza en catalán | ✅ existe |
| Galicia | Apalpador | Pieza en gallego | ❌ no existe |
| Canarias | — (sin datos) | No priorizar sin investigación | — |

**Propuesta de prioridad** (ordenada por lo que hay que construir): 1) mantener el mundo general; 2) **Galicia (Apalpador)**, único hueco regional claro sin cubrir; 3) revisar Aragón con el Tió (confirmar fuente); 4) Canarias solo si hay búsquedas reales.

## 3. Latinoamérica: no recomendado ahora
El elfo travieso también crece allí (México, Costa Rica, Argentina), pero **la app habla castellano de España** (AGENTS.md: «nunca acento latinoamericano»), los personajes son españoles y los pagos y el RGPD son de España. Enfocar fuera de España exige decisión del dueño y voces nuevas.

## 4. Lo que falta: datos reales (lo haces tú, gratis)
1. **Google Trends** (trends.google.es), región «España», comparar en 12 meses: `Papá Noel`, `Reyes Magos`, `elfo travieso`, `Elf on the Shelf`, `Olentzero`, `Tió de Nadal`, `Apalpador`. Luego desglosar por comunidad autónoma (la función «Región» de cada término).
2. **Search Console** (cuando esté dado de alta): consultas reales que ya traen tráfico y en qué país/región aparecen (filtro País = España; la región no está, pero las consultas sí).
3. **Google Keyword Planner** (cuenta de Google Ads, sin campaña): volúmenes por provincia cuando se elige ubicación. Es la fuente de volúmenes para el plan.
4. Registrar lo obtenido en `docs/seo/keywords.csv` (columnas: keyword · región · volumen · tendencia · intención · URL destino).

## 5. Keywords candidatas (sin volumen; a validar con §4)
- Generales: «papá noel mensaje niños», «carta de papá noel personalizada», «elfo travieso ideas», «elf on the shelf ideas».
- Regionales: «olentzero carta niños» (País Vasco/Navarra); «tió de nadal mensaje» (Cataluña); «apalpador carta niños» (Galicia).
- Evergreen: «ratoncito pérez carta» (todo el año).

## 6. Decisiones pendientes
- ¿Construir la pieza del Apalpador (gallego)? ¿Y revisar Aragón?
- ¿Mantener Latinoamérica fuera hasta nuevo aviso?
