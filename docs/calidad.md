# Calidad medida

Cifras reales con fecha y cómo se obtuvieron. **Solo se anota lo que se midió**: si una cifra no se puede reproducir con el comando de la tabla, no va aquí. Última medición: 2026-12-05 (entorno de desarrollo en la nube, Node 22).

## Puerta de calidad (CI)
`.github/workflows/ci.yml`, en cada PR y en cada rama de entorno **antes** de publicar:

| Trabajo | Comprueba | Comando local |
|---|---|---|
| Calidad | Tipos, ESLint, pruebas unitarias, `npm audit` (críticos), build de producción | `npm run check` + `npm run build` |
| Navegador | Suite e2e completa con Chromium | `npm run test:e2e` |

Pendiente del dueño: en GitHub → Ajustes → Branches, proteger la rama de producción exigiendo que ambos trabajos estén en verde (hoy la CI informa pero no puede impedir un fast-forward).

## Resultados de la medición

| Indicador | Resultado | Cómo se mide |
|---|---|---|
| TypeScript | Sin errores; `strict` + `noUncheckedIndexedAccess`; **0** `any`/`@ts-ignore` en `app/`, `components/`, `lib/`, `services/` | `npm run typecheck` (~7 s) |
| ESLint | **0 errores**, 50 avisos (tope en CI: no pueden subir) | `npm run lint:ci` |
| Pruebas unitarias | **62 de 62** en 6 archivos, < 1 s | `npm run test:unit` |
| Sensibilidad de las pruebas | Una mutación deliberada en `sanitizeText` hizo fallar 2 pruebas (no son vacuas) | Prueba manual, 2026-12-05 |
| Build de producción | Correcto en 41 s; JS compartido de primera carga 103 kB | `npm run build` |
| Registros | `console.*` solo en `lib/log.ts` y `lib/securityLog.ts`; tokens redactados | ESLint `no-console` |
| Salud | `GET /api/health` con prueba e2e (`health`) | `npm run test:e2e -- health` |

### Pruebas e2e (navegador)
E2E_RESULTADOS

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
