---
name: create-migration
description: Crea una migración de Supabase para Línea Mágica siguiendo las reglas del proyecto. Solo la invoca el usuario.
disable-model-invocation: true
---

# Crear migración de Supabase

Argumento: descripción del cambio (`$ARGUMENTS`).

1. Lee `AGENTS.md` (sección Supabase) y las migraciones existentes en `supabase/migrations/` para seguir el mismo estilo de nombres.
2. Propón el SQL y espera confirmación explícita antes de crear el fichero. Sin cambios destructivos (DROP, DELETE masivo, ALTER de tipos con pérdida) sin confirmación.
3. Nombre de fichero: `YYYYMMDDHHMMSS_descripcion_corta.sql`, con la fecha actual.
4. Comprueba que no toca columnas de nombre o datos de niños sin necesidad y que los datos nuevos respetan el borrado al borrar el portal.
5. No apliques la migración a producción desde aquí. Indica al usuario cómo aplicarla en desarrollo primero.
6. No hagas commit ni push sin pedirlo.
