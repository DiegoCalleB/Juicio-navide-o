# Operaciones (runbook)

Qué hacer cuando algo cambia o falla. Pensado para leerse en 2 minutos con la web caída. Última revisión: 2026-12-05.

## Antes de publicar
1. CI en verde (typecheck, ESLint, pruebas unitarias, build, e2e).
2. **Migraciones primero:** si el código lee una columna o tabla nueva, aplica antes su migración en Supabase (`supabase/migrations/`, en orden; las nuevas son aditivas). Sin ella la app falla al leer. Nunca editar una migración ya aplicada.
3. Probar en `desarrollo` (Railway «Mensajeria-desarrollo», almacén en memoria) y publicar con **fast-forward** a producción.
4. Cambios destructivos en Supabase: solo con confirmación expresa del dueño.

## Comprobar que está vivo
- `GET /api/health` → `200 {"ok":true,"db":"ok",...}`. `503` si la base de datos no responde. Incluye el `commit` desplegado (7 caracteres, si Railway lo expone).
- Monitor recomendado: sondeo cada minuto a `/api/health` con aviso por correo.
- Logs de Railway: una línea JSON por evento (`level`, `scope`, `message`); los enlaces secretos salen como `:token`. Busca `"level":"error"` y el `scope`.

## Si algo falla

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| El despliegue no arranca | Falta una clave crítica (`FINGERPRINT_SALT`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SECRET_KEY`) | Es intencionado (`instrumentation.ts`): Railway mantiene la versión anterior. Añadir la variable y redesplegar |
| `/api/health` da 503 | Supabase caído o clave secreta rota | Estado de Supabase; revisar `SUPABASE_SECRET_KEY`; logs con `"scope":"health"` |
| El panel falla al leer mensajes tras publicar | Migración sin aplicar | Aplicar la migración pendiente |
| Los mensajes llegan por escrito en vez de con voz | ElevenLabs sin créditos, caído o tope diario | Es el comportamiento previsto (degrada a texto). Mirar el gasto en `/metricas` y el saldo; `VOICE_DAILY_CHAR_LIMIT`, `VOICE_ROOM_DAILY_LIMIT` |
| Stripe: pagos no se aplican | Falta `STRIPE_WEBHOOK_SECRET` o firma inválida | Alerta de seguridad al correo configurado; revisar el endpoint del webhook en Stripe |
| El ayudante de mensajes no aparece | Apagado (`ASSISTANT_OFF=1`) o sin `GEMINI_API_KEY` | Es esperado mientras esté apagado |
| El «tiempo real» no llega con varias réplicas | El bus es en memoria | Mantener **una réplica** o migrar el bus (ADR-002) |
| Se borra un portal «de más» | Caducidad natural (limpieza diaria) | `POST /api/cron/cleanup` con `CRON_SECRET`; los portales caducan a propósito |

## Tareas programadas (cron)
- Limpieza diaria: `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<dominio>/api/cron/cleanup`
- Presencia, cada 5 minutos: `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<dominio>/api/cron/presencia`

## Interruptores de emergencia (sin tocar código)
- `PAYMENTS_OFF=1`: todo gratis, sin límites.
- `ASSISTANT_OFF=1`: apaga el ayudante de mensajes.
- `NEXT_PUBLIC_ENABLE_VOICE=0`: apaga la voz (requiere redeploy: se lee al compilar).
- `NEXT_PUBLIC_ENABLE_CHILD_AUDIO=0`: apaga los audios del niño (requiere redeploy).
- Retirar un despliegue malo: en Railway, redesplegar el anterior desde el historial de despliegues.

## Datos y copias
- Los portales caducan y se borran solos: no son un archivo histórico.
- Restauración de base de datos: copias y recuperación a un punto en el tiempo son de Supabase (según el plan contratado); **verificar** en el panel del proyecto qué retención hay antes de depender de ello.
- Las métricas agregadas viven en `metrics_daily`; no contienen datos personales.

## Secretos
Los pone el dueño en Railway. Nunca se pegan en el chat, en el repositorio ni en los logs. Rotar `PASS_SECRET` con pases vendidos rompe los enlaces de pase: no cambiarlo.
