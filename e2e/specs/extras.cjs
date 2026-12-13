// Uso gratis con tope por familia (EXTRA_PORTALS_PAID=1): 2 peques gratis por familia (con todos los personajes que quieran) y, desde el 3.er peque, Pase de Navidad.
// Se prueba con: STRIPE_FAKE=1 PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 STRIPE_WEBHOOK_SECRET=whsec_e2e_test_secret_123456 node e2e/run.cjs extras
// Sin la variable no hace nada. Comprueba que los textos siguen en «Gratis por ahora», que el 3.º pide el pase y que con el pase se abre.
const { BASE, launch, ensureChar } = require('../_lib.cjs');
if (process.env.EXTRA_PORTALS_PAID !== '1') { console.log('(omitida: solo con EXTRA_PORTALS_PAID=1)'); process.exit(0); }
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch(['--no-sandbox']);
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const txt = async (path) => { await p.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 }); return (await p.locator('body').innerText()).replace(/\s+/g, ' '); };

  const home = await txt('/');
  check('portada: sigue «Gratis por ahora», sin 3 días ni precios', /[Gg]ratis por ahora/.test(home) && !/3 días|3,99|€/.test(home));
  const precios = await txt('/precios');
  check('/precios: «Gratis por ahora» y la letra pequeña del 3.er portal', /Gratis por ahora/.test(precios) && /Hasta 2 peques por familia/.test(precios) && /3\.º peque/.test(precios) && /mantener la web/.test(precios), precios.slice(0, 160));
  const terminos = await txt('/terminos');
  check('/terminos: explica el límite por familia', /hasta 2 peques/.test(terminos));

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

  check('1.er peque: gratis y se abre', await abrir('Lucía'));
  check('/crear: letra pequeña junto al botón, con el tope, el precio y «mantener la web»', /hasta 2 peques por familia/.test(nota) && /3\.º peque/.test(nota) && /3,99 €/.test(nota) && /mantener la web/.test(nota), nota);
  check('mismo peque, otro personaje: gratis y se abre', await abrir('Lucía', 'papa_noel'));
  check('mismo peque (con tildes y mayúsculas distintas), otro personaje: gratis', await abrir('  LUCIA ', 'melchor'));
  check('2.º peque: gratis y se abre', await abrir('Mateo'));
  const tercero = await abrir('Sofía');
  const body3 = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
  check('3.er peque: NO se abre y se ofrece el Pase para la familia', !tercero && /Pase de Navidad para tu familia/.test(body3) && /Conseguir el Pase/.test(body3), body3.slice(0, 200));
  check('el aviso explica que ayuda a mantener la web', /ayuda a mantener la web/.test(body3));

  check('con el tope alcanzado, otro portal de un peque que ya existe sigue siendo gratis', await abrir('Mateo', 'papa_noel'));

  check('…y el 3.er peque sigue bloqueado hasta pagar', !(await abrir('Sofía')) && /Pase de Navidad para tu familia/.test(await p.locator('body').innerText()));

  // Pago simulado: casilla + botón → Stripe falso devuelve directo a /pase/listo.
  await p.getByRole('checkbox').last().check();
  await Promise.all([
    p.waitForURL(/\/pase\/listo/, { timeout: 30000 }),
    p.getByRole('button', { name: /Conseguir el Pase/ }).click(),
  ]);
  check('pago simulado: llega a «Ya tienes tu Pase»', await p.getByText('Ya tienes tu Pase de Navidad').isVisible());

  check('con el Pase, el 3.er peque se abre', await abrir('Sofía'));
  check('con el Pase, el 4.º peque también', await abrir('Hugo'));

  // Una familia nueva (otro móvil) empieza otra vez con 2 gratis.
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 } });
  const q = await ctx2.newPage();
  await q.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await q.fill('#child', 'Marta'); await q.getByRole('checkbox').check();
  await ensureChar(q); await q.getByRole('button', { name: /Abrir el portal/ }).click();
  check('otra familia: su primer portal es gratis', await q.waitForSelector('text=está abierto', { timeout: 20000 }).then(() => true).catch(() => false));

  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
