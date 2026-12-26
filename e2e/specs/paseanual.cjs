// Pase anual y puerta del Ratoncito (decisión del 26-dic): todo cambia por fecha, nada antes del 26-dic-2026.
// Se lanza con el lanzador en modo --now y el modo de cuota activo, p. ej.:
//   PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 node e2e/run.cjs --now=2026-12-27T12:00:00+01:00 paseanual
//   PAYMENTS_OFF=1 EXTRA_PORTALS_PAID=1 node e2e/run.cjs --now=2026-12-25T12:00:00+01:00 paseanual
// Con FAKE_NOW anterior al 26-dic-2026 comprueba que TODO sigue como en Navidad (textos, cuota y
// Ratoncito gratis dentro de la cuota). Con FAKE_NOW posterior comprueba el modelo anual: textos
// nuevos, puerta del Ratoncito (opción (a): el primer portal nuevo ya pide el Pase), compra simulada
// y que con el Pase el portal se abre. Sin EXTRA_PORTALS_PAID=1 no hace nada.
const { BASE, launch, ensureChar } = require('../_lib.cjs');
if (process.env.EXTRA_PORTALS_PAID !== '1') { console.log('(omitida: solo con EXTRA_PORTALS_PAID=1)'); process.exit(0); }
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const ANNUAL_FROM = Date.parse('2026-12-26T00:00:00+01:00');
const annual = Date.parse(process.env.FAKE_NOW || '') >= ANNUAL_FROM;

(async () => {
  console.log('Fecha simulada:', process.env.FAKE_NOW, '→ modelo', annual ? 'ANUAL' : 'NAVIDAD');
  const b = await launch(['--no-sandbox']);
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const txt = async (path) => { await p.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 }); return (await p.locator('body').innerText()).replace(/\s+/g, ' '); };

  // Textos públicos según el modelo en vigor.
  const precios = await txt('/precios');
  if (annual) {
    check('/precios: habla del Pase anual y de los 12 meses, sin «20 de enero»', /Pase anual/.test(precios) && /12 meses/.test(precios) && !/20 de enero/.test(precios), precios.slice(0, 160));
  } else {
    check('/precios: sigue el Pase de Navidad hasta el 20 de enero, sin «Pase anual»', /Pase de Navidad/.test(precios) && /20 de enero/.test(precios) && !/Pase anual/.test(precios), precios.slice(0, 160));
  }
  const terminos = await txt('/terminos');
  if (annual) {
    check('/terminos: la sección es «El Pase anual» con 12 meses desde la compra', /El Pase anual/.test(terminos) && /12 meses desde el día de la compra/.test(terminos), terminos.slice(0, 160));
  } else {
    check('/terminos: la sección sigue siendo «El Pase de Navidad»', /El Pase de Navidad/.test(terminos) && !/El Pase anual/.test(terminos), terminos.slice(0, 160));
  }

  // Abrir un portal de un personaje concreto; true si sale la confirmación.
  const abrir = async (nombre, personaje) => {
    await p.goto(BASE + `/crear?personaje=${personaje}`, { waitUntil: 'networkidle', timeout: 120000 });
    await p.fill('#child', nombre); await p.getByRole('checkbox').check();
    await ensureChar(p);
    await p.getByRole('button', { name: /Abrir el portal/ }).click();
    try { await p.waitForSelector('text=está abierto', { timeout: 20000 }); return true; } catch { return false; }
  };

  if (!annual) {
    // Antes del 26-dic: el Ratoncito entra en la cuota gratis como cualquier ser.
    check('antes del 26-dic: el primer portal del Ratoncito de un peque es gratis (cuota de Navidad)', await abrir('Lucía', 'raton_perez'));
  } else {
    // Opción (a): el primer portal NUEVO del Ratoncito ya pide el Pase, aunque le quede cuota.
    const abierto = await abrir('Lucía', 'raton_perez');
    const body = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
    check('desde el 26-dic: el primer portal del Ratoncito NO se abre sin Pase y se ofrece la aventura', !abierto && /Seguir la aventura con todos los seres mágicos/.test(body) && /Conseguir el Pase/.test(body), body.slice(0, 200));
    // Otro ser cualquiera sí entra en la cuota gratis: la puerta es solo del Ratoncito.
    check('desde el 26-dic: otro ser (Papá Noel) sigue siendo gratis para ese peque', await abrir('Lucía', 'papa_noel'));

    // Compra simulada desde el intento del Ratoncito → /pase/listo nombra el Pase anual.
    await p.goto(BASE + '/crear?personaje=raton_perez', { waitUntil: 'networkidle', timeout: 120000 });
    await p.fill('#child', 'Lucía'); await p.getByRole('checkbox').check();
    await ensureChar(p);
    await p.getByRole('button', { name: /Abrir el portal/ }).click();
    await p.getByRole('checkbox').last().check();
    await Promise.all([
      p.waitForURL(/\/pase\/listo/, { timeout: 30000 }),
      p.getByRole('button', { name: /Conseguir el Pase/ }).click(),
    ]);
    check('pago simulado: «Ya tienes tu Pase anual»', await p.getByText('Ya tienes tu Pase anual').isVisible());
    check('con el Pase anual, el portal del Ratoncito se abre', await abrir('Lucía', 'raton_perez'));

    // Grandfathering: el portal del Ratoncito ya creado sigue ahí y su panel no pide nada.
    const panelHref = await p.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href');
    await p.goto(panelHref.replace(/^https?:\/\/[^/]+/, BASE), { waitUntil: 'networkidle' });
    const panelTxt = (await p.locator('body').innerText()).replace(/\s+/g, ' ');
    check('grandfathering: el panel del Ratoncito ya creado no ofrece comprar el Pase', !/Quiero el Pase anual/.test(panelTxt), panelTxt.slice(0, 160));
  }

  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close();
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
