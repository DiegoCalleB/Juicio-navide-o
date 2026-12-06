// Familias: varios peques de golpe, enlace de familia que reconstruye los paneles, apodo y desplegable de peques.
const { childLinkOf, familyLinkOf, ensureChar , nextStep } = require('../_lib.cjs');
const { BASE, launch, openChild, adultFetch, gateEnabled } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const local = (u) => u.replace(/^https?:\/\/[^/]+/, BASE);

(async () => {
  const b = await launch();
  const mk = async () => (await b.newContext({ viewport: { width: 390, height: 844 }, permissions: ['clipboard-read', 'clipboard-write'] })).newPage();
  const errs = [];
  const page = await mk();
  page.on('pageerror', (e) => errs.push(e.message));

  await page.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  check('crear: sin peques guardados no hay desplegable "Tus peques"', (await page.locator('#kid-pick').count()) === 0);
  // Dos peques de golpe
  await page.fill('#child', 'Lucía');
  await page.getByRole('checkbox').first().check();
  await nextStep(page);
  check('crear (paso 2): ofrece apodo de la familia (opcional)', await page.locator('#family-nick').isVisible());
  await page.fill('#family-nick', 'Los Estrella');
  await page.getByRole('button', { name: /Añadir otro peque/ }).click();
  await page.fill('#extra-name-0', 'Mateo');
  await page.locator('fieldset', { hasText: 'Otro peque (2)' }).locator('select').first().selectOption('raton_perez');
  await page.locator('fieldset', { hasText: 'Otro peque (2)' }).locator('select').last().selectOption('learning');
  check('el botón anuncia los dos portales', await page.getByRole('button', { name: 'Abrir los 2 portales' }).isVisible());
  await ensureChar(page); await page.getByRole('button', { name: 'Abrir los 2 portales' }).click();
  await page.waitForSelector('text=¡Los portales están abiertos!', { timeout: 30000 });
  check('aviso claro: guarda el enlace de la familia', await page.getByText('Guarda el enlace de tu familia ahora').isVisible());
  const familyLink = (await familyLinkOf(page));
  check('el enlace de familia tiene el formato /familia/<43 caracteres>', /\/familia\/[A-Za-z0-9_-]{43}$/.test(familyLink), familyLink.slice(-12));
  check('el enlace de familia no lleva el apodo en la dirección', !/estrella/i.test(familyLink));
  check('una fila compacta por peque, sin enlaces largos a la vista', (await page.locator('[data-child-link]').count()) === 2 && (await page.getByText(/\/r\/[A-Za-z0-9_-]{43}/).count()) === 0);
  const child1 = await childLinkOf(page, 0), child2 = await childLinkOf(page, 1);
  const panel1 = local(await page.getByRole('link', { name: 'Abrir el panel de Lucía' }).getAttribute('href'));
  const panel2 = local(await page.getByRole('link', { name: 'Abrir el panel de Mateo' }).getAttribute('href'));
  check('un botón de panel por peque', (await page.getByRole('link', { name: 'Abrir el panel de Lucía' }).count()) === 1 && (await page.getByRole('link', { name: 'Abrir el panel de Mateo' }).count()) === 1);

  // Cabeceras: el enlace de familia no se filtra por Referer ni se cachea
  const hdr = await adultFetch(local(familyLink)).then((r) => ({ ref: r.headers.get('referrer-policy'), cache: r.headers.get('cache-control') }));
  check('el enlace de familia va sin Referer ni caché', hdr.ref === 'no-referrer' && /no-store/.test(hdr.cache ?? ''), JSON.stringify(hdr));
  const gate = await fetch(local(familyLink), { redirect: 'manual' });
  if (await gateEnabled()) {
    const gatePage = await fetch(BASE + (gate.headers.get('location') || '').replace(/^https?:\/\/[^/]+/, ''));
    check('sin sesión, la puerta (que lleva el enlace en ?next=) tampoco filtra Referer ni cachea', gate.headers.get('referrer-policy') === 'no-referrer' && gatePage.headers.get('referrer-policy') === 'no-referrer' && /no-store/.test(gatePage.headers.get('cache-control') ?? ''), `${gate.headers.get('referrer-policy')} | ${gatePage.headers.get('referrer-policy')} | ${gatePage.headers.get('cache-control')}`);
  } else {
    // Puerta apagada (ADR-008): el enlace de familia se abre directo y, aun así, no se filtra por Referer ni se cachea.
    check('con la puerta apagada, el enlace de familia sin sesión sigue sin Referer ni caché', gate.status === 200 && gate.headers.get('referrer-policy') === 'no-referrer' && /no-store/.test(gate.headers.get('cache-control') ?? ''), `${gate.status} | ${gate.headers.get('referrer-policy')} | ${gate.headers.get('cache-control')}`);
  }

  // Un móvil nuevo, sin nada guardado, abre el enlace de familia
  const fresh = await mk();
  fresh.on('pageerror', (e) => errs.push(e.message));
  await fresh.goto(local(familyLink), { waitUntil: 'networkidle' });
  check('familia: título con el apodo', await fresh.getByRole('heading', { name: 'Los Estrella' }).isVisible());
  check('familia: aparecen las dos salas', await fresh.getByRole('link', { name: 'Abrir panel de Lucía' }).isVisible() && await fresh.getByRole('link', { name: 'Abrir panel de Mateo' }).isVisible());
  check('familia: cada sala dice su personaje', await fresh.getByText('con Papá Noel').isVisible() && await fresh.getByText(/con (el )?Ratoncito Pérez/).isVisible());

  // Los paneles reconstruidos son los mismos que se crearon
  const href1 = await fresh.getByRole('link', { name: 'Abrir panel de Lucía' }).getAttribute('href');
  const href2 = await fresh.getByRole('link', { name: 'Abrir panel de Mateo' }).getAttribute('href');
  check('el panel de Lucía reconstruido coincide con el creado', local(panel1).endsWith(href1), href1.slice(-8));
  check('el panel de Mateo reconstruido coincide con el creado', local(panel2).endsWith(href2), href2.slice(-8));
  await fresh.getByRole('button', { name: 'Copiar enlace del peque' }).first().click();
  const copiedChild = await fresh.evaluate(() => navigator.clipboard.readText());
  check('el enlace del niño reconstruido coincide con el creado', local(child1) === local(copiedChild), copiedChild.slice(-8));

  // Abrir el panel reconstruido y el enlace del niño del portal 2
  const panel = await mk();
  panel.on('pageerror', (e) => errs.push(e.message));
  await panel.goto(BASE + href2, { waitUntil: 'networkidle' });
  check('el panel de Mateo abre y se puede contestar', await panel.locator('#reply').isVisible());
  const kid = await mk();
  await openChild(kid, child2, {});
  check('el enlace del niño de Mateo abre sin error', (await kid.getByText(/Se ha perdido el camino/).count()) === 0);

  // El móvil nuevo recupera "Tus portales" y la familia
  await fresh.goto(BASE + '/mayores', { waitUntil: 'networkidle' });
  check('móvil nuevo: "Tus portales" recupera las dos', await fresh.getByText(/Ya tengo portales en este móvil \(2\)/).isVisible());
  check('móvil nuevo: la zona de mayores muestra el acceso a "Tu familia"', await fresh.getByRole('link', { name: /Tu familia/ }).isVisible());
  await fresh.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  check('móvil nuevo: aparece el desplegable con los dos peques', (await fresh.locator('#kid-pick option').allInnerTexts()).join('|').includes('Lucía') && (await fresh.locator('#kid-pick option').allInnerTexts()).join('|').includes('Mateo'));
  await fresh.locator('#kid-pick').selectOption('Mateo');
  check('elegir en el desplegable rellena el nombre', (await fresh.inputValue('#child')) === 'Mateo');

  // Elegir a Mateo recuerda también que está empezando a leer
  check('el desplegable también pone su nivel de lectura', (await fresh.getByRole('radio', { name: 'Está empezando' }).getAttribute('aria-checked')) === 'true');
  await fresh.getByRole('checkbox').first().check();
  await nextStep(fresh);
  check('móvil nuevo: ya no pide apodo (la familia está guardada)', (await fresh.locator('#family-nick').count()) === 0);

  // El desplegable sobrevive a quitar los portales de la lista de este móvil
  await page.goto(BASE + '/mayores', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Ya tengo portales en este móvil/ }).click();
  for (const n of ['Lucía', 'Mateo']) await page.getByRole('button', { name: `Quitar el portal de ${n} de la lista` }).click();
  await page.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  const optsAfter = (await page.locator('#kid-pick option').allInnerTexts()).join('|');
  check('quitar los portales de la lista no borra a los peques del desplegable', optsAfter.includes('Lucía') && optsAfter.includes('Mateo'), optsAfter);

  // Un móvil que solo tiene el enlace de familia ve a los peques (los lee del servidor)
  const famOnly = await mk();
  await famOnly.goto(BASE + '/mayores', { waitUntil: 'networkidle' });
  await famOnly.evaluate((t) => localStorage.setItem('magic-family', t), familyLink.slice(-43));
  await famOnly.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  await famOnly.locator('#kid-pick').waitFor({ timeout: 15000 }).catch(() => {});
  const optsServer = (await famOnly.locator('#kid-pick option').allInnerTexts()).join('|');
  check('con solo el enlace de familia, el desplegable trae a Lucía y a Mateo', optsServer.includes('Lucía') && optsServer.includes('Mateo'), optsServer);
  await famOnly.locator('#kid-pick').selectOption('Mateo');
  check('y recuerda su nivel de lectura', (await famOnly.getByRole('radio', { name: 'Está empezando' }).getAttribute('aria-checked')) === 'true');

  // Los otros peques también se eligen de la lista (paso 2)
  await famOnly.getByRole('checkbox').first().check();
  await nextStep(famOnly);
  await famOnly.getByRole('button', { name: /Añadir otro peque/ }).click();
  await famOnly.getByLabel('Elegir el peque 2 de tu lista').selectOption('Lucía');
  check('en "añadir otro peque" se elige de la lista', (await famOnly.locator('#extra-name-0').inputValue()) === 'Lucía');

  // Un portal nueva desde ese móvil entra en la misma familia
  await fresh.getByRole('button', { name: /Volver/ }).click();
  await fresh.fill('#child', 'Pablo');
  await fresh.getByRole('checkbox').first().check();
  await ensureChar(fresh); await fresh.getByRole('button', { name: /Abrir el portal/ }).click();
  await fresh.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const sameFamily = (await familyLinkOf(fresh));
  check('el portal nueva entra en la misma familia', sameFamily === familyLink);
  await fresh.getByRole('link', { name: 'Ver todos los portales de la familia' }).click();
  await fresh.getByRole('link', { name: 'Abrir panel de Pablo' }).waitFor({ timeout: 15000 });
  check('la familia ya tiene tres salas', (await fresh.getByRole('listitem').filter({ hasText: 'con ' }).count()) === 3);

  // Cambiar el apodo
  await fresh.fill('#family-name', 'Casa de los Duendes');
  await fresh.getByRole('button', { name: 'Guardar' }).click();
  await fresh.getByText('Guardado.').waitFor({ timeout: 10000 });
  await fresh.reload({ waitUntil: 'networkidle' });
  check('el apodo cambiado se mantiene', await fresh.getByRole('heading', { name: 'Casa de los Duendes' }).isVisible());

  // Un enlace de familia inventado no existe
  const bad = await mk();
  await bad.goto(BASE + '/familia/' + 'A'.repeat(43), { waitUntil: 'networkidle' });
  check('un enlace de familia inventado muestra "no existe"', await bad.getByText('Este enlace no existe').isVisible());
  const api = await fetch(BASE + '/api/family/' + 'B'.repeat(43));
  check('la API de familia no confirma enlaces inventados', api.status === 404);

  // El servidor no deja elegir un enlace de familia a medida
  const sneaky = await mk();
  await sneaky.goto(BASE + '/', { waitUntil: 'networkidle' });
  await sneaky.evaluate((t) => localStorage.setItem('magic-family', t), 'C'.repeat(43));
  await sneaky.goto(BASE + '/crear', { waitUntil: 'networkidle' });
  await sneaky.fill('#child', 'Intruso');
  await sneaky.getByRole('checkbox').first().check();
  await ensureChar(sneaky);
  await sneaky.getByRole('button', { name: /Abrir el portal/ }).click();
  await sneaky.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const sneakyLink = (await familyLinkOf(sneaky));
  check('un enlace de familia inexistente no se adopta: se crea una familia nueva', !sneakyLink.endsWith('C'.repeat(43)));

  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`\nRESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close();
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
