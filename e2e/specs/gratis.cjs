// Modo gratis (PAYMENTS_OFF=1): se prueba con `PAYMENTS_OFF=1 node e2e/run.cjs gratis`. Sin la variable, no hace nada.
const { BASE, launch, ensureChar, OUT: S } = require('../_lib.cjs');
if (process.env.PAYMENTS_OFF !== '1') { console.log('(omitida: solo con PAYMENTS_OFF=1)'); process.exit(0); }
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch(['--no-sandbox']);
  const page = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const txt = async (path) => { await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 }); return (await page.locator('body').innerText()).replace(/\s+/g, ' '); };
  const home = await txt('/');
  check('portada: dice «Gratis esta Navidad» y no habla de 3 días ni de pago', /Gratis esta Navidad, sin tarjeta/.test(home) && !/3 días|Pase de Navidad|3,99|€/.test(home));
  const prueba = await txt('/prueba');
  check('/prueba: «Empieza gratis», sin 3 días, sin Pase ni precios', /Empieza gratis/.test(prueba) && /Gratis esta Navidad/.test(prueba) && !/3 días|Pase de Navidad|€/.test(prueba), prueba.slice(0, 80));
  const guia = await txt('/guia');
  check('/guia: gratis, sin 3 días ni Pase ni precios', /Gratis esta Navidad/.test(guia) && !/3 días|Pase de Navidad|€/.test(guia));
  const precios = await txt('/precios');
  check('/precios: solo «Gratis esta Navidad» (sin precios)', /Gratis esta Navidad/.test(precios) && !/€|Pase de Navidad/.test(precios));
  const mayores = await txt('/mayores');
  check('menú de la cuenta: sin enlace a Precios', !/Precios ·/.test(mayores));
  await page.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  await page.fill('#child', 'Lucía'); await page.getByRole('checkbox').check();
  await ensureChar(page); await page.getByRole('button', { name: /Abrir el portal/ }).click();
  await page.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const done = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
  check('abrir un portal funciona y no menciona prueba ni pase', !/Prueba gratis de 3 días|Pase de Navidad|€/.test(done));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
