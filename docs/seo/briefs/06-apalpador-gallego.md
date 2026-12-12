# Brief 06 · Apalpador en gallego (`/gl/apalpador`)

Estado: pendiente de decisión del dueño (plan 12-dic, pendiente nº 4). Sin código todavía.

## Público y mensaje
- Familias gallegas con hijos de 3-10 años. Mensaje: «El Apalpador también escribe a tu peque, en gallego».
- Frase de valor (a testear): «Carta del Apalpador en gallego para tu peque, lista en tres minutos.»

## Intención y keywords (volumen sin medir)
- T: «apalpador carta niños» (Galicia).
- I: «quén é o apalpador», «cando vén o apalpador», «pandigueiro / pendigueiro».
- Pico: 31-dic. Muy poco volumen: es cola larga regional. Se valora por coste bajo.

## Entrada y estructura
- Ruta nueva `/gl/apalpador` (la app ya tiene `/eu` y `/ca`). Reutiliza el texto de `lib/seoLandings.ts` (`/chat-apalpador`) traducido al gallego por un nativo, no con traductor automático.
- Respuesta directa en la primera frase, FAQ con las tres keywords, enlace a `/carta-apalpador` y a `/chat-papa-noel`.
- JSON-LD `WebPage` con `inLanguage: gl`. Sitemap: solo si se aprueba.

## Hipótesis y medición
- Hipótesis: una página en gallego capta búsquedas que hoy caen en la versión castellana.
- Medición: impresiones en Search Console con filtro de idioma/consulta gallega, y `?src=gl_apalpador`.
- Decisión: si en 30 días no hay impresiones, no se crean más piezas regionales.

## Riesgos
- Traducción de baja calidad: revisar con un hablante nativo antes de publicar.
- Canibalización con `/chat-apalpador`: el canonical de la versión gallega apunta a sí misma; la castellana sigue siendo la principal en español.
- Voces: el texto habla en castellano de España en la app; el gallego solo en esta página.

## Calendario y coste
- Traducción y revisión: 2-3 h de un nativo (coste bajo, a pagar o a pedir a un contacto).
- Desarrollo: ruta y metadatos, medio día.
- Lista para publicar antes del 31-dic si se aprueba esta semana.
