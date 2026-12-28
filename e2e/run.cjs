#!/usr/bin/env node
/**
 * Lanzador de pruebas E2E: arranca la app con el almacén en memoria (sin Supabase),
 * ejecuta las pruebas de navegador una a una y apaga el servidor.
 *
 *   npm run test:e2e              → todas menos voz real
 *   npm run test:e2e -- landing   → solo las que coincidan con "landing"
 *   npm run test:e2e -- --voice   → incluye la prueba de voz (gasta créditos de ElevenLabs)
 *   npm run test:e2e -- --billing → prueba gratis y Pase de Navidad (Stripe simulado, servidor aparte)
 *   npm run test:e2e -- --now=2026-11-28T12:00:00+01:00 → campaña y precios según una fecha simulada
 *   PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 npm run test:e2e -- --now=2026-12-27T12:00:00+01:00 paseanual → Pase anual y puerta del Ratoncito
 */
const { spawn, spawnSync } = require('child_process');
const path = require('path');

const args = process.argv.slice(2);
const withVoice = args.includes('--voice');
const withBilling = args.includes('--billing');
const nowArg = args.find((a) => a.startsWith('--now='))?.slice(6);
const filters = args.filter((a) => !a.startsWith('--'));
const PORT = Number(process.env.E2E_PORT || 3800);
const BASE = `http://localhost:${PORT}`;

const SPECS = ['seo', 'magia', 'gratis', 'videochat', 'avatar', 'compartir', 'compartir-app', 'english', 'hada', 'donar', 'videoportada', 'borrar', 'olentzero', 'apalpador', 'reyes', 'landing', 'audio', 'dictado', 'surprise', 'video', 'polish', 'presence', 'caps', 'erase', 'edit', 'raton', 'duende', 'rooms', 'link', 'family', 'ideas', 'pwa', 'pin', 'desktop', 'locale', 'media', 'plan', 'assistant', 'phase1', 'metricas', 'correo', 'comentarios', 'botones', 'prueba', 'extras', ...(withVoice ? ['voice'] : [])];
// Con --now también puede lanzarse la del Pase anual (paseanual), que se comporta según la fecha simulada.
const selected = nowArg ? (filters.length ? ['blackfriday', 'paseanual'].filter((s) => filters.some((f) => s.includes(f))) : ['blackfriday']) : withBilling ? ['billing'] : SPECS.filter((s) => filters.length === 0 || filters.some((f) => s.includes(f)));

const env = {
  ...process.env,
  // Fecha fija para que la portada de temporada y los precios sean predecibles (18-dic: Papá Noel, precio normal).
  FAKE_NOW: nowArg || '2026-12-18T12:00:00+01:00',
  ROOMS_STORE: 'memory',
  SEO_NOINDEX: process.env.SEO_NOINDEX || '0', // las pruebas comprueban lo indexable; el noindex por host se prueba aparte
  SECURITY_ALERT_EMAIL: 'alertas@ejemplo.com',
  MAIL_FAKE: '1', // el correo va a un buzón de pruebas, nunca a Resend
  CRON_SECRET: 'testsecret-testsecret-1234',
  METRICS_TOKEN: 'clave-de-pruebas-1234',
  FINGERPRINT_SALT: process.env.FINGERPRINT_SALT || 'e2e-salt-e2e-salt-e2e-salt',
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.supabase.co',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'e2e-anon-key-e2e-anon-key',
  NEXT_PUBLIC_CONTACT_EMAIL: 'hola@ejemplo.com',
  E2E_BASE: BASE,
  NEXT_DIST_DIR: '.next-e2e',
  ...(nowArg ? { STRIPE_FAKE: '1', FAKE_NOW: nowArg, STRIPE_WEBHOOK_SECRET: 'whsec_e2e_test_secret_123456' } : {}),
  ...(withBilling ? { STRIPE_FAKE: '1', TRIAL_TEST_SECONDS: '45', STRIPE_WEBHOOK_SECRET: 'whsec_e2e_test_secret_123456' } : {}),
  // Sin --voice, la voz va apagada (no gasta créditos). Con --voice: voz real, en modo prueba gratis (Stripe simulado).
  NEXT_PUBLIC_ENABLE_VOICE: withVoice ? '1' : '0',
  // Ayudante de mensajes con Gemini simulado (sin red, sin gasto).
  GEMINI_FAKE: '1',
  ...(withVoice ? { VOICE_ROOM_DAILY_LIMIT: '5', NODE_USE_ENV_PROXY: '1', STRIPE_FAKE: '1', STRIPE_WEBHOOK_SECRET: 'whsec_e2e_test_secret_123456' } : {}),
};

async function waitReady() {
  for (let i = 0; i < 90; i++) {
    try {
      const r = await fetch(BASE + '/privacidad');
      if (r.ok) return;
    } catch { /* aún arrancando */ }
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error('El servidor no arrancó a tiempo');
}

(async () => {
  const server = spawn('npx', ['next', 'dev', '-p', String(PORT)], { env, stdio: 'ignore', detached: true, cwd: path.join(__dirname, '..') });
  const stop = () => { try { process.kill(-server.pid); } catch { /* ya parado */ } };
  process.on('exit', stop);
  process.on('SIGINT', () => { stop(); process.exit(130); });
  let failed = 0;
  try {
    await waitReady();
    await fetch(BASE + '/'); // calienta
    // El servidor de desarrollo compila cada ruta la primera vez: se calientan las que las pantallas llaman al cargar.
    await fetch(BASE + '/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }).catch(() => undefined);
    await fetch(BASE + '/api/contacto').catch(() => undefined);
    for (const name of selected) {
      process.stdout.write(`\n━━ ${name} ━━\n`);
      const r = spawnSync('node', [path.join(__dirname, 'specs', `${name}.cjs`)], { env, stdio: 'inherit', timeout: 600_000 });
      if (r.status !== 0) failed++;
    }
  } finally {
    stop();
  }
  console.log(failed ? `\n✗ ${failed} bloque(s) con fallos` : '\n✓ Todas las pruebas E2E pasan');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(2); });
