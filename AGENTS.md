# Línea Mágica · AGENTS.md

> Léelo entero al empezar: es corto a propósito. El detalle vive en `docs/` y solo se abre si la tarea lo toca (§10).
> Si algo de aquí choca con el código, manda el código: corrige este archivo en el mismo commit. Revisado: 2026-12-05.

## 1. Qué es y por qué importa

Web/PWA (lineamagica.es) donde madres y padres abren un **portal** y contestan, desde el móvil y **como el personaje** (Papá Noel, los Reyes Magos, el elfo Chispa, el Ratoncito Pérez, el Tió de Nadal, Olentzero, el Apalpador, el Hada, la Befana, Saint Nicolas…), al chat de su peque: texto, fotos, audios, voz del personaje, sorpresas programadas y vídeo de la reacción (se queda en el móvil de los padres, nunca se sube).
Sin cuentas: el enlace secreto es la llave. Idiomas: es (principal), en, it, fr; ca y eu para los personajes regionales.

**Doble objetivo:** (1) un producto que las familias usen y recomienden; (2) **Trabajo de Fin de Máster** (máster de marketing digital con IA, BIG School) que aspira a matrícula de honor: rigor, medición real, documentación y cero cifras inventadas.

**Tracción** (dato del dueño, 2026-12-05): **más de 270 portales creados**. Referencia: el contador público partió de 147 portales el 2-dic (`PORTALES_BASE`).
La fuente de verdad es `/metricas` (`portal_creado`, `familia_nueva`, origen `?src=`). Nunca escribir cifras a mano en la web ni en copys; cuando el dueño dé una cifra nueva, se actualiza esta línea con fecha.

## 2. Stack y comandos

Next 15 (App Router) · React 19 · TypeScript 5.9 · Tailwind 3.4 · zod 4 · Supabase (Postgres + Storage) · Railway · ElevenLabs (voz) · Gemini (ayudante, apagado) · Stripe (apagado) · Resend (correo) · Playwright. Node ≥ 22.

| Qué | Comando |
|---|---|
| Instalar / arrancar | `npm ci` · `npm run dev` |
| Tipos (siempre antes de commit) | `npm run typecheck` |
| Pruebas filtradas (lo normal) | `npm run test:e2e -- <spec> [<spec>…]` (coincidencia por subcadena) |
| Suite completa (solo antes de publicar) | `npm run test:e2e` |
| Facturación / fecha simulada / voz real | `-- --billing` · `-- --now=2026-11-28T12:00:00+01:00` · `-- --voice` (**gasta créditos**: solo si el dueño lo pide) |
| Carga | `npm run test:load` |

Las pruebas arrancan solas la app con `ROOMS_STORE=memory` (sin Supabase, sin gasto) y fecha fija. Si Chromium no está en la ruta por defecto: `CHROMIUM_PATH`.
No hay linter ni pruebas unitarias: la red de seguridad son `typecheck` + e2e.

## 3. Mapa del repo (para no explorar a ciegas)

- `app/` rutas: portada y landings públicas (`chat-*`, `diario-de-chispa`, `polo-norte`, `reyes`, `en|it|fr|ca|eu`), niño `r/[token]`, padres `paje/`, `familia/`, `pase/`, `crear`, `precios`, `guia`, `prueba`, `mayores`, `metricas` (privado), `app/api/*` (rooms, stripe, cron, evento, presencia, comentarios…).
- `components/features/royal-chat/` (chat, `PajePanel`, `CreateRoomForm`), `components/ui/`, `components/seo/`.
- `lib/` lógica pura y textos: `characters*.ts` (registro de personajes; **894 líneas**), `seoLandings*.ts`, `ui.<idioma>.ts`, `metrics.ts`, `spend.ts`, `adultGate.ts`, `voice.ts`, `i18n.ts`.
- `services/` negocio: `rooms.ts`, `passes.ts`, `pin.ts`, `realtime.ts` (bus **en memoria: una sola réplica**), `room-store/{memory,supabase}.ts`.
- `supabase/migrations/` (27, en orden) · `e2e/specs/` (46 pruebas) · `scripts/` · `docs/`.
- Raíz: `README.md` (parcialmente desfasado), `backlog.md` (ideas aparcadas, **no vigente**), `Marketing.md`, `SEO.md`, `Plan-SEO-Primer-Puesto.md`.

**Recetas:** personaje nuevo = entrada en `lib/characters.ts` + voz en `lib/voice.ts` + avatar (`RoyalAvatar`). Ruta solo para mayores = `ADULT_PATHS` en `lib/adultGate.ts` (el `matcher` del middleware ya cubre todo). Migración nueva = fichero nuevo con fecha, nunca editar una aplicada.

## 4. Cómo trabajar (ahorro de tokens y de tiempo)

1. **Busca antes de leer.** `Grep` por símbolo y `Read` con `offset/limit`. No leas enteros `lib/characters*.ts`, `lib/seoLandings*.ts`, `lib/ui.*.ts`, `backlog.md`, `PajePanel.tsx`, `CreateRoomForm.tsx`, `app/metricas/page.tsx`.
2. **No releas** lo que ya está en la conversación ni verifiques una edición que no falló.
3. **Tests dirigidos:** corre solo los specs del área tocada (tabla de abajo). Suite completa solo antes de publicar a producción.
4. **Cambios pequeños y verificables:** un tema por commit, mensaje en español en imperativo. Edita con `Edit`, no reescribas archivos enteros.
5. **No uses subagentes** salvo que el dueño lo pida; el repo se explora mejor con `Grep`/`Glob`.
6. **Nunca abras** `.next*`, `node_modules`, `package-lock.json`, `public/` (binarios) ni `e2e/out`.
7. **Respuestas breves:** qué cambiaste, qué probaste, qué queda. Sin párrafos de relleno.
8. **Duda de producto o decisión del dueño:** pregunta una vez, con opciones y una recomendación. No inventes decisiones.

| Si tocas… | Corre |
|---|---|
| Personajes, mensajes, portal del niño | `reyes raton duende hada olentzero apalpador magia` |
| Idiomas | `locale english` |
| SEO, landings, sitemap, robots | `seo magia` |
| Pagos, precios, pases | `gratis` · `-- --billing` · `-- --now=…` (`blackfriday`) |
| Métricas, contadores, botones | `metricas botones` |
| Correo, comentarios | `correo comentarios` |
| PIN, rutas de mayores, seguridad | `pin magia` |
| Presencia | `presence` |
| Donativos | `STRIPE_FAKE=1 DONATIONS_ON=1 PAYMENTS_OFF=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs donar` |

`landing`, `polish` y `metricas` se escribieron cuando había pregunta de edad y puerta: si fallan, comprueba si es eso antes de culpar a tu cambio. La CI (`.github/workflows/ci.yml`) ejecuta `typecheck`, `npm audit` crítico y `magia pin metricas correo`.

## 5. Reglas innegociables (vigentes)

- **Niños:** sin niños reales en pantalla en redes. Sin nombres, datos ni fotos de niños fuera de lo imprescindible. Nunca se envía el nombre del niño a terceros (Gemini recibe «[nombre]»). Las métricas no guardan IP, edad ni datos de niños.
- **Honestidad con los padres:** lo que promete un anuncio o una página existe en el producto. Precios y condiciones: solo lo que ya dicen `/prueba`, `/privacidad` y `/terminos`. «De momento es gratis», nunca «gratis esta Navidad».
- **Secretos:** los pone el dueño en Railway. Nunca pedirlos, verlos ni imprimir sus valores; comprueba solo que existen.
- **Tokens y enlaces:** `/r/*` y `/paje/*` van con `no-store`, `noindex` y `Referrer-Policy: no-referrer`. Nunca guardar ni loguear el token (las rutas se tapan como `:token`).
- **Voz:** siempre castellano de España; nunca acento latinoamericano. Si la voz o el tope falla, el mensaje llega **por escrito**: no se pierde.
- **Plataforma:** web/PWA solo, sin app nativa.
- **UI:** sin avisos de «hecho con IA» ni ✨ decorativos en la interfaz (estética; no impide explicar con naturalidad cómo funciona, ver §6).
- **Git y datos:** sin PRs si no se piden. Sin cambios destructivos en Supabase sin confirmación. Trabaja y empuja solo en la rama de la sesión; los fast-forward a `desarrollo` y producción los confirma el dueño.
- **Fuera de alcance sin permiso del dueño:** activar cobros, donativos o el ayudante, publicar en redes y tocar Stripe.

## 6. REGLA DE ORO: derogada (2026-12-04)

El dueño la derogó («olvida la regla de oro para siempre»). **Ya no es criterio de diseño, texto, vídeo ni redes**: se puede explicar que los padres escriben los mensajes y hablar de «app», «IA» o «voz».
La web **no se ha cambiado** por esa decisión: se cambia solo lo que el dueño pida. La prueba `magia` sigue en CI como red de seguridad de rutas; puede actualizarse o retirarse cuando él lo pida.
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

Verifica en Railway antes de afirmar el estado real de producción. Variables y su significado: `.env.example`.

## 8. Entornos y publicación

`desarrollo` (rama `desarrollo`, servicio «Mensajeria-desarrollo» en Railway, almacén en memoria) → producción (rama `ccr-2a8d97cf-nbzebl` y `main`, Supabase real). Se prueba en desarrollo y se publica con **fast-forward**. El despliegue falla si faltan claves críticas (`instrumentation.ts`): es intencionado.

## 9. Definición de «terminado»

1. `npm run typecheck` limpio.
2. Specs del área en verde (§4). Si no pudiste ejecutarlos, dilo.
3. Textos nuevos: honestos, sin cifras inventadas, en castellano de España; si hay más idiomas, los demás `ui.<idioma>.ts` también.
4. Si cambió una decisión, un interruptor o una cifra: actualizar este archivo o `docs/` en el mismo commit.
5. Commit en la rama de la sesión con el trailer de atribución. Sin PR salvo petición.

## 10. Marketing: el listón (TFM)

Exigencia de calidad, no promesa de resultados. Toda propuesta (plan, calendario, vídeo, anuncio, texto) trae:
1. **Público y mensaje:** padres 25-45, España; problema; una frase única de valor.
2. **Embudo con métricas reales** de `/metricas`, por red y vídeo (`?src=`): entrada → portal → familia → uso.
3. **Hipótesis y experimentos:** qué se prueba, cómo se mide y qué decisión sale del resultado.
4. **Calendario y recursos:** quién, cuánto tiempo, cuánto cuesta.
5. **Riesgos y límites:** plataformas, RGPD y menores, honestidad.
6. **Registro de aprendizaje** semanal en `docs/marketing/registro.md`, con datos.

Siguen vigentes: sin niños en pantalla, sin datos de niños y honestidad con los padres.

## 11. Dónde está el detalle (léelo solo si lo tocas)

| Tema | Archivo |
|---|---|
| Reglas detalladas: pagos, donativos, correo y comentarios, métricas y privacidad, contadores, gasto de voz, gate, embudo | `docs/reglas-detalle.md` |
| Regla de oro (histórico) y excepción SEO | `docs/regla-de-oro-historico.md` |
| Arquitectura, variables, tiempo real, borrado, PWA | `README.md` (revisar: aún habla de la pregunta de edad) |
| Marketing del máster · registro semanal · influencers | `Marketing.md` · `docs/marketing/` |
| SEO y GEO · plan · keywords · prompts de IA | `SEO.md` · `Plan-SEO-Primer-Puesto.md` · `docs/seo/` |
| Legal | `docs/legal/` |
| Ideas aparcadas (no construidas) | `backlog.md` |
