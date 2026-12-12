---
name: depurar
description: Depuración sistemática de fallos en Línea Mágica (e2e, typecheck, Railway, Supabase): reproducir, aislar, hipótesis y prueba. Solo la invoca el usuario.
disable-model-invocation: true
---

# Depurar

Argumento: descripción del fallo o comando que falla (`$ARGUMENTS`).

1. **Reproduce** antes de tocar código: ejecuta el comando exacto y guarda la primera línea de error.
2. **Aísla**: busca la causa más pequeña posible (un test, un fichero, un commit con `git bisect` si hace falta).
3. **Hipótesis**: escribe una sola frase con la causa probable y qué prueba la confirmaría.
4. **Prueba**: haz el cambio mínimo que la confirme o descarte. Un cambio por hipótesis.
5. **Verifica**: vuelve a ejecutar el comando original y `npm run typecheck`. Si tocas páginas públicas, también `npm run test:e2e -- magia`.
6. **Informa**: causa, cambio, comando de verificación y lo que quedó sin comprobar.

Reglas del proyecto: no tocar `.env*`, no saltarse tests (ni marcarlos como omitidos para pasar), no ejecutar SQL destructivo sin confirmación y no hacer commit sin petición.
