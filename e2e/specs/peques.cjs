// Contador de peques: un peque con varios portales cuenta UNA vez (no se cuenta por portales ni por familias).
const { BASE, launch, ensureChar } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await c.newPage();
  const crear = async (nombre) => {
    await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
    await p.fill('#child', nombre); await p.locator('form').getByRole('checkbox').check();
    await ensureChar(p); await p.getByRole('button', { name: /Abrir el portal/ }).click();
    await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  };
  const antes = (await (await fetch(BASE + '/api/dev-metrics')).json()).totals; // el servidor acumula lo de otras pruebas: se mide la diferencia
  await crear('Lucía');   // familia nueva + peque nuevo
  await crear('lucia');   // mismo peque (otro portal): no suma
  await crear(' LUCÍA '); // otra vez el mismo
  await crear('Mateo');   // hermano nuevo en la misma familia: suma
  await p.waitForTimeout(2500);

  const despues = (await (await fetch(BASE + '/api/dev-metrics')).json()).totals;
  const totals = Object.fromEntries(['portal_creado', 'familia_nueva', 'peque_nuevo'].map((k) => [k, (despues[k] ?? 0) - (antes[k] ?? 0)]));
  check('4 portales creados', totals.portal_creado === 4, String(totals.portal_creado));
  check('1 familia nueva', totals.familia_nueva === 1, String(totals.familia_nueva));
  check('2 peques nuevos (Lucía y Mateo; «lucia» y « LUCÍA » no suman)', totals.peque_nuevo === 2, String(totals.peque_nuevo));

  const home = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await home.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  check('la portada enseña peques, no familias', (await home.getByText(/Más de \d+ peques ya tienen su portal mágico/).isVisible()) && (await home.getByText(/familias ya han abierto/).count()) === 0);

  console.log(`\nRESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close();
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
