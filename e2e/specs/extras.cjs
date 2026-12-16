// Modo de cuota por peque (EXTRA_PORTALS_PAID=1): cada peque tiene gratis sus dos primeros grupos de personaje
// (los Reyes cuentan como un solo grupo) y añadir un tercer grupo a un mismo peque pide el Pase de Navidad.
// Sin límite de peques. Se prueba con: STRIPE_FAKE=1 PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 STRIPE_WEBHOOK_SECRET=<redacted> node e2e/run.cjs extras
// Sin la variable no hace nada. Comprueba los textos nuevos, que el 2.º grupo pide el pase y que con el pase se abre.
const { BASE, launch, ensureChar } = require('../_lib.cjs');
if (process.env.EXTRA_PORTALS_PAID !== '1') { console.log('(omitida: solo con EXTRA_PORTALS_PAID=1)'); process.exit(0); }
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch(['--no-sandbox']);
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const txt = async (path) => { await p.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 }); return (await p.locator('body').innerText()).replace(/\s+/g, ' '); };

  const home = await txt('/');
  check('portada: anuncia los dos seres mágicos gratis y la nota a las familias', /dos seres mágicos, gratis/.test(home) && /Una nota para las familias/.test(home) && /sigue siendo vuestro y gratis/.test(home) && !/3 días/.test(home), home.slice(0, 160));
  const precios = await txt('/precios');
  check('/precios: «Empezar es gratis» y la letra pequeña de los dos seres por peque', /Empezar es gratis/.test(precios) && /dos primeros seres mágicos de cada peque son gratis/i.test(precios) && /Pase de Navidad/.test(precios) && /3,99 €/.test(precios) && /mantener la web/.test(precios) && /siguen siendo vuestros y gratis/.test(precios), precios.slice(0, 160));
  const terminos = await txt('/terminos');
  check('/terminos: explica los dos seres mágicos por peque', /dos primeros seres mágicos/.test(terminos) && /tercer ser mágico/.test(terminos));

  // Abre un portal; devuelve true si sale la confirmación.
  let nota = '';
  const abrir = async (nombre, personaje = '') => {
    await p.goto(BASE + '/crear' + (personaje ? `?personaje=${personaje}` : ''), { waitUntil: 'networkidle', timeout: 120000 });
    await p.fill('#child', nombre); await p.getByRole('checkbox').check();
    await ensureChar(p);
    if (!nota) nota = (await p.locator('[data-extra-note]').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
    await p.getByRole('button', { name: /Abrir el portal/ }).click();
    try { await p.waitForSelector('text=está abierto', { timeout: 20000 }); return true; } catch { return false; }
  };

  check('1.er peque: su primer ser mágico es gratis y se abre', await abrir('Lucía'));
  check('/crear: letra pequeña junto al botón, con la regla por peque, el precio y «mantener la web»', /dos primeros seres mágicos de cada peque son gratis/i.test(nota) && /3,99 €/.test(nota) && /mantener la web/.test(nota), nota);
  check('2.º peque: también gratis con su primer ser (sin límite de peques)', await abrir('Mateo'));
  check('3.er peque: también gratis con su primer ser (ya no hay tope de peques)', await abrir('Sofía'));
  check('mismo peque, mismo grupo (con tildes y mayúsculas distintas): gratis', await abrir('  LUCIA '));
  check('segundo grupo para el mismo peque: también gratis (cuota de 2)', await abrir('Lucía', 'olentzero'));
  const tercero = await abrir('Lucía', 'tio_nadal');
  const body3 = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
  check('tercer grupo para el mismo peque: NO se abre y se ofrece seguir la aventura con el Pase', !tercero && /Seguir la aventura con todos los seres mágicos/.test(body3) && /Conseguir el Pase/.test(body3), body3.slice(0, 200));
  check('mientras tanto, el primer ser de otro peque sigue siendo gratis', await abrir('Hugo'));

  // Pago simulado: casilla + botón → Stripe falso devuelve directo a /pase/listo.
  await p.goto(BASE + '/crear?personaje=tio_nadal', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Lucía'); await p.getByRole('checkbox').check();
  await ensureChar(p);
  await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.getByRole('checkbox').last().check();
  await Promise.all([
    p.waitForURL(/\/pase\/listo/, { timeout: 30000 }),
    p.getByRole('button', { name: /Conseguir el Pase/ }).click(),
  ]);
  check('pago simulado: llega a «Ya tienes tu Pase»', await p.getByText('Ya tienes tu Pase de Navidad').isVisible());

  check('con el Pase, el tercer grupo de Lucía se abre', await abrir('Lucía', 'tio_nadal'));
  check('con el Pase, un cuarto grupo también', await abrir('Lucía', 'raton_perez'));

  // Una familia nueva (otro móvil) empieza otra vez con el ser mágico de su peque gratis.
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 } });
  const q = await ctx2.newPage();
  await q.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await q.fill('#child', 'Marta'); await q.getByRole('checkbox').check();
  await ensureChar(q); await q.getByRole('button', { name: /Abrir el portal/ }).click();
  check('otra familia: su primer portal es gratis', await q.waitForSelector('text=está abierto', { timeout: 20000 }).then(() => true).catch(() => false));

  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
