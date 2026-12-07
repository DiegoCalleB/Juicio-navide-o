# Pinterest · Ideas de elfo travieso (plan y paquete listo)

> Preparado el 2026-12-07. Objetivo: tráfico gratuito y duradero hacia `/ideas-elfo/<n>`, medido con `?src=pin`.
> Por qué Pinterest: en diciembre los padres buscan «ideas elfo travieso» y guardan las que usarán; un pin sigue trayendo visitas meses (y el año que viene).

## Qué hay listo

- `docs/marketing/pinterest-elfo-pins.csv`: **24 pins** para la subida en bloque de Pinterest. Cada pin lleva título (≤100), descripción (≤500) con hashtags, imagen vertical 1000×1500 (`/ideas-elfo/<n>/imagen`), enlace `…/ideas-elfo/<n>?src=pin`, fecha de publicación y palabras clave.
- Comprobado en producción el 7-dic: los enlaces y las imágenes responden 200 (imagen PNG, ~1 MB).

## Preparación (unos 15 minutos, una sola vez)

1. **Cuenta de empresa** en Pinterest (gratis). Nombre: «Línea Mágica». Correo: `hola@lineamagica.es`.
2. **Perfil** (copiar y pegar):
   - Nombre: `Línea Mágica · Elfo travieso y mensajes de Navidad`
   - Descripción: `Ideas fáciles para el elfo travieso, cartas y mensajes de Papá Noel, los Reyes Magos y el Ratoncito Pérez. Gratis y sin registro.`
   - Sitio web: `https://www.lineamagica.es`
   - Foto: el logo de Línea Mágica.
3. **Reclamar el sitio web** (Ajustes › Reclamar). Con eso se activan los Rich Pins y la autoría. Dos caminos:
   - Etiqueta en la web: Pinterest te da un código `p:domain_verify`; pásamelo y lo pongo en la cabecera (no es un secreto).
   - O un registro TXT en Netim (DNS del dominio).
4. **Crear el tablero** con este nombre exacto, porque el CSV lo usa: `Ideas de elfo travieso`.
   - Descripción del tablero: `24 trastadas del elfo travieso, una por noche, con el material, los minutos de montaje y el mensaje del elfo para copiar. Fáciles, rápidas y sin gastar.`
   - Categoría: Vacaciones y celebraciones · Navidad.

## Subida

1. Pinterest › **Crear** › **Crear pins en bloque** (o «Subir pins en bloque con CSV»).
2. Sube `pinterest-elfo-pins.csv`. Pinterest descarga las imágenes de cada URL y programa los pins.
3. Revisa la vista previa de 3 o 4 y confirma.
4. Si Pinterest rechaza una fecha (tiene que ser futura y dentro de 30 días), cambia solo esa columna y vuelve a subirlo.

## Calendario (2 pins al día, 13:00 y 20:30)

| Días | Noches que se publican |
|---|---|
| 8 dic | 8 y 9 |
| 9 dic | 10 y 11 |
| 10 dic | 12 y 13 |
| 11 dic | 14 y 15 |
| 12 dic | 16 y 17 |
| 13 dic | 18 y 19 |
| 14 dic | 20 y 21 |
| 15 dic | 22 y 23 |
| 16 dic | 24 y 1 |
| 17 dic | 2 y 3 |
| 18 dic | 4 y 5 |
| 19 dic | 6 y 7 |

Primero las noches que aún quedan; las pasadas salen después como «ideas para cualquier noche».

## Reglas (decisiones del proyecto)

- **Sin niños en ninguna imagen** (las imágenes ya son ilustraciones).
- Honestidad: lo que dice el pin existe en la web (la idea, el material, los minutos y el mensaje del elfo).
- Un pin distinto por idea: nada de subir lo mismo varias veces (Pinterest lo penaliza).

## Cómo medir (y qué decidir)

- En `/metricas`, bloque «Del origen al portal»: visitas con origen `pin`.
- En Pinterest Analytics: impresiones, guardados y clics por pin.
- **Revisión a los 7 días** (anotar en el registro semanal):
  - ¿Qué 3 pins tienen más guardados? → repetir su formato (mismo tipo de idea y mismo estilo de título).
  - ¿Clics bajos con impresiones altas? → cambiar el título o la primera línea de la imagen.
  - ¿Visitas sin clics a la web? → revisar el enlace y la página de destino.

## Siguientes tableros (cuando el primero funcione)

1. `Cartas a Papá Noel y los Reyes Magos` (`/carta-papa-noel`, `/carta-reyes-magos`).
2. `Ratoncito Pérez` (`/carta-ratoncito-perez`): dura todo el año, no solo Navidad.
3. `Tradiciones de Navidad en España` (Olentzero, Tió de Nadal, Apalpador).
