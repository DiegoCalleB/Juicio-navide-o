---
name: redactar-magia
description: Redacta o revisa textos que puede leer un niño o que son públicos en Línea Mágica, aplicando AGENTS.md, la lista DELATAN y un repaso de estilo. Solo la invoca el usuario.
disable-model-invocation: true
---

# Redactar magia

Argumento: texto a redactar o ruta a revisar (`$ARGUMENTS`).

1. Lee la sección «Qué implica» de `AGENTS.md` (`grep -n "^## " AGENTS.md` primero) y la lista `DELATAN` de `e2e/specs/magia.cjs`.
2. Redacta o revisa con primera persona del personaje, sin avisos técnicos en el portal del niño, la portada ni el chat.
3. Para padres, redes y landings SEO la regla de oro está derogada: se puede hablar de «app» o «IA», pero no en el portal del niño.
4. Pasa la lista DELATAN sobre el texto resultante y corrige cualquier coincidencia.
5. Repasa el estilo: frases cortas, sin muletillas de IA, sin ✨ ni avisos de IA en la interfaz. Voz en castellano de España.
6. Pregunta de control: ¿podría un niño de 6 años leerlo y sospechar algo? Si no es un «no» rotundo, reescribe.
7. Devuelve el texto final y, en una línea, qué cambiaste.
