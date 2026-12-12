---
name: mapa-proyecto
description: Genera o actualiza docs/mapa.md, un índice corto de Línea Mágica con rutas y responsabilidades, para ahorrar exploración y tokens. Solo la invoca el usuario.
disable-model-invocation: true
---

# Mapa del proyecto

1. Lista la estructura con `git ls-files` (sin `node_modules`, `.next` ni `package-lock.json`).
2. Agrupa por carpeta de primer nivel: `app/`, `components/`, `lib/`, `middleware.ts`, `supabase/migrations/`, `e2e/specs/`, `scripts/`, `services/`, `docs/`.
3. Para cada carpeta, una línea: qué hace y 2-4 ficheros clave. Para `app/`, agrupa por ruta pública, de padres, del portal del niño y de API.
4. Marca en el mapa las zonas sensibles: `middleware.ts` (puerta de mayores), `lib/characters.ts`, `lib/seoLandings.ts`, `supabase/migrations/`, cobros.
5. Escribe `docs/mapa.md`. Máximo 120 líneas. Sin copiar código.
6. Si ya existe, actualiza solo lo que cambió (compara con `git diff` del fichero).
7. No incluyas secretos, tokens ni datos de niños.
