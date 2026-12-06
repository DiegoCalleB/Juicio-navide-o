# Registro de decisiones (ADR)

Una entrada por decisión relevante: contexto, decisión, consecuencias y fuente. Nuevas decisiones se añaden **arriba del todo** (más reciente primero) con el siguiente número. Si una decisión se revierte, no se borra: se marca `Estado: sustituida por ADR-0XX`.
Las fechas son las del dueño o las del commit; las fuentes apuntan a donde está el detalle.

| ADR | Decisión | Fecha | Estado |
|---|---|---|---|
| 015 | Cobertura unitaria medida y con suelo (trinquete); servicios probados sobre el almacén en memoria | 2026-12-06 | Vigente |
| 014 | Calidad como puerta de publicación (CI bloqueante, ESLint, Vitest, `/api/health`, logger) | 2026-12-05 | Vigente |
| 013 | REGLA DE ORO derogada | 2026-12-04 | Vigente |
| 012 | Landings de SEO públicas pueden explicar el mecanismo | 2026-12-03 | Vigente (convive con 013) |
| 011 | «Apoyo voluntario» en lugar de «donativo» | 2026-12-02 | Vigente, apagado |
| 010 | Contadores públicos: punto de partida + contador propio, redondeo a la baja | 2026-12-02 | Vigente |
| 009 | Modo gratis (`PAYMENTS_OFF=1`) | 2026-11-30 | Vigente |
| 008 | Puerta de adultos y pregunta de edad apagadas | 2026-11-28 | Vigente |
| 007 | Métricas propias, sin cookies ni terceros | 2026-11-17 | Vigente |
| 006 | PIN de padres con hash scrypt y cookie firmada | 2026-11-16 | Vigente |
| 005 | Cadena de enlaces familia → panel → niño con HMAC | 2026-11-15 | Vigente |
| 004 | Voz de los personajes con topes y degradación a texto | 2026-11-14 | Vigente |
| 003 | Pagos con Stripe y «Prueba mágica» gratuita; sin cuentas | 2026-11-12 | Vigente (cobros apagados por 009) |
| 002 | Tiempo real por SSE con bus en memoria (una réplica) | 2026-11 | Vigente, con techo conocido |
| 001 | Sin cuentas: el enlace secreto es la llave | 2026-11-01 | Vigente |

## ADR-015 · Cobertura con suelo y servicios probados
- **Contexto:** `services/` (portales, PIN, familias) concentra la lógica sensible y solo la cubrían las pruebas de navegador, lentas y con estado compartido. No se medía cobertura.
- **Decisión:** pruebas unitarias de `services/rooms.ts` y `services/pin.ts` sobre el almacén en memoria (mismo contrato `RoomStore` que Supabase), con `next/headers` y el correo de alertas simulados; `@vitest/coverage-v8` y `npm run test:coverage`; la CI aplica un **suelo** (líneas 25 %, sentencias 23 %, funciones 21 %, ramas 17 %) que solo puede subir. No se fija un objetivo vistoso: se publica lo medido (27,2 % de líneas el 2026-12-06) y dónde está cubierto de verdad (PIN 95 %).
- **Consecuencias:** la lógica de claves, bloqueo y enlaces se verifica en menos de un segundo. El suelo global es modesto porque incluye integraciones (Stripe, voz, correo, Supabase) que solo se prueban por e2e simulado: son los siguientes candidatos.
- **Fuente:** `tests/unit/rooms-service.test.ts`, `vitest.config.ts`, `docs/calidad.md`.

## ADR-014 · Calidad como puerta de publicación
- **Contexto:** la CI solo ejecutaba 4 de las pruebas e2e y se disparaba después del fast-forward a producción, así que no bloqueaba nada. No había linter, ni pruebas unitarias, ni comprobación de salud, y los errores salían con `console.error` sueltos.
- **Decisión:** CI en cada PR y en cada rama de entorno (`typecheck`, ESLint, pruebas unitarias con Vitest, `next build`, `npm audit` crítico y la suite e2e **completa**. Los 12 specs que ya fallaban al empezar se clasificaron (todos eran pruebas obsoletas, ninguno un fallo del producto), se actualizaron el 2026-12-06 y la lista `STALE` de `e2e/run.cjs` quedó vacía: ya no hay pruebas exentas); logger único con redacción de tokens (`lib/log.ts`); `GET /api/health` para el monitor de Railway; configuración de editor. **Sin Prettier**: el código actual no sigue un formato único y reformatear ~10 000 líneas ensuciaría el historial y los diffs.
- **Consecuencias:** publicar con la CI en rojo deja de ser una opción cómoda. Proteger la rama de producción exigiendo la CI en verde es un ajuste de GitHub que hace el dueño. Pendiente: monitor de errores externo (requiere cuenta y clave).
- **Fuente:** `.github/workflows/ci.yml`, `docs/calidad.md`.

## ADR-013 · REGLA DE ORO derogada
- **Contexto:** hasta el 3-dic, nada público podía delatar que los padres escriben los mensajes.
- **Decisión:** el dueño la derogó («olvida la regla de oro para siempre»). Ya no condiciona diseño, texto, vídeo ni redes. Siguen vigentes: sin niños reales en pantalla, sin datos de niños, honestidad con los padres.
- **Consecuencias:** la web no se cambió por esta decisión; se cambia solo lo que el dueño pida. `Marketing.md`, `SEO.md` y `Plan-SEO-Primer-Puesto.md` aún la citan como marco.
- **Fuente:** `docs/regla-de-oro-historico.md`.

## ADR-012 · Landings de SEO con explicación abierta
- **Contexto:** el posicionamiento orgánico chocaba con no poder explicar el mecanismo.
- **Decisión:** las landings públicas de SEO (`/chat-*`, `/ideas-elfo`, `/ideas-elfo/sin-tiempo`) pueden explicar con naturalidad que los padres escriben los mensajes.
- **Fuente:** `docs/regla-de-oro-historico.md`, `lib/seoLandings*.ts`.

## ADR-011 · «Apoyo voluntario» en lugar de «donativo»
- **Contexto:** «donativo» suena a ONG y tiene sentido fiscal propio.
- **Decisión:** de cara al público se llama «apoyo voluntario»; nunca da ventajas ni crea pases. Apagado hasta `DONATIONS_ON=1` y previa consulta con un gestor.
- **Fuente:** `docs/reglas-detalle.md`.

## ADR-010 · Contadores públicos honestos
- **Contexto:** los portales caducan y se borran, y un contador basado en filas actuales bajaría.
- **Decisión:** punto de partida (`PORTALES_BASE`=147, `FAMILIAS_BASE`=118) más un contador propio acumulado (`portal_creado`, `familia_nueva`); se enseñan redondeados a la baja y solo desde 100; se dice «familias», nunca «registradas».
- **Consecuencias:** la cifra pública es prudente a propósito. La fuente de verdad para análisis es `/metricas`.
- **Fuente:** `lib/metrics.ts`.

## ADR-009 · Modo gratis
- **Decisión:** `PAYMENTS_OFF=1`: de momento todo gratis; apaga cobros y límites de la prueba, textos «Gratis por ahora». Se reactiva quitando la variable sin tocar las claves de Stripe.
- **Fuente:** `docs/reglas-detalle.md`.

## ADR-008 · Puerta de adultos apagada
- **Contexto:** la pregunta de edad y la puerta añadían fricción en el embudo.
- **Decisión:** `gateEnabled()` devuelve `false`; reactivable devolviendo la condición antigua.
- **Fuente:** `docs/reglas-detalle.md`, `lib/adultGate.ts`.

## ADR-007 · Métricas propias
- **Decisión:** solo contadores propios por día, evento y origen (`?src=`), sin cookies ni terceros; hash diario rotatorio para contar visitantes únicos sin seguir a nadie; nunca IP, edad ni datos de niños. Única cookie: `lm_yo`, para excluir al dueño.
- **Fuente:** `lib/metrics.ts`, `/privacidad`.

## ADR-006 · PIN de padres
- **Decisión:** PIN de 4-6 cifras y código de rescate guardados solo como hash (scrypt); sin la cookie de desbloqueo firmada (`lm_u_*`, 30 min) el servidor no envía datos del panel. Límite de intentos en memoria (5 fallos → 15 min, se duplica hasta 6 h).
- **Consecuencias:** nadie puede recuperar un PIN perdido sin el código de rescate. El límite en memoria asume una sola réplica.
- **Fuente:** `lib/pin.ts`, `services/pin.ts`.

## ADR-005 · Cadena familia → panel → niño
- **Decisión:** el enlace de familia (43 caracteres) reconstruye los paneles con HMAC-SHA256 y el `family_seed` de cada sala; el del niño se deriva del del panel en un solo sentido. La base de datos guarda solo huellas.
- **Fuente:** `lib/tokens.ts`.

## ADR-004 · Voz con topes y degradación
- **Decisión:** voz de ElevenLabs activa desde el 14-nov, con tope por sala y día y tope global; si se supera o falla, el mensaje llega por escrito y el panel lo avisa. Desde el 2-dic se registra el gasto por portal (sin texto ni nombre del niño).
- **Fuente:** `lib/voice.ts`, `lib/spend.ts`.

## ADR-003 · Pagos y prueba gratuita
- **Decisión:** Stripe Checkout; «Prueba mágica» de 3 días; «Pase de Navidad» de pago único; sin cuentas (el enlace de pase se deriva y solo se guarda su hash). Antiabuso suave por huella cifrada, sin bloqueo duro por IP.
- **Fuente:** `backlog.md` (monetización), `lib/billing.ts`.

## ADR-002 · Tiempo real por SSE
- **Decisión:** SSE en `/api/rooms/[token]/events` con sondeo de respaldo y bus en memoria (`services/realtime.ts`).
- **Consecuencias:** válido con **una réplica**. Con varias, cambiar el bus por Supabase Realtime Broadcast o Redis; lo mismo vale para el límite de intentos del PIN.

## ADR-001 · Sin cuentas
- **Decisión:** no hay registro ni contraseñas: el enlace secreto (token de 256 bits en base64url) es la llave. En la base de datos solo se guarda su hash.
- **Consecuencias:** simplifica el alta y reduce datos personales; a cambio, perder el enlace es perder el portal, por eso se ofrece guardarlo por correo (opcional).
- **Fuente:** `lib/tokens.ts`.
