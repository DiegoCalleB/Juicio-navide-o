# Línea Mágica · AGENTS.md

> **OBJETIVO DEL PROYECTO: SACAR MATRÍCULA DE HONOR en el Trabajo de Fin de Máster.** Cada decisión se contrasta con esa meta: ¿suma rigor, evidencia, calidad de ingeniería o trazabilidad? Lo que la pone en riesgo (cifras inventadas, atajos sin tests, decisiones sin registrar, textos sin honestidad) no se hace.
> Léelo entero al empezar: es corto a propósito. El detalle vive en `docs/` y solo se abre si la tarea lo toca (§11).
> Si algo de aquí choca con el código, manda el código: corrige este archivo en el mismo commit. Revisado: 2026-12-05.

## 1. Qué es y por qué importa

Web/PWA (lineamagica.es) donde madres y padres abren un **portal** y contestan, desde el móvil y **como el personaje** (Papá Noel, los Reyes Magos, el elfo Chispa, el Ratoncito Pérez, el Tió de Nadal, Olentzero, el Apalpador, el Hada, la Befana, Saint Nicolas…), al chat de su peque: texto, fotos, audios, voz del personaje, sorpresas programadas y vídeo de la reacción (se queda en el móvil de los padres, nunca se sube).
Sin cuentas: el enlace secreto es la llave. Idiomas: es (principal), en, it, fr; ca y eu para los personajes regionales.

**Doble objetivo:** (1) un producto que las familias usen y recomienden; (2) un **TFM de máster de marketing digital con IA (BIG School) con matrícula de honor**. No conocemos la rúbrica: se maximiza lo que sí controlamos: rigor, medición real, documentación, calidad de ingeniería verificable, trazabilidad de decisiones y cero cifras inventadas. Es una exigencia de calidad, no una promesa de resultados.

**Tracción** (dato del dueño, 2026-12-05): **más de 270 portales creados**. Referencia: el contador público partió de 147 portales el 2-dic (`PORTALES_BASE`).
La fuente de verdad es `/metricas` (`portal_creado`, `familia_nueva`, origen `?src=`). Nunca escribir cifras a mano en la web ni en copys; cuando el dueño dé una cifra nueva, se actualiza esta línea con fecha.

## 2. Stack y comandos

Next 15 (App Router) · React 19 · TypeScript 5.9 estricto · Tailwind 3.4 · zod 4 · Supabase (Postgres + Storage) · Railway · ElevenLabs (voz) · Gemini (ayudante, apagado) · Stripe (apagado) · Resend (correo) · Vitest · Playwright. Node ≥ 22 (`.nvmrc`).

| Qué | Comando |
|---|---|
| Instalar / arrancar | `npm ci` · `ROOMS_STORE=memory npm run dev` (sin Supabase) |
| **Antes de cada commit** | `npm run check` (= `typecheck` + `lint` + `test:unit`, ~15 s) |
| Unitarias (`lib/` y `services/` sobre el almacén en memoria) | `npm run test:unit` (< 2 s) · `npx vitest run tests/unit/<archivo>` · cobertura: `npm run test:coverage` (la CI exige un suelo) |
| Lint (errores = fallo; 0 avisos: el tope de la CI es 0) | `npm run lint` · `npm run lint:ci` · `npm run lint:fix` |
| Navegador filtrado (lo normal) | `npm run test:e2e -- <spec> [<spec>…]` (coincidencia por subcadena) |
| Suite e2e completa (antes de publicar; es lo que bloquea la CI) | `npm run test:e2e` (`-- --stable` excluye los de la lista `STALE`, hoy vacía) |
| Build de producción | `npm run build` (necesita `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `FINGERPRINT_SALT`; vale cualquier valor largo) |
| Facturación / fecha simulada / voz real | `-- --billing` · `-- --now=2026-11-28T12:00:00+01:00` · `-- --voice` (**gasta créditos**: solo si el dueño lo pide) |
| Carga · changelog | `npm run test:load` · `node scripts/changelog.mjs` |

Las e2e arrancan solas la app con `ROOMS_STORE=memory` (sin Supabase ni gasto) y fecha fija. Chromium: en la nube `CHROMIUM_PATH=/opt/pw-browsers/chromium`; si no, `npx playwright install chromium`.
No hay Prettier a propósito (ADR-014): no reformatees archivos enteros; respeta el estilo del archivo que editas (`.editorconfig`).

## 3. Mapa del repo (para no explorar a ciegas)

- `app/` rutas: portada y landings públicas (`chat-*`, `diario-de-chispa`, `polo-norte`, `reyes`, `en|it|fr|ca|eu`), niño `r/[token]`, padres `paje/`, `familia/`, `pase/`, `crear`, `precios`, `guia`, `prueba`, `mayores`, `metricas` (privado), `app/api/*` (rooms, stripe, cron, evento, presencia, comentarios, **health**…).
- `components/features/royal-chat/` (chat, `PajePanel` 1394 líneas, `CreateRoomForm`), `components/ui/`, `components/seo/`.
- `lib/` lógica y textos: `characters*.ts` (registro; **894 líneas**), `seoLandings*.ts`, `ui.<idioma>.ts`, `metrics.ts`, `spend.ts`, `adultGate.ts`, `voice.ts`, `i18n.ts`, `http.ts` (`guarded`: límite de frecuencia + errores), **`log.ts`** (logger).
- `services/` negocio: `rooms.ts`, `passes.ts`, `pin.ts`, `realtime.ts` (bus **en memoria: una sola réplica**), `room-store/{memory,supabase}.ts`.
- `tests/unit/` (Vitest) · `e2e/specs/` (47 pruebas de navegador) · `supabase/migrations/` (27, en orden) · `scripts/` · `docs/`.
- Raíz: `README.md` (arquitectura con diagramas), `CHANGELOG.md` (generado: **no lo leas**), `backlog.md` (ideas aparcadas, **no vigente**), `Marketing.md`, `SEO.md`, `Plan-SEO-Primer-Puesto.md`.

**Recetas:** personaje nuevo = entrada en `lib/characters.ts` + voz en `lib/voice.ts` + avatar (`RoyalAvatar`). Ruta solo para mayores = `ADULT_PATHS` en `lib/adultGate.ts` (el `matcher` del middleware ya cubre todo). Migración nueva = fichero nuevo con fecha, nunca editar una aplicada, y se aplica **antes** que el código que la usa. Ruta API nueva = `guarded()` de `lib/http.ts` + entrada validada con zod.

## 4. Cómo trabajar (ahorro de tokens y de tiempo)

1. **Busca antes de leer.** `Grep` por símbolo y `Read` con `offset/limit`. No leas enteros `lib/characters*.ts`, `lib/seoLandings*.ts`, `lib/ui.*.ts`, `backlog.md`, `CHANGELOG.md`, `PajePanel.tsx`, `CreateRoomForm.tsx`, `app/metricas/page.tsx`.
2. **No releas** lo que ya está en la conversación ni verifiques una edición que no falló.
3. **Pruebas en capas:** lógica pura → unitaria (segundos); flujos de navegador → solo los specs del área (tabla de abajo). Suite e2e completa solo antes de publicar.
4. **Cambios pequeños y verificables:** un tema por commit, mensaje en español en imperativo y describiendo el efecto (alimenta el changelog). Edita con `Edit`, no reescribas archivos enteros.
5. **No uses subagentes** salvo que el dueño lo pida; el repo se explora mejor con `Grep`/`Glob`.
6. **Nunca abras** `.next*`, `node_modules`, `package-lock.json`, `public/` (binarios) ni `e2e/out`.
7. **Respuestas breves:** qué cambiaste, qué probaste, qué queda. Sin párrafos de relleno.
8. **Duda de producto o decisión del dueño:** pregunta una vez, con opciones y una recomendación. No inventes decisiones.

| Si tocas… | Corre (además de `npm run check`) |
|---|---|
| Personajes, mensajes, portal del niño | `reyes raton duende hada olentzero apalpador magia` |
| Idiomas | `locale english` |
| SEO, landings, sitemap, robots | `seo magia` |
| Pagos, precios, pases | `gratis` · `-- --billing` · `-- --now=…` (`blackfriday`) |
| Métricas, contadores, botones | `metricas botones` |
| Correo, comentarios | `correo comentarios` |
| PIN, rutas de mayores, seguridad | `pin magia` |
| Presencia · salud | `presence` · `health` |
| Donativos | `STRIPE_FAKE=1 DONATIONS_ON=1 PAYMENTS_OFF=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs donar` |

La lista `STALE` de `e2e/run.cjs` está **vacía** (2026-12-06): todos los specs son vinculantes. Si un spec falla, es tu cambio salvo que se demuestre lo contrario; si un rediseño lo deja obsoleto, **arréglalo en el mismo commit**. Ojo: el servidor de pruebas guarda estado en memoria (buzón, contadores), así que un fallo suelto tras muchas repeticiones puede ser estado sucio: reinicia el servidor antes de juzgar.

## 5. Reglas innegociables (vigentes)

- **Niños:** sin niños reales en pantalla en redes. Sin nombres, datos ni fotos de niños fuera de lo imprescindible. Nunca se envía el nombre del niño a terceros (Gemini recibe «[nombre]»). Las métricas no guardan IP, edad ni datos de niños.
- **Honestidad con los padres:** lo que promete un anuncio o una página existe en el producto. Precios y condiciones: solo lo que ya dicen `/prueba`, `/privacidad` y `/terminos`. «De momento es gratis», nunca «gratis esta Navidad».
- **Secretos:** los pone el dueño en Railway. Nunca pedirlos, verlos ni imprimir sus valores; comprueba solo que existen.
- **Tokens y enlaces:** `/r/*` y `/paje/*` van con `no-store`, `noindex` y `Referrer-Policy: no-referrer`. Nunca guardar ni loguear el token.
- **Logs:** solo con `logError`/`logWarn` de `lib/log.ts` (redacta tokens). `console.*` está prohibido por ESLint. Nada de textos de niños, nombres ni claves en logs.
- **Código:** sin `any` ni `@ts-ignore`. Entrada pública validada con zod. Una ruta API nueva no sale sin `guarded()`.
- **Voz:** siempre castellano de España; nunca acento latinoamericano. Si la voz o el tope falla, el mensaje llega **por escrito**: no se pierde.
- **Plataforma:** web/PWA solo, sin app nativa.
- **UI:** sin avisos de «hecho con IA» ni ✨ decorativos en la interfaz (estética; no impide explicar con naturalidad cómo funciona, ver §6).
- **Git y datos:** sin PRs si no se piden. Sin cambios destructivos en Supabase sin confirmación. Trabaja y empuja solo en la rama de la sesión; los fast-forward a `desarrollo` y producción los confirma el dueño.
- **Fuera de alcance sin permiso del dueño:** activar cobros, donativos o el ayudante, publicar en redes y tocar Stripe.

## 6. REGLA DE ORO: derogada (2026-12-04)

El dueño la derogó («olvida la regla de oro para siempre»). **Ya no es criterio de diseño, texto, vídeo ni redes**: se puede explicar que los padres escriben los mensajes y hablar de «app», «IA» o «voz».
La web **no se ha cambiado** por esa decisión: se cambia solo lo que el dueño pida. La prueba `magia` sigue como red de seguridad de rutas; puede actualizarse o retirarse cuando él lo pida.
Historial completo y la excepción SEO: `docs/regla-de-oro-historico.md`. `Marketing.md`, `SEO.md` y `Plan-SEO-Primer-Puesto.md` aún la citan como marco: léelos teniendo esto presente.

## 7. Estado de producto (interruptores)

| Interruptor | Estado según decisiones del dueño | Nota |
|---|---|---|
| `PAYMENTS_OFF=1` | **Activo**: todo gratis (desde 30-nov) | Quitarlo reactiva cobros y límites; no toca claves de Stripe |
| `DONATIONS_ON` | Apagado | «Apoyo voluntario» (nombres internos `donar_*`); consultar gestor antes |
| `ASSISTANT_OFF=1` | Activo (desde 1-dic, sin saldo) | Ayudante de mensajes con Gemini |
| `NEXT_PUBLIC_ENABLE_VOICE` | Activa por defecto; `0` la apaga | Se lee al compilar: requiere redeploy |
| `gateEnabled()` | `false` (28-nov) | Sin puerta de adultos ni pregunta de edad |
| `ROOMS_STORE=memory` | Solo pruebas y entorno `desarrollo` | |

Verifica en Railway antes de afirmar el estado real de producción (solo nombres de variables, nunca valores). Significado de cada variable: `.env.example`.

## 8. Entornos y publicación

`desarrollo` (rama `desarrollo`, servicio «Mensajeria-desarrollo» en Railway, almacén en memoria) → producción (rama `ccr-2a8d97cf-nbzebl` y `main`, Supabase real). Se prueba en desarrollo y se publica con **fast-forward**, con la CI en verde. El despliegue falla si faltan claves críticas (`instrumentation.ts`): es intencionado. Salud: `GET /api/health`. Qué hacer si algo falla: `docs/operaciones.md`.

## 9. Definición de «terminado»

1. `npm run check` limpio (tipos, lint sin errores y sin subir avisos, unitarias).
2. Lógica pura nueva o corregida en `lib/` → su prueba unitaria. Specs e2e del área en verde (§4). Si no pudiste ejecutar algo, dilo.
3. Textos nuevos: honestos, sin cifras inventadas, en castellano de España; si hay más idiomas, los demás `ui.<idioma>.ts` también.
4. Decisión, interruptor o cifra nuevos o cambiados → entrada en `docs/decisiones.md` (ADR) y este archivo o `docs/` actualizados **en el mismo commit**.
5. Commit en la rama de la sesión con el trailer de atribución. Sin PR salvo petición.

## 10. Calidad y evidencia (para la matrícula)

- **Puerta de calidad:** la CI (`.github/workflows/ci.yml`) ejecuta tipos, ESLint, unitarias, `npm audit` crítico, build y la suite e2e completa en cada PR y rama de entorno (sin specs exentos). Pendiente del dueño: proteger la rama de producción exigiendo la CI en verde.
- **Medición honesta:** `docs/calidad.md` guarda las cifras de calidad (pruebas, avisos, tiempos) **solo con lo que se midió y la fecha**. Mejora = baja el límite `--max-warnings` de `lint:ci`.
- **Trazabilidad:** cada decisión del dueño o técnica relevante va a `docs/decisiones.md` (la más reciente arriba, con contexto, decisión, consecuencias y fuente).
- **Marketing (el listón):** toda propuesta (plan, calendario, vídeo, anuncio, texto) trae: (1) público y mensaje (padres 25-45, España; problema; frase única de valor); (2) embudo con métricas reales de `/metricas` por red y vídeo (`?src=`); (3) hipótesis y experimentos con la decisión que sale del resultado; (4) calendario y recursos con coste; (5) riesgos y límites (plataformas, RGPD, menores, honestidad); (6) registro semanal en `docs/marketing/registro.md`, con datos. Siguen vigentes: sin niños en pantalla, sin datos de niños y honestidad con los padres.

## 11. Dónde está el detalle (léelo solo si lo tocas)

| Tema | Archivo |
|---|---|
| Arquitectura con diagramas, variables, tiempo real, borrado, PWA | `README.md` |
| Reglas detalladas: pagos, donativos, correo y comentarios, métricas y privacidad, contadores, gasto de voz, puerta, embudo | `docs/reglas-detalle.md` |
| Decisiones (ADR) | `docs/decisiones.md` |
| Operaciones, despliegue, qué hacer si algo falla | `docs/operaciones.md` |
| Calidad medida | `docs/calidad.md` |
| Regla de oro (histórico) y excepción SEO | `docs/regla-de-oro-historico.md` |
| Marketing del máster · registro semanal · influencers | `Marketing.md` · `docs/marketing/` |
| SEO y GEO · plan · keywords · prompts de IA | `SEO.md` · `Plan-SEO-Primer-Puesto.md` · `docs/seo/` |
| Legal | `docs/legal/` |
| Ideas aparcadas (no construidas) | `backlog.md` |
