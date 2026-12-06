// Idioma (decisión del dueño, 4-dic): todo el español se sirve como castellano de España y el selector ofrece ES · EN · IT · FR (sin Latinoamérica).
const { BASE, launch } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };

(async () => {
  const b = await launch();
  const errs = [];
  const open = async (locale, cookies) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, locale });
    if (cookies) await c.addCookies(cookies.map((v) => ({ name: 'lm-locale', value: v, url: BASE })));
    const p = await c.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
    return p;
  };

  for (const loc of ['es-ES', 'es-MX', 'es-AR']) {
    const p = await open(loc);
    check(`${loc}: <html lang="es"> (castellano de España)`, (await p.getAttribute('html', 'lang')) === 'es');
    check(`${loc}: el selector marca España`, (await p.getByRole('radio', { name: /España/ }).getAttribute('aria-checked')) === 'true');
    check(`${loc}: no aparece "celular" ni "computadora"`, !/\b(celular|computadora)\b/i.test(await p.locator('body').innerText()));
  }

  const p = await open('es-MX');
  check('el selector no ofrece Latinoamérica', (await p.getByRole('radio', { name: /Latinoam/ }).count()) === 0);
  check('el selector ofrece España, English, Italiano y Français', (await p.getByRole('radio').count()) === 4 && (await p.getByRole('radio', { name: /English/ }).count()) === 1);

  const legacy = await open('es-ES', ['es-419']);
  check('quien tenía Latinoamérica guardada ve castellano de España', (await legacy.getAttribute('html', 'lang')) === 'es');

  const en = await open('en-GB');
  check('un navegador en inglés sigue viendo la portada en español (el inglés es manual)', (await en.getAttribute('html', 'lang')) === 'es');
  await en.getByRole('radio', { name: /English/ }).click();
  await en.waitForURL(/\/en$/, { timeout: 30000 });
  check('elegir English lleva a /en', /\/en$/.test(en.url()));
  await en.waitForLoadState('networkidle');
  check('en /en la bandera marcada es la inglesa y el <html> va en inglés', (await en.getByRole('radio', { name: /English/ }).getAttribute('aria-checked')) === 'true' && (await en.getAttribute('html', 'lang')) === 'en');
  await en.getByRole('radio', { name: /España/ }).click();
  await en.waitForURL((u) => u.pathname === '/', { timeout: 30000 });
  await en.waitForLoadState('networkidle');
  check('al volver a España se marca España (y ya no la inglesa)', (await en.getByRole('radio', { name: /España/ }).getAttribute('aria-checked')) === 'true' && (await en.getByRole('radio', { name: /English/ }).getAttribute('aria-checked')) === 'false');
  check('al volver a España el <html> va en español y sin traducir', (await en.getAttribute('html', 'lang')) === 'es' && (await en.getAttribute('html', 'translate')) === 'no');

  // Escenario real: se entra directo en /en (enlace o buscador) y se pulsa la bandera española.
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'es-ES' });
  const direct = await c2.newPage();
  await direct.goto(BASE + '/en', { waitUntil: 'networkidle', timeout: 120000 });
  await direct.getByRole('radio', { name: /España/ }).click();
  await direct.waitForURL((u) => u.pathname === '/', { timeout: 30000 });
  await direct.waitForLoadState('networkidle');
  check('desde /en directo, al pulsar España se marca España y no la inglesa', (await direct.getByRole('radio', { name: /España/ }).getAttribute('aria-checked')) === 'true' && (await direct.getByRole('radio', { name: /English/ }).getAttribute('aria-checked')) === 'false' && (await direct.getAttribute('html', 'lang')) === 'es');

  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`\nRESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close();
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
