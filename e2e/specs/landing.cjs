const { openIdeas, openSurprise, OUT: S, BASE, launch, ensureChar } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch(['--no-sandbox']);
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', e => errs.push('page:' + e.message)); page.on('console', m => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errs.push(m.text().slice(0, 3000)); });

  // Portada
  await page.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  check('titular de la mañana de regalos', await page.getByRole('heading', { name: /antes de abrir los regalos/i }).isVisible());
  const scrollContainer = page.locator('div.fixed.inset-0.overflow-y-auto');
  const scrollTop0 = await scrollContainer.evaluate(el => el.scrollTop);
  check('la portada no se desplaza sola al cargar', scrollTop0 === 0, 'scrollTop=' + scrollTop0);
  check('portada ordenada: ya no lleva el chat de ejemplo', (await page.locator('#royal-draft').count()) === 0);
  check('portada ordenada: un solo botón grande arriba', (await page.getByRole('link', { name: /Abre el portal de tu peque/ }).count()) === 1);
  await page.screenshot({ path: S + '/l1-landing-top.png' });
  // Portada corta: el botón para los mayores se ve sin bajar y lleva a crear el portal paso a paso
  const vh = await page.evaluate(() => innerHeight);
  const total = await scrollContainer.evaluate(el => el.scrollHeight);
  // Límite subido de 4 a 5 pantallas (2026-12-06): la portada mide ~4,6 (3876 px) tras añadir contenido de SEO y prueba social. Es una decisión de diseño del dueño: si quiere volver a 4, hay que recortar la portada, no este umbral.
  check('portada corta (como mucho cinco pantallas de móvil, con el diario de Chispa deslizable y los pasos para crear el portal)', total <= vh * 5, total + ' px vs ' + vh);
  check('portada: el diario de Chispa está dentro de la portada, con sus noches', await page.getByRole('heading', { name: 'Mi diario de travesuras' }).isVisible() && (await page.locator('ol[aria-label="Las noches de diciembre"] li').count()) >= 24);
  await scrollContainer.evaluate(el => el.scrollTo(0, 0));
  const crearCta = page.getByRole('link', { name: /Abre el portal de tu peque/ }).first();
  const crearBox = await crearCta.boundingBox();
  check('el botón para abrir el portal se ve sin bajar, con «gratis por ahora» a la vista', crearBox && crearBox.y + crearBox.height <= vh && await page.getByText(/gratis por ahora/i).first().isVisible(), crearBox && Math.round(crearBox.y + crearBox.height) + ' px');
  const cta = page.getByRole('link', { name: 'Lee el diario del elfo' });
  await cta.scrollIntoViewIfNeeded();
  check('el enlace al diario de Chispa está al pie de la portada', await cta.isVisible());
  await Promise.all([page.waitForURL(/diario-de-chispa$/), cta.click()]);
  check('el botón lleva al diario de Chispa', await page.getByRole('heading', { name: /diario de travesuras/i }).waitFor({ timeout: 15000 }).then(() => true, () => false));
  await page.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  await page.locator('#child').waitFor({ timeout: 15000 });
  check('crear: el paso 1 (el nombre del peque)', await page.getByText('Paso 1 de 2').isVisible());
  await page.screenshot({ path: S + '/l2-landing-form.png' });

  // Panel: momentos + wake lock
  await page.evaluate(() => { window.__wl = 0; Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { window.__wl++; return { release: async () => {} }; } } }); });
  await page.fill('#child', 'Lucía'); await page.getByRole('checkbox').check();
  await ensureChar(page); await page.getByRole('button', { name: /Abrir el portal/ }).click();
  await page.waitForSelector('text=El portal está abierto');
  const pajeHref = await page.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href');
  const panel = await ctx.newPage();
  await panel.addInitScript(() => { window.__wl = 0; Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { window.__wl++; return { release: async () => {} }; } } }); });
  await panel.goto(BASE + pajeHref.replace(/^https?:\/\/[^/]+/, ''), { waitUntil: 'networkidle' });
  await panel.waitForTimeout(500);
  check('el panel pide mantener la pantalla encendida', (await panel.evaluate(() => window.__wl)) >= 1);
  await openIdeas(panel);
  const tabs = await panel.getByRole('tab').allInnerTexts();
  check('momentos de Papá Noel: Primer saludo, Cosas del taller, Preguntas, Charla, Nochebuena, Mañana de Navidad', tabs.join('|') === 'Primer saludo|Cosas del taller|Preguntas|Charla|Nochebuena|Mañana de Navidad', tabs.join('|'));
  await panel.getByRole('tab', { name: 'Mañana de Navidad' }).click();
  check('aparece el consejo del modo sorpresa', await panel.getByText(/modo sorpresa para el mensaje de abrir los regalos/).isVisible());
  await panel.getByRole('button', { name: /Ya puedes abrir los regalos, Lucía/ }).click();
  check('al elegir un mensaje, se rellena con el nombre del niño', (await panel.locator('#reply').inputValue()).includes('¡Ya puedes abrir los regalos, Lucía!'));
  await openSurprise(panel);
  check('el botón de sorpresa se activa con ese mensaje', await panel.getByRole('button', { name: /Empezar la sorpresa/ }).isEnabled());
  await panel.screenshot({ path: S + '/l3-panel-moments.png' });
  check('sin errores de página ni consola', errs.length === 0, errs.slice(0, 3).map(x=>x.slice(0,1500)).join(' | '));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch(e => { console.error('CRASH', e.message); process.exit(2); });
