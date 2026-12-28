const { OUT: S, BASE, launch, ensureChar, openIdeas } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  // Guardas de POST /api/transcribe. La ruta comprueba primero la clave de ElevenLabs:
  // en un entorno sin clave todo dictado devuelve 409 («no disponible»), así que cada
  // guarda acepta su propio código o ese 409; lo que nunca puede pasar es un 200.
  const post = async (fd) => (await fetch(BASE + '/api/transcribe', { method: 'POST', body: fd })).status;
  check('sin campo de audio → 400 (o 409 si el entorno no tiene clave)', [400, 409].includes(await post(new FormData())));
  const vacio = new FormData(); vacio.append('audio', new Blob([], { type: 'audio/webm' }), 'dictado.webm');
  check('grabación vacía → 400 (o 409 sin clave)', [400, 409].includes(await post(vacio)));
  const malo = new FormData(); malo.append('audio', new Blob(['hola'], { type: 'text/plain' }), 'dictado.txt');
  check('un formato que no es audio → 415 (o 409 sin clave)', [415, 409].includes(await post(malo)));
  const grande = new FormData(); grande.append('audio', new Blob([new Uint8Array(1_100_000)], { type: 'audio/webm' }), 'dictado.webm');
  check('una grabación demasiado larga → 413 (o 409 sin clave)', [413, 409].includes(await post(grande)));
  const falso = new FormData(); falso.append('audio', new Blob(['no soy audio'], { type: 'audio/webm' }), 'dictado.webm'); falso.append('surface', 'panel');
  check('superficie panel con bytes que no son voz → nunca 200', [400, 409].includes(await post(falso)));

  // La interfaz: el dictado está en el compositor principal y en el planificador.
  const b = await launch(['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']);
  const page = await (await b.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'] })).newPage();
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await page.fill('#child', 'Lucía'); await page.getByRole('checkbox').check();
  await ensureChar(page); await page.getByRole('button', { name: /Abrir el portal/ }).click();
  await page.waitForSelector('text=El portal está abierto');
  const pajeHref = await page.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href');
  await page.goto(BASE + pajeHref.replace(/^https?:\/\/[^/]+/, ''), { waitUntil: 'networkidle' });
  check('compositor principal: botón «Díctalo en voz alta» visible', await page.getByRole('button', { name: /Díctalo en voz alta/ }).isVisible());
  await page.screenshot({ path: S + '/d1-panel-dictado.png' });
  await openIdeas(page);
  await page.getByRole('button', { name: /📅 Programar/ }).click();
  const planner = page.getByRole('dialog', { name: 'Programar mensajes' });
  await planner.waitFor({ timeout: 10000 });
  const mics = await planner.getByRole('button', { name: /Díctalo en voz alta/ }).count();
  check('planificador: los mensajes programados también se pueden dictar', mics >= 1, mics + ' micrófonos');
  await page.screenshot({ path: S + '/d2-planificador-dictado.png' });
  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
