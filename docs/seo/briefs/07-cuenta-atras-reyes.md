# Brief 07 · Cuenta atrás de Reyes en `/chat-reyes-magos`

Estado: propuesta. Lo implementa el hilo «Implementar páginas SEO y abrir PR» (prioridad 1 del plan del 12-dic). Este brief solo fija el contenido.

## Público y mensaje
- Padres de España con hijos de 3-10 años que buscan «cuándo vienen los reyes magos» o «cuántos días faltan para reyes».
- Mensaje: «Faltan X días para la noche de Reyes. Escribe la carta hoy.»

## Intención y keywords (volumen sin medir)
- I (estacional): «cuándo vienen los reyes magos», «cuántos días faltan para reyes».
- T: «carta a los reyes magos», «hablar con los reyes magos».
- Ventana: hoy hasta el 6-ene. Después de la noche, la cuenta atrás se cambia por «Ya han pasado los Reyes» o se oculta.

## Entrada y estructura
- Bloque en la primera pantalla de `/chat-reyes-magos` y de `/carta-reyes-magos`: número de días hasta el 5 de enero (víspera) y el 6 (mañana), calculado con la zona horaria de Madrid.
- Respuesta directa debajo: «Los Reyes llegan la noche del 5 al 6 de enero. Escribe la carta antes de la víspera.»
- FAQ: «cuántos días faltan», «cuándo se escribe la carta».

## Hipótesis y medición
- Hipótesis: una cuenta atrás en la página sube el CTR y el tiempo en página frente a la versión sin ella.
- Medición: CTR de la consulta en Search Console antes y después de la fecha de publicación; `?src=cuenta_atras_reyes`.
- Un solo cambio cada vez; no concluir con menos de 2 semanas.

## Riesgos
- Error de fecha por zona horaria: probar en el cambio de día (23:59 y 00:01 de Madrid).
- Texto ya público: debe encajar con la excepción de las landings SEO del 3-dic (AGENTS.md); no tocar el portal del peque ni la portada.

## Calendario y coste
- Desarrollo: medio día, en el hilo de implementación.
- Contenido: ya escrito en este brief. Revisión 30 min.
