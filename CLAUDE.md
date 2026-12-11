# Línea Mágica · Instrucciones para Claude Code

**Fuente de verdad: `AGENTS.md`.** Léelo antes de tocar textos, páginas públicas, personajes, mensajes del niño, redes, métricas o cobros. Si este fichero y `AGENTS.md` discrepan, manda `AGENTS.md`.

## Qué es
Web/PWA en Next.js 15 + React 19 + TypeScript. Cartas y chats mágicos para niños (Papá Noel, Reyes, elfo, Ratoncito Pérez y otros) que gestionan los padres. Datos en Supabase (`supabase/migrations`). Despliegue en Railway.

## Comandos
- `npm run dev`: servidor de desarrollo.
- `npm run typecheck`: comprobación de tipos. Ejecútalo antes de dar algo por terminado.
- `npm run test:e2e -- <suite>`: pruebas de navegador (`e2e/specs/`). Para la magia: `npm run test:e2e -- magia`.
- `npm run test:load`: prueba de carga.
- Si hay Playwright y Chromium en la máquina, pasa `--trace off` salvo que pidan trazas.

## Entornos
- **desarrollo**: rama de trabajo + servicio «Mensajeria-desarrollo» en Railway, almacén en memoria.
- **producción**: rama `ccr-2a8d97cf-nbzebl` y `main`, Supabase real.
- Se prueba en desarrollo y se publica con fast-forward.

## Reglas que no se saltan
- **Regla de oro derogada** (4-dic-2026), pero sigue vigente: sin niños reales en pantalla en redes, sin datos de niños, honestidad con los padres.
- El portal del peque (`/r/<token>`), el chat, el sello, las notificaciones, los audios y la portada `/` no pueden delatar que el personaje no es real.
- Zona de mayores: rutas en `ADULT_PATHS` y en el `matcher` de `middleware.ts`. Para añadir una, hay que tocar las dos.
- Voces siempre en castellano de España.
- Sin avisos de IA ni ✨ decorativos en la interfaz.
- Secretos (Railway, Stripe, claves API): los pone el usuario. Nunca los pidas, muestres ni copies al chat ni a ficheros.
- Sin cambios destructivos en Supabase sin confirmación explícita.
- No crear PRs, ni hacer commit o push, sin que te lo pidan. La rama de trabajo es `claude/youthful-fermi-soxskk`.

## Antes de dar algo por terminado
1. `npm run typecheck`.
2. Si tocas páginas públicas, metadatos, `lib/characters.ts`, `lib/seoLandings.ts` o mensajes del niño: `npm run test:e2e -- magia`.
3. Revisa los textos nuevos con la lista de frases prohibidas de `AGENTS.md`.

## Automatizaciones del proyecto
- Skill `linea-magica`: resumen de reglas de `AGENTS.md`.
- Skill `create-migration` y `revisar-publicacion`: solo las invoca el usuario (`/create-migration`, `/revisar-publicacion`).
- Subagentes `security-reviewer` y `magia-auditor`: revisiones bajo demanda.
- Hooks: aviso al tocar páginas públicas; bloqueo de ediciones a `.env*`; typecheck al terminar si hay `node_modules`.
- MCP del proyecto en `.mcp.json`: context7 (documentación actual) y Playwright (ver la web).
