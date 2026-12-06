// Guardar el enlace por correo (pantalla «portal abierto» y panel) y formulario de comentarios:
// validación, trampa para bots, límites, aviso al dueño, vista privada del dueño y que no se filtre nada del niño.
const { BASE, launch, ensureChar, familyLinkOf } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const TOKEN = process.env.METRICS_TOKEN || 'clave-de-pruebas-1234';

(async () => {
  const b = await launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await c.newPage();
  const post = (path, body, headers = {}) => fetch(BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
  const box = async () => (await (await fetch(BASE + '/api/dev-outbox')).json());

  // Calienta las rutas (el servidor de pruebas compila cada una la primera vez y eso reinicia los contadores en memoria)
  await box(); await post('/api/comentarios', {}); await post('/api/contacto', {}); await post('/api/evento', {});

  // 1. Abrir un portal: la pantalla final pide guardar el enlace por correo (ya no es un mailto)
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Valentina'); await p.locator('form').getByRole('checkbox').check();
  await ensureChar(p); await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const form = p.getByRole('region', { name: 'Enlace por correo' });
  await form.waitFor({ timeout: 15000 });
  check('portal abierto: se ofrece guardar el enlace por correo con el motivo claro', (await form.innerText()).includes('única llave'));
  check('portal abierto: ya no hay un «mailto» que no nos llegue', (await p.locator('a[href^="mailto:"]').count()) === 0);
  check('portal abierto: la casilla de novedades viene SIN marcar', (await form.getByRole('checkbox').isChecked()) === false);
  const ftok = (await familyLinkOf(p)).split('/familia/')[1];
  await form.getByLabel('Tu correo').fill('Familia.Prueba@Ejemplo.com');
  await form.getByRole('checkbox').check();
  await form.getByRole('button', { name: 'Enviármelo' }).click();
  await p.waitForSelector('text=¡Enviado!', { timeout: 15000 });
  let d = await box();
  // El buzón de pruebas vive en memoria y lo comparten otras pruebas: se busca el correo de ESTA familia, no el primero a esa dirección.
  const link = d.outbox.find((m) => m.to === 'familia.prueba@ejemplo.com' && m.text.includes(`/familia/${ftok}`));
  check('portal abierto: llega el correo con el enlace de la familia', !!link && link.text.includes(`/familia/${ftok}`));
  check('portal abierto: queda guardado con el «sí» a novedades', d.contacts.some((x) => x.email === 'familia.prueba@ejemplo.com' && x.marketingOptIn === true));
  check('portal abierto: no se guarda nada del niño junto al correo', !JSON.stringify(d.contacts).includes('Valentina'));

  // 2. Comentarios: validación
  const ok = { kind: 'problema', message: 'El audio no se oye en mi móvil', email: 'ana@ejemplo.com', path: '/paje/x' };
  check('mensaje muy corto: 400', (await post('/api/comentarios', { ...ok, message: 'hola' })).status === 400);
  check('tipo inventado: 400', (await post('/api/comentarios', { ...ok, kind: 'spam' })).status === 400);
  check('correo inválido: 400', (await post('/api/comentarios', { ...ok, email: 'no-es-correo' })).status === 400);
  check('mensaje enorme: 400', (await post('/api/comentarios', { ...ok, message: 'a'.repeat(2500) })).status === 400);

  // 3. Comentarios: formulario público /contacto
  const q = await c.newPage();
  await q.goto(BASE + '/contacto', { waitUntil: 'networkidle', timeout: 120000 });
  check('/contacto: se ve el formulario', await q.getByRole('button', { name: 'Enviar' }).isVisible());
  check('/contacto: el botón está desactivado con el mensaje vacío', await q.getByRole('button', { name: 'Enviar' }).isDisabled());
  await q.getByRole('radio', { name: 'Tengo una idea' }).click();
  await q.getByLabel('Tu mensaje').fill('Me gustaría poder elegir el nombre del elfo desde el móvil del peque.');
  await q.getByLabel(/Tu correo/).fill('ana@ejemplo.com');
  await q.getByRole('button', { name: 'Enviar' }).click();
  await q.waitForSelector('text=¡Gracias por escribirnos!', { timeout: 15000 });
  d = await box();
  const fb = d.feedback.find((f) => f.message.includes('elegir el nombre del elfo'));
  check('/contacto: se guarda con su tipo, su página y su correo', !!fb && fb.kind === 'idea' && fb.path === '/contacto' && fb.email === 'ana@ejemplo.com' && fb.status === 'nuevo');
  const aviso = d.outbox.find((m) => m.to === 'hola@ejemplo.com' && /Comentario nuevo/.test(m.subject));
  check('se avisa al dueño por correo con «Responder» a la familia', !!aviso && aviso.replyTo === 'ana@ejemplo.com' && aviso.text.includes('elegir el nombre del elfo'));

  // 4. Desde el panel: la hoja se abre, y el comentario sabe de qué familia viene sin guardar el token
  const panelHref = (await p.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  const ptok = panelHref.split('/paje/')[1];
  const r = await c.newPage();
  await r.goto(BASE + panelHref, { waitUntil: 'networkidle', timeout: 120000 });
  await r.locator('button[aria-controls="panel-setup"]').click();
  await r.getByRole('button', { name: /Cuéntanos qué mejorar/ }).first().click();
  const dlg = r.getByRole('dialog');
  await dlg.waitFor({ timeout: 10000 });
  check('panel: la hoja de comentarios se abre', await dlg.getByLabel('Tu mensaje').isVisible());
  await r.keyboard.press('Escape');
  check('panel: Escape la cierra', (await r.getByRole('dialog').count()) === 0);
  await r.getByRole('button', { name: /Cuéntanos qué mejorar/ }).first().click();
  await dlg.getByRole('radio', { name: 'Algo no funciona' }).click();
  await dlg.getByLabel('Tu mensaje').fill('No me llega el aviso cuando mi peque contesta.');
  await dlg.getByRole('button', { name: 'Enviar' }).click();
  await r.waitForSelector('text=¡Gracias por escribirnos!', { timeout: 15000 });
  d = await box();
  const fb2 = d.feedback.find((f) => f.message.includes('No me llega el aviso'));
  check('panel: queda ligado a su familia (para reproducir el fallo)', !!fb2 && !!fb2.scope && fb2.path.startsWith('/paje/'));
  check('panel: la ruta guardada no lleva el token secreto', !!fb2 && fb2.path === '/paje/…', fb2 && fb2.path);
  check('panel: no se guarda el token ni el nombre del niño', !JSON.stringify(d.feedback).includes(ptok) && !JSON.stringify(d.feedback).includes('Valentina'));
  check('sin correo: el aviso no ofrece responder', (() => { const m = d.outbox.find((x) => /No me llega el aviso/.test(x.text)); return !!m && !m.replyTo; })());

  // 5. Bots y abuso
  const antes = (await box()).feedback.length;
  const trap = await post('/api/comentarios', { ...ok, website: 'http://spam.example' });
  check('bot (campo trampa): responde bien pero no guarda nada', trap.status === 200 && (await box()).feedback.length === antes);
  let last = 200;
  for (let i = 0; i < 8; i++) last = (await post('/api/comentarios', { ...ok, message: `Mensaje de prueba número ${i} para el límite` })).status;
  check('límite de envíos por hora: acaba en 429', last === 429);

  // 6. El dueño: solo con la clave de métricas
  const anon = await c.newPage();
  await anon.goto(BASE + '/metricas/comentarios', { waitUntil: 'networkidle' });
  check('sin clave: /metricas/comentarios lleva al inicio de sesión y no enseña nada', new URL(anon.url()).pathname === '/metricas' && !(await anon.locator('body').innerText()).includes('elegir el nombre del elfo'));
  const bad = await fetch(BASE + '/api/metricas/comentarios', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: '00000000-0000-4000-8000-000000000000', status: 'leido' }) });
  check('sin clave: no se puede cambiar el estado de un comentario', bad.status === 404);
  const login = await c.request.post(BASE + '/api/metricas/entrar', { data: { token: TOKEN } });
  check('con la clave del dueño se entra', login.ok());
  const owner = await c.newPage();
  await owner.goto(BASE + '/metricas/comentarios', { waitUntil: 'networkidle', timeout: 120000 });
  check('el dueño ve los comentarios con su tipo y a quién responder', (await owner.locator('body').innerText()).includes('elegir el nombre del elfo') && (await owner.getByRole('link', { name: 'ana@ejemplo.com' }).count()) >= 1);
  await owner.getByRole('button', { name: 'Resuelto' }).first().click();
  await owner.waitForTimeout(1500);
  const d2 = await box();
  check('el dueño puede marcar un comentario como resuelto', d2.feedback.some((f) => f.status === 'resuelto'));
  await owner.goto(BASE + '/metricas', { waitUntil: 'networkidle', timeout: 120000 });
  check('/metricas resume correos y comentarios sin enseñar ningún correo', (await owner.locator('body').innerText()).includes('Correo y comentarios') && !(await owner.locator('body').innerText()).includes('familia.prueba@ejemplo.com'));

  // 7. Los peques no ven nada de esto: ni en su portal ni en la portada pública de cuentos
  const child = d.outbox && (await (async () => { const kid = await c.newPage(); const href = await p.locator('[data-child-link]').first().getAttribute('data-child-link'); await kid.goto(href, { waitUntil: 'networkidle', timeout: 120000 }); return (await kid.locator('body').innerText()); })());
  check('el portal del peque no tiene formulario de comentarios ni de correo', !!child && !/Cuéntanos qué mejorar|Guarda tu enlace|tu correo/i.test(child));

  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message, (e.stack || '').split('\n').slice(0, 6).join(' / ')); process.exit(2); });
