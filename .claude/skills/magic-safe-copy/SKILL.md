---
name: magic-safe-copy
description: Revisa o reescribe cualquier texto público de Línea Mágica contra la REGLA DE ORO vigente y la lista DELATAN. Úsalo antes de dar por terminado cualquier texto, metadato, alt, OG o comentario que vea un niño.
---

# magic-safe-copy

Antes de dar un texto por terminado, aplica AGENTS.md («REGLA DE ORO», «Cómo comprobarlo»).

## Estado de la regla (2026-12-04)
- La REGLA DE ORO está DEROGADA para textos generales: se puede hablar de «app», «IA» o «voz», y de que los padres escriben.
- Sigue vigente para: `/r/<token>` (portal del peque), chat, sello, notificaciones, audios, portada `/`, y redes sin niños reales. Ahí, la magia nunca se rompe.
- Las landings SEO (`lib/seoLandings.ts`) pueden explicar que los padres escriben.
- Si la regla vigente no está clara, pregunta al dueño antes de decidir.

## Pasos
1. Identifica la superficie: portal del peque, portada, zona de padres, landing SEO, redes.
2. Si es portal del peque, chat o redes: busca frases de la lista `DELATAN` (`e2e/`) y aplica la prueba del niño de 6 años.
3. Si es zona de padres o landing SEO: revisa honestidad (lo que se promete existe en el producto, según `/prueba` y `/privacidad`).
4. Revisa también metadatos, OG, `alt`, títulos y mensajes de error.
5. Ejecuta `npm run test:e2e -- magia` si tocaste páginas públicas.

## Salida
Lista de cambios propuestos, con línea o archivo, y la frase exacta que falla.
