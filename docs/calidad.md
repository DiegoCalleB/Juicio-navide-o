# Calidad medida

Cifras reales con fecha y cómo se obtuvieron. **Solo se anota lo que se midió**: si una cifra no se puede reproducir con el comando de la tabla, no va aquí. Última medición: 2026-12-05 (entorno de desarrollo en la nube, Node 22). Tras la actualización de dependencias se repitieron build (90 páginas) y los specs `health seo magia english polish edit reyes`, todos en verde; la suite estable completa la ejecuta la CI.

## Puerta de calidad (CI)
`.github/workflows/ci.yml`, en cada PR y en cada rama de entorno **antes** de publicar:

| Trabajo | Comprueba | Comando local |
|---|---|---|
| Calidad | Tipos, ESLint, pruebas unitarias, `npm audit` (críticos), build de producción | `npm run check` + `npm run build` |
| Navegador | Suite e2e **estable** con Chromium (bloquea) y suite pendiente (informativa) | `npm run test:e2e -- --stable` · `-- --stale` |

Pendiente del dueño: en GitHub → Ajustes → Branches, proteger la rama de producción exigiendo que ambos trabajos estén en verde (hoy la CI informa pero no puede impedir un fast-forward).

## Resultados de la medición

| Indicador | Resultado | Cómo se mide |
|---|---|---|
| TypeScript | Sin errores; `strict` + `noUncheckedIndexedAccess`; **0** `any`/`@ts-ignore` en `app/`, `components/`, `lib/`, `services/` | `npm run typecheck` (~7 s) |
| ESLint | **0 errores**, 8 avisos (eran 50 el 2026-12-05 por la mañana; tope en CI: no pueden subir) | `npm run lint:ci` |
| Pruebas unitarias | **62 de 62** en 6 archivos, < 1 s | `npm run test:unit` |
| Sensibilidad de las pruebas | Una mutación deliberada en `sanitizeText` hizo fallar 2 pruebas (no son vacuas) | Prueba manual, 2026-12-05 |
| Build de producción | Correcto en 41 s; JS compartido de primera carga 103 kB | `npm run build` |
| Dependencias | `npm audit` (producción **y** desarrollo): **0 vulnerabilidades**. Se actualizó `next` a 15.5.29 (cerraba 3 avisos moderados) y `vitest` a 5.1.2 (cerraba 1 crítico y 1 moderado en herramientas de test) | `npm audit` |
| Registros | `console.*` solo en `lib/log.ts` y `lib/securityLog.ts`; tokens redactados | ESLint `no-console` |
| Salud | `GET /api/health` con prueba e2e (`health`) | `npm run test:e2e -- health` |

### Pruebas e2e (navegador)
Ejecución completa del 2026-12-05 (`npm run test:e2e`, Chromium, almacén en memoria): **43 bloques, 881 de 907 comprobaciones en verde**. Para saber si los fallos eran regresiones, los 12 bloques con fallos se repitieron en el commit anterior a los cambios de calidad: **resultados idénticos, bloque a bloque** → ninguna regresión introducida; son pruebas que quedaron obsoletas tras rediseños y decisiones (puerta apagada 28-nov, sitemap de ideas 4-dic, panel con «⚙️ Ajustes»…).

- **Estables (bloquean la CI):** `npm run test:e2e -- --stable`. Incluye `avatar`, que estaba obsoleto y se **corrigió** (9/9; el editor de foto ahora está en Ajustes).
- **Pendientes de actualizar (informativos, no bloquean):** `npm run test:e2e -- --stale`. Lista `STALE` en `e2e/run.cjs`. Se quita de la lista al arreglar el spec.

| Spec pendiente | Comprobaciones fallidas | Causa (lo que se sabe) |
|---|---|---|
| `landing` | 1 | «portada corta»: ahora mide 3876 px frente a 4 pantallas de móvil (844 px): la portada creció |
| `family` | 1 | Espera la puerta de adultos (apagada el 28-nov) |
| `ideas` | 2 | Espera la puerta de adultos y que las ideas **no** estén en el sitemap (indexables desde el 4-dic) |
| `prueba` | 2 | Espera la puerta de adultos |
| `pin` | 1 | «el portal nuevo de la misma familia nace protegido con el mismo PIN»: **sin investigar**; podría ser spec o comportamiento: revisar primero |
| `correo` | 1 | «la alerta no se repite durante una hora» (4 → 4): **sin investigar**; es antiinundación de alertas de seguridad: prioridad |
| `botones` | 9 | Atribución de origen y «Quién entra»: **sin investigar**; puede ser artefacto de los contadores en memoria del servidor de desarrollo. Confirmar con datos reales de `/metricas` en producción antes de citarlos en el TFM |
| `comentarios` | 1 | Resumen de correos y comentarios en `/metricas` |
| `duende` | 3 | Ideas del elfo en el panel (24 ideas, tarjeta al elegir, fuera de campaña): UI cambiada, sin investigar |
| `rooms` | 3 | Lista de salas del móvil («Cambiar», niño y personaje, «Abrir panel»): sin investigar |
| `pwa` | 1 | Aviso de instalar en el móvil del peque: sin investigar |
| `caps` | 1 (cuelga) | `waitForNavigation` supera 30 s: sin investigar |

### Base de datos (Supabase, solo lectura, 2026-12-05)
- **Seguridad:** 0 avisos de nivel WARN o ERROR. 10 avisos INFO «RLS activado sin políticas» en `feedback`, `metrics_daily`, `metrics_seen`, `parent_contacts`, `passes`, `presencia`, `presencia_historial`, `room_messages`, `rooms` y `voice_spend`. Es **intencionado**: sin políticas, el acceso público y con clave anónima queda denegado y solo el servidor (clave secreta, tras validar el token) lee y escribe (ADR-001).
- **Rendimiento:** 1 clave foránea sin índice (`passes.parent_pass_id`) y 6 índices «sin uso». Con el tráfico actual y los cobros apagados no se tocan; se reevalúan al reactivar los pases.

## Límites conocidos (honestidad)
- No hay medición de cobertura de código ni de Lighthouse/Core Web Vitals todavía: no se publican cifras que no existen.
- Hay 27 etiquetas `<img>` y ninguna usa `next/image`.
- Componentes grandes pendientes de dividir: `PajePanel.tsx` (1394 líneas), `CreateRoomForm.tsx` (584), `app/metricas/page.tsx` (557), `PanelItFr.tsx` (544).
- Sin monitor externo de errores (Sentry o similar): requiere cuenta y clave del dueño. Mientras tanto, logs JSON en Railway y `/api/health`.
- El bus de tiempo real y el límite de intentos del PIN viven en memoria: una sola réplica (ADR-002).

## Cómo mejorar un indicador
1. Arregla y baja el número: por ejemplo `--max-warnings` en `lint:ci` (`package.json`).
2. Vuelve a medir con el comando de la tabla y actualiza esta página con fecha.
3. Si la mejora es una decisión (herramienta, regla, umbral), añade su ADR en `docs/decisiones.md`.
