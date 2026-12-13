---
name: schema-jsonld
description: Genera y valida JSON-LD (schema.org) para las páginas públicas de Línea Mágica sin revelar el truco. Úsalo al crear o cambiar landings, el diario o la portada.
---

# schema-jsonld

## Reglas
- Nunca incluyas en el JSON-LD frases que delaten cómo funciona la magia (`DELATAN`, `magic-safe-copy`).
- Las páginas de padres (`/crear`, `/prueba`, `/guia`, etc.) no llevan JSON-LD indexable: están en `noindex`.
- Usa `Organization` y `WebSite` en la portada, y `Article` o `BlogPosting` en el diario, si aplica.

## Pasos
1. Revisa la ruta y si está en el sitemap.
2. Genera el JSON-LD con los campos reales de la página (sin inventar valoraciones ni reseñas).
3. Valídalo con el Rich Results Test o el validador de schema.org si el dueño lo pide.

## Salida
Bloque JSON-LD y una línea diciendo si la página es indexable.
