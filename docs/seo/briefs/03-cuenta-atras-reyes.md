# Brief 03 · Cuenta atrás para los Reyes Magos

- **Keyword principal:** cuántos días faltan para los reyes magos (variantes: cuándo vienen los reyes magos; cuenta atrás reyes magos)
- **Intención:** informacional y estacional. Pico del 1 al 6 de enero, con una cola de consulta en diciembre.
- **Destino:** página nueva `/cuenta-atras-reyes-magos`, o bloque dentro de `/chat-reyes-magos`. **Recomendación:** página propia, porque la cuenta atrás es una herramienta, no una landing de chat, y `keywords.csv` ya la marca como «cuenta atrás por crear».
- **Público y mensaje:** padres y niños de 3 a 10 años, España. Frase de valor: «Cuenta los días que faltan para que los Reyes lleguen a tu casa.»

## Estado de la regla
Página nueva, no está en la excepción SEO. Texto en voz mágica (los Reyes hablan en primera persona: «Faltan 9 días para que salgamos de Oriente»). Sin datos de niños. Sin mención al mecanismo.

## Estructura
1. H1: Cuántos días faltan para los Reyes Magos.
2. Respuesta directa arriba: la fecha (6 de enero) y el número de días, calculado en el cliente con la fecha de hoy en Madrid. (Con JavaScript, pero debe haber un texto estático con la fecha para que los buscadores lo lean.)
3. Mensaje diario de los Reyes (uno por día, corto, que se pueda compartir sin datos de niños).
4. Bloque «¿Cuándo llegan los Reyes a España?»: 5 de enero por la noche, 6 de enero por la mañana (confirmar con fuente antes de publicar).
5. Enlaces a `/carta-reyes-magos` y `/chat-reyes-magos`.
6. FAQ: ¿por qué se celebra el 6 de enero?, ¿qué pasa si la carta se entrega tarde?, ¿a qué hora llegan?

## Puntos a cubrir
- Fecha y origen: los Reyes se celebran el 6 de enero por la tradición de la Epifanía; el Evangelio de Mateo no dice cuántos eran (ya citado en `/historia-reyes-magos`).
- La cuenta atrás debe funcionar sin cookies ni datos del usuario.

## Preguntas que debe responder para IA (GEO)
- «¿Cuántos días faltan para el 6 de enero?»
- «¿Cuándo llegan los Reyes Magos a España?»

## Hipótesis y medición
- Hipótesis: una cuenta atrás con respuesta directa capta búsquedas del 1 al 6 de enero y envía tráfico a `/chat-reyes-magos`.
- Medir: impresiones y clics de la consulta del 15 de diciembre al 6 de enero en Search Console; clics a `/crear` con `?src=cuenta-atras-reyes`.
- Decisión: solo se escala si en el primer pico (1-6 enero) hay clics; si no, queda como bloque de `/chat-reyes-magos`.

## Riesgos
- **Competencia alta y en LatAm:** los primeros resultados de hoy son noticias de México y Argentina. Una página española con la fecha correcta puede competir en España, pero el top es de medios grandes. Riesgo de no entrar.
- Fecha: no fijar la fecha de llegada como verdad absoluta; la tradición tiene matices por región.

## Supuestos
- Volumen: sin medir. Lo más probable es que el pico sea muy estacional (ene); no se hace plan de enlaces hasta tener Search Console de diciembre.
- Se propone hacerlo **en enero** (lanzar antes de 1 de enero) porque ahora el pico no ha llegado.
