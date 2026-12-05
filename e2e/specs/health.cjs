// Salud: /api/health responde 200 sin datos sensibles y sin guardarse en caché.
const { BASE } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };

(async () => {
  const r = await fetch(BASE + '/api/health');
  const body = await r.json();
  check('GET /api/health responde 200', r.status === 200, String(r.status));
  check('indica ok y el estado de la base de datos', body.ok === true && ['ok', 'memory'].includes(body.db), JSON.stringify(body));
  check('mide el tiempo de respuesta', typeof body.ms === 'number' && body.ms >= 0);
  check('no se guarda en caché', /no-store/.test(r.headers.get('cache-control') ?? ''), r.headers.get('cache-control') ?? '');
  const text = JSON.stringify(body);
  check('no expone claves, URLs ni variables', !/(sk_|whsec_|sb_secret|supabase\.co|SECRET|KEY)/i.test(text), text);
  const post = await fetch(BASE + '/api/health', { method: 'POST' });
  check('solo admite GET', post.status === 405, String(post.status));

  const failed = results.filter((x) => !x).length;
  console.log(failed ? `\n✗ ${failed} fallo(s)` : `\n✓ ${results.length} comprobaciones OK`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
