# REGLA DE ORO (histórico, DEROGADA)

> **Derogada por el dueño el 2026-12-04** («olvida la regla de oro para siempre»). Ya no es una restricción de diseño, texto, vídeo ni redes. Se conserva como memoria del proyecto y para el caso de estudio del TFM. **La web actual no se ha cambiado por esa decisión**: se cambia solo lo que el dueño pida.
> Lo que sigue vigente de aquella etapa: sin niños reales en pantalla en redes, sin datos de niños y honestidad con los padres (ver `AGENTS.md` §5).

## La regla anterior
**Nada en la web, en la app ni en el contenido de redes puede hacer dudar a un niño de que es real.** Para un niño, Papá Noel, los Reyes, el elfo Chispa y el Ratoncito Pérez existen y le escriben de verdad. Ante la duda entre «más claro para los padres» y «más seguro para la fantasía», ganaba la fantasía.

- **Lo que ve el niño** (`/r/<token>`, chat, sello, notificaciones, audios, saludo): el personaje hablaba siempre en primera persona y como si fuera real. Nunca «app», «IA», «voz sintetizada», «tus padres contestan», «mensaje programado», «paje» ni avisos técnicos. Los errores se explicaban con magia.
- **Lo que ven los padres** (`/paje`, `/familia`, `/crear`, `/precios`): protegido por PIN y sin enlaces públicos; las páginas que explican que los padres contestan iban tras la puerta de adultos.
- **Redes:** se publicaba la magia, no el truco («mirad lo que ha hecho Chispa esta noche»), sin niños en pantalla y a cualquier hora.
- **Antes de dar algo por terminado:** «¿podría un niño de 6 años leerlo o verlo y sospechar algo?».
- **Prueba:** `npm run test:e2e -- magia` navegaba como un niño y fallaba si una página pública, metadato, manifiesto, sitemap, robots o el portal contenían una frase de la lista `DELATAN`.

## Cómo estaba hecho
- Mundo mágico público: `/` y `/diario-de-chispa`, con metadatos, OG, manifiesto, sitemap y robots neutros. Lo más vistoso era mágico (diario, chat de ejemplo, Polo Norte) y el acceso de los mayores eran dos enlaces aburridos («Mi cuenta» arriba y «Condiciones de uso» abajo, 13-15 px).
- Zona de mayores tras la puerta: `/crear`, `/precios`, `/guia`, `/ideas-elfo/*`, `/familia/*`, `/paje/*`, `/pase/*`, `/privacidad`, `/terminos`, `/demo/*`. Sin botones de compartir las instrucciones.
- La puerta se apagó el 2026-11-28 (ver `docs/reglas-detalle.md`).

## Excepción SEO (decisión del dueño, 2026-12-03)
El posicionamiento orgánico pasó por delante de la fantasía **solo en las landings públicas de SEO**: `/chat-papa-noel`, `/chat-reyes-magos`, `/chat-ratoncito-perez`, `/chat-elfo-navidad`, las regionales (`/chat-olentzero`, `/chat-tio-de-nadal`, `/chat-apalpador`), una por Rey (`/chat-rey-melchor`, `/chat-rey-gaspar`, `/chat-rey-baltasar`) y `/ideas-elfo` y `/ideas-elfo/sin-tiempo` (indexables desde el 4-dic; el resto de `/ideas-elfo/<noche>` no sale en el sitemap). Texto en `lib/seoLandings*.ts`. Ahí se podía explicar con naturalidad que los padres escriben los mensajes.
Para volver atrás: retirar esas rutas del sitemap y poner `robots: { index: false }`.
