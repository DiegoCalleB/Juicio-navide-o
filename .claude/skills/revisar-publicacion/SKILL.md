---
name: revisar-publicacion
description: Checklist previa a publicar cambios de Línea Mágica: tipos, prueba de magia, textos y rama. Solo la invoca el usuario.
disable-model-invocation: true
---

# Revisar antes de publicar

1. `git status` y `git branch --show-current`: confirma que la rama es la de trabajo y que no hay ficheros inesperados.
2. `npm run typecheck`: debe pasar sin errores.
3. Si hay cambios en páginas públicas, metadatos, `lib/characters.ts`, `lib/seoLandings.ts` o mensajes del niño: `npm run test:e2e -- magia`. Si falla, muestra la frase exacta que delata.
4. Revisa los textos nuevos contra la lista de frases prohibidas de `AGENTS.md`.
5. Comprueba que no hay secretos en el diff: `git diff --staged` y `git diff` buscando claves, tokens o URLs con credenciales.
6. Resume el resultado en una tabla: comprobación, estado, detalle. No publiques nada: el paso final lo decide el usuario.
