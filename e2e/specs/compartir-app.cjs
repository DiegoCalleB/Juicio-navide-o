// Compartir desde la app: tarjeta «prepara la grabación» antes del primer mensaje y tarjeta
// «¿Has visto su cara?» tras la primera respuesta del peque. Solo en el panel de los padres,
// enlace siempre a la web pública con utm_source=app y descarte respetado (7 días / para siempre).
const { OUT: S, BASE, launch, ensureChar, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const parent = await ctx.newPage();
  const errs = [];
  parent.on('pageerror', (e) => errs.push(e.message));

  await parent.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await parent.fill('#child', 'Lucía'); await parent.getByRole('checkbox').check();
  await ensureChar(parent); await parent.getByRole('button', { name: /Abrir el portal/ }).click();
  await parent.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const paje = (await parent.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  const childLink = await childLinkOf(parent);
  const childToken = childLink.split('/r/')[1].split('?')[0];

  await parent.goto(BASE + paje, { waitUntil: 'networkidle' });

  // 1) Antes del primer mensaje: la tarjeta de preparar la grabación, sin bloquear el envío.
  const prep = parent.getByText('Este momento merece guardarse');
  check('antes del primer mensaje sale «Este momento merece guardarse»', await prep.waitFor({ timeout: 15000 }).then(() => true, () => false));
  check('la tarjeta de grabación no tapa el cuadro de escribir', await parent.locator('#reply').isEditable());
  await parent.getByRole('button', { name: 'Entendido' }).click();
  check('«Entendido» la quita', await prep.waitFor({ state: 'detached', timeout: 5000 }).then(() => true, () => false));

  // 2) Primer mensaje del personaje: aún no hay tarjeta de compartir (falta la respuesta del peque).
  await parent.fill('#reply', '¡Hola, Lucía! Soy yo, te estaba esperando.');
  await parent.getByRole('button', { name: /Enviar como/ }).click();
  await parent.waitForSelector('text=te estaba esperando', { timeout: 15000 });
  check('sin respuesta del peque no sale la tarjeta de compartir', (await parent.getByText('¿Has visto su cara?').count()) === 0);

  // 3) El peque responde (por la API, con su token): aparece la tarjeta tras el momento.
  const res = await fetch(`${BASE}/api/rooms/${childToken}/message`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: '¡Hola! ¡Qué ilusión!' }),
  });
  check('el peque puede responder (201)', res.status === 201, String(res.status));
  const card = parent.locator('section').filter({ hasText: '¿Has visto su cara?' }).last();
  check('tras la primera respuesta sale «¿Has visto su cara?»', await card.waitFor({ timeout: 20000 }).then(() => true, () => false));
  await card.scrollIntoViewIfNeeded().catch(() => {});

  const wa = card.getByRole('link', { name: 'Compartir por WhatsApp' });
  check('la tarjeta tiene botón de WhatsApp', await wa.isVisible());
  const href = decodeURIComponent((await wa.getAttribute('href')) || '');
  check('el texto de WhatsApp es el del plan', href.includes('Te tengo que enseñar esto') && href.includes('los mensajes los escribo y los controlo yo'), href.slice(0, 90));
  check('el enlace es la web pública con utm_source=app', href.includes('https://www.lineamagica.es/?utm_source=app&utm_medium=compartir&utm_campaign=familias'), href.slice(-110));
  check('nunca se comparte el enlace privado del portal', !href.includes('/r/') && !href.includes(childToken) && !href.includes(paje.split('/paje/')[1]), '');
  check('el bloque de reacción pide @lineamagica.es y #MiMomentoMágico', (await card.innerText()).includes('@lineamagica.es') && (await card.innerText()).includes('#MiMomentoMágico'));
  check('el bloque trae los consejos de privacidad', (await card.innerText()).includes('Sin apellidos, sin colegio, sin ubicación') && (await card.innerText()).includes('sin permiso expreso'));
  check('nada de «comparte para desbloquear»', !/desbloque/i.test(await card.innerText()));
  await card.screenshot({ path: S + '/compartir-app-tarjeta.png' });

  // 4) «Ahora no» la esconde y al recargar sigue escondida (regla de los 7 días).
  await card.getByRole('button', { name: 'Ahora no' }).click();
  check('«Ahora no» esconde la tarjeta', await parent.getByText('¿Has visto su cara?').waitFor({ state: 'detached', timeout: 5000 }).then(() => true, () => false));
  await parent.reload({ waitUntil: 'networkidle' });
  await parent.waitForTimeout(2500);
  check('al recargar no vuelve a salir', (await parent.getByText('¿Has visto su cara?').count()) === 0);

  // 5) En el portal del peque no aparece nada de esto.
  const child = await ctx.newPage();
  await child.goto(childLink.replace(/^https?:\/\/[^/]+/, BASE), { waitUntil: 'networkidle' });
  const childText = await child.locator('body').innerText();
  check('el peque no ve la tarjeta de compartir', !childText.includes('¿Has visto su cara?') && !childText.includes('MiMomentoMágico'));
  check('el peque no ve la tarjeta de grabación', !childText.includes('Este momento merece guardarse'));

  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
