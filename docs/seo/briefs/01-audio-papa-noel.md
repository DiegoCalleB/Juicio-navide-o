# Brief 01 · Audio de Papá Noel para niños

- **Keyword principal:** mensaje de voz de papá noel para niños (variantes: audio de papá noel personalizado; papá noel por audio)
- **Intención:** transaccional. El padre quiere algo que pueda poner a su peque.
- **Destino:** nueva sección «Escúchale la voz» dentro de `/chat-papa-noel`. **No** se crea URL nueva: `/chat-papa-noel` ya compite por «hablar con papá noel» y «carta de papá noel» (`keywords.csv`). Dos páginas para lo mismo canibalizan.
- **Público y mensaje:** padres de niños de 3 a 10 años en España. Frase de valor: «Papá Noel le habla a tu peque con su propia voz, con el nombre de tu peque.»
- **Estado de la regla:** `/chat-papa-noel` es landing de la excepción SEO (`AGENTS.md`), así que puede explicar que los padres escriben el mensaje. Aun así, la sección habla de la voz de Papá Noel, no del mecanismo.

## Estructura (dentro de la landing)
1. H2 en forma de pregunta: «¿Papá Noel puede hablar con mi peque por audio?»
2. Respuesta directa en 2 frases (primer párrafo visible, para extracción por IA).
3. Qué recibe el niño: un audio corto con su nombre, mensaje de Papá Noel, cuánto dura.
4. Cuándo llega y cómo se escucha (móvil y navegador, sin instalar nada).
5. Enlace al botón «Crear el mensaje» (utm de origen `?src=audio-papa-noel`).
6. FAQ: ¿cuánto dura?, ¿se puede repetir?, ¿es seguro para niños?, ¿mi peque sabrá que lo he escrito yo? (respuesta honesta: el mensaje lo escriben los padres; la voz es de la app).

## Puntos a cubrir
- Qué es y qué no es (no es una llamada en directo; no hay vídeo).
- Privacidad en una línea: solo nombre de pila, se borra solo (dato de `/privacidad`; no inventar plazos).
- Precio: «gratis por ahora» (`PAYMENTS_OFF=1`), nunca «gratis esta Navidad».

## Preguntas que debe responder para IA (GEO)
- «¿Papá Noel puede enviar un mensaje de voz a un niño?»
- «¿Cómo hago que Papá Noel le hable a mi hijo por audio?»

## Hipótesis y medición
- Hipótesis: una sección de audio en la landing sube la conversión a crear portal desde búsquedas de audio.
- Medir: impresiones de la consulta en Search Console; clics a `/crear` desde la sección (`?src=audio-papa-noel`, evento de botón); portales creados por origen en `/metricas`.
- Decisión: si en 4 semanas no llegan clics, se queda como sección y no se abre página nueva.

## Riesgos
- Mencionar «IA» o «voz sintetizada» solo en la zona de padres o en la landing SEO (excepción); **nunca** en el portal del peque ni en el audio.
- Revisar la lista `DELATAN` y correr `npm run test:e2e -- magia` si se toca la landing.

## Supuestos
- Volumen: sin medir. Competencia: no revisada a fondo; la búsqueda de hoy no devolvió resultados de este producto (no lo he comprobado en España con un buscador local).
- Se asume que el audio ya existe en el producto (AGENTS.md: «audios», ElevenLabs). Confirmar antes de publicar que el audio está disponible para el padre en el flujo de `/crear`.
