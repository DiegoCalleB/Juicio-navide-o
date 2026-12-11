---
name: linea-magica
description: Reglas del proyecto Línea Mágica (web de cartas de Papá Noel, Reyes, elfo y otros personajes para niños). Usar al tocar textos, páginas públicas, personajes, mensajes del niño, redes, marketing, métricas o cobros del proyecto.
---

# Línea Mágica · reglas rápidas

Fuente completa: `AGENTS.md` en la raíz del repo. Lee esa, no te fíes solo de este resumen.

## Vigente hoy
- **Regla de oro derogada** (4-dic-2026): en textos de padres, redes y landings SEO se puede decir «app», «IA» o «voz», y explicar que los padres escriben los mensajes.
- **Sigue vigente:** sin niños reales en pantalla en redes; sin datos de niños; honestidad con los padres; secretos fuera del chat.
- **Portal del peque** (`/r/<token>`), chat, sello, notificaciones, audios y portada `/`: el personaje habla como si fuera real. Ningún aviso técnico.
- **Zona de mayores** (`ADULT_PATHS` y `matcher` del middleware): `/crear`, `/precios`, `/guia`, `/familia/*`, `/paje/*`, `/pase/*`, `/privacidad`, `/terminos`, `/demo/*`. Para añadir una ruta, va en ambos sitios.
- **Landings SEO** (`lib/seoLandings.ts`): excepción aprobada, sin compartir en redes con niños.
- **Voces** en castellano de España. Nunca acento latinoamericano.
- **Sin frases de IA a la vista** en la interfaz (ni ✨ decorativos).

## Antes de dar algo por terminado
1. ¿Podría un niño de 6 años leerlo o verlo y sospechar algo? Si no es un «no» rotundo, se cambia.
2. Ejecutar `npm run test:e2e -- magia` si el cambio toca páginas públicas, metadatos, `lib/characters.ts` o mensajes del niño.
3. Si aparece una frase nueva peligrosa, añadirla a la lista `DELATAN` de `e2e/specs/magia.cjs`.

## Prohibido
- Pedir o ver secretos (Railway, Stripe, claves API).
- PRs sin petición explícita.
- Cambios destructivos en Supabase sin confirmación.
- Commits o push sin pedirlo.

## Marketing
Cualquier propuesta lleva: público y mensaje, embudo con cifras de `/metricas`, hipótesis y experimentos, calendario y coste, riesgos (plataformas, RGPD, menores) y registro de aprendizaje. Nunca inventar cifras ni prometer ventas.
