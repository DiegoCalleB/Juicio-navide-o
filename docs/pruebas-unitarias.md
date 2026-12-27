# Pruebas unitarias de la lógica crítica

Suite creada el 27-dic-2026 por la directiva de Diego: *cada proyecto mantiene
una suite de tests de su lógica crítica que se ejecuta en cada cambio; la
funcionalidad nueva de lógica crítica nace con tests; sin suite no se vende
una versión como «verificada».*

## Cómo se ejecuta

```bash
npm install   # una vez (ver la nota del package-lock, abajo)
npm test      # = npm run test:unit → vitest run
```

- Runner: **Vitest** (el que encaja en el stack Next.js/TypeScript).
- Ficheros: `tests/unit/*.test.ts`; configuración en `vitest.config.ts`.
- **El paso en CI queda pendiente de una línea manual**: el conector de
  GitHub no puede escribir ficheros de workflow (la App devuelve 403 tanto
  por la API de árboles como por la de contenidos), así que el paso no va en
  esta PR. La línea a añadir en `.github/workflows/ci.yml`, tras el
  `typecheck`, es:

  ```yaml
      - run: npm run test:unit
  ```

  Puede entrar en el frente de enero de resurrección del CI (el workflow
  sigue en rojo desde el 25-dic por un fallo preexistente ajeno a esta
  suite) o en cualquier edición manual del workflow.
- **Nota del `package-lock.json`:** Vitest entra como `devDependency` en
  `package.json`, pero el lockfile no se regenera en esta PR (es un fichero
  generado y enorme; no se edita a mano). Antes de que `npm ci` vuelva a pasar
  en CI hay que regenerarlo con un `npm install` en local. Mientras tanto la
  suite se ejecuta con `npm install` + `npm test`, que es como se ha verificado.

## Qué había antes (auditoría)

- **Cero tests unitarios**: ni runner, ni script `test`, ni un solo `*.test.*`.
- **49 specs e2e** en `e2e/specs/*.cjs` (Playwright contra la app real con el
  almacén en memoria, Stripe simulado y `FAKE_NOW`), lanzados por
  `e2e/run.cjs`. Cubren flujos completos —compra del Pase (`billing.cjs`),
  Pase anual y puerta del Ratoncito a nivel HTTP (`paseanual.cjs`, solo con
  `--now`), panel de métricas y sesión de origen (`metricas.cjs`)—, pero
  exigen arrancar la app entera: no son una red rápida por cambio, y el CI solo
  ejecuta 4 de los 49 (`magia`, `pin`, `metricas`, `correo`).
- La lógica pura de dinero, medición y temporada no tenía ni un solo test
  directo: sus bordes (un segundo antes de una puerta por fecha, un precio mal
  formado, un detalle que la BD descarta) solo se descubrían en producción.

## Qué cubre la suite ahora (87 tests, todos en verde)

| Área | Fichero | Tests | Qué fija |
|---|---|---|---|
| Dinero | `billing.test.ts` | 29 | `currentPrice` (defecto 399; variable ausente, vacía, no numérica, cero o negativa → defecto; redondeo), lanzamiento y Black Friday al segundo, `annualPassActive` en su puerta (26-dic-2026 00:00 Madrid), `passExpiresAt` de Navidad (20-ene, mínimo 7 días, 45 días fuera de temporada) y anual (+12 meses, bisiestos), umbral del donativo, `formatEuros`, tokens del pase (HMAC) y `billingInfo` |
| Temporada | `brand.test.ts` | 11 | `seasonPhase`/`heroFor` en todos los bordes (1-nov, 1-dic, 12-dic, 25-dic, 6/7-ene, al segundo en UTC) y las cuentas atrás |
| Medición | `metrics.test.ts` | 15 | `sourceOf` (¿src= válido/inválido, navegadores internos, Referer, propia web), `utmSourceOf` (traducciones, dominios, saneado sin descartar, formato `^[a-z0-9_]{1,20}$`), `madridDay` con y sin horario de verano, unicidad de `EVENTS` |
| Medición | `eventos.test.ts` | 5 | Coherencia de las **tres listas cerradas** (`EVENTS` de `lib/metrics.ts`, `ALLOWED` de `app/api/evento/route.ts` y lo que emite `lib/clientEvents.ts`) y que **todo detalle cumple el formato de `metrics_daily`** — la regla que descartaba clics en silencio |
| Origen | `srcKeep.test.ts` | 6 | El primer origen real gana; «directo» lo sustituye un origen real; «web» nunca se guarda; corrupción → `undefined` |
| Voz | `voice-demo.test.ts` | 10 | Personajes válidos de la demo, muestras del héroe ≤ 140 caracteres y sin bloquear, filtro de contenido (palabras completas: «computadora» y «Essex» no se bloquean; enlaces sí) y topes diarios de coste con sus defectos |
| Stripe | `stripe.test.ts` | 11 | Firma del webhook (válida, cuerpo alterado, otro secreto, tolerancia de 5 minutos, rotación de firmas) y traducción de la sesión de checkout |

La suite sustituye solo la infraestructura con efectos (cabeceras de Next,
Supabase, el almacén de salas, la seguridad con estado y el geoip) por dobles
en `tests/stubs/`: **las funciones bajo prueba son las reales de producción**,
importadas tal cual. No se ha tocado ni una línea de código de producción.

Verificación de esta entrega: la suite se ejecutó en un arnés temporal con el
código real leído de `main` (87/87 en verde) y los ficheros de la suite pasan
la comprobación de tipos con las mismas banderas estrictas del `tsconfig`
del repo. Lo que no se ha ejecutado es la suite *dentro* del repo clonado
(el conector no corre el repo entero); el primer `npm install && npm test`
en local o en CI la deja corriendo en su sitio.

## Huecos que quedan (y por qué)

1. **La puerta del Ratoncito y la cuota de `createRoom`** (`services/rooms.ts`):
   la decisión vive en `ratoncitoNeedsPass`, que **no está exportada**, y
   `createRoom` está acoplada al almacén, la voz y el realtime. Testearla como
   unidad exigiría cambiar código de producción (exportarla), y esta PR es
   solo red de seguridad. Hoy la cubren los e2e `paseanual.cjs`, `gratis.cjs`
   y `rooms.cjs` contra la app real. Propuesta: micro-PR futura que exporte la
   función pura y la deje bajo esta suite.
2. **`roomAccess`** (prueba/pase de un portal): exportada y casi pura, pero
   importar `services/rooms.ts` arrastra la misma red de módulos con efectos.
   La cubren los e2e de `billing.cjs`.
3. **El handler POST de `/api/evento`** en sí (límite de frecuencia y `track`):
   lo que se perdía en silencio era la *incoherencia entre listas* y el
   *formato del detalle*, y eso sí está bajo test en `eventos.test.ts`.

## Hallazgos (ningún bug nuevo; tres comportamientos que quedan fijados)

1. **Octubre raro en `lib/brand.ts`:** del 15 al 31 de octubre la fase es
   `noel` (escaparate de Papá Noel) y el 1 de noviembre vuelve a `elf-pre`
   (cuenta atrás del elfo). Puede ser un escaparate anticipado deliberado,
   pero la secuencia Noel → elfo → Noel es, como mínimo, peculiar. El test lo
   fija como comportamiento actual; queda para que Diego confirme si es
   intencionado.
2. **El +12 meses del Pase anual rueda del 29-feb al 1-mar:** una compra el
   29-feb-2028 caduca el 1-mar-2029 (un día *más* que 12 meses), por la
   semántica de `Date.setUTCFullYear`. Benigno y a favor del cliente; fijado
   por test para que nadie lo «arregle» sin querer.
3. **Precio mal configurado = precio por defecto en silencio:** si
   `PASS_PRICE_CENTS` falta o está mal en Railway, `currentPrice` vende a
   399 (3,99 €) aunque el modelo vigente sea el anual de 4,99 €. Es el
   comportamiento diseñado (nunca vender a 0 ni romper), pero es un riesgo
   operativo a vigilar al tocar variables: la suite lo fija y lo documenta.
