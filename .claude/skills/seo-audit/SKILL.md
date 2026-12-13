---
name: seo-audit
description: Audita SEO técnico de Línea Mágica (metadata, canonical, noindex, sitemap, robots, JSON-LD, headings, Core Web Vitals) contra SEO.md §11. Úsalo al tocar páginas públicas, rutas o sitemap.
---

# seo-audit

Usa `SEO.md` (especialmente §11) como lista de comprobación. No inventes cifras de posicionamiento.

## Pasos
1. Lee `SEO.md` §11 y `lib/adultGate.ts` (`ADULT_PATHS`) y el sitemap.
2. Comprueba que las rutas de padres (`/crear`, `/prueba`, `/guia`, `/familia/*`, `/paje/*`, `/precios`, `/privacidad`, `/terminos`, `/ideas-elfo`, `/pase`, `/en`) tienen `robots: { index: false }` o están fuera del sitemap.
3. Verifica que `robots.txt` bloquea `/r/`, `/api/` y `/mayores`.
4. Revisa `lastModified` del sitemap: debe ser una fecha real, no `now`.
5. Revisa `alternates.canonical` y JSON-LD sin delatar el truco (`magic-safe-copy`).

## Salida
Tabla: ruta, problema, archivo y arreglo propuesto. Prioriza lo que rompe la REGLA DE ORO.
