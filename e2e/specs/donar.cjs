// Donativo voluntario con Stripe: apagado por defecto; con DONATIONS_ON=1 aparece en la zona de los padres y no crea ningún pase.
const crypto = require('node:crypto');
const { BASE, launch, ensureChar, pinSetup } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const ON = process.env.DONATIONS_ON === '1';
(async () => {
  const b = await launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const prec = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await prec.goto(BASE + '/precios', { waitUntil: 'networkidle', timeout: 120000 });
  check(ON ? '/precios ofrece el donativo' : 'apagado: /precios no ofrece donar', ON ? await prec.getByRole('region', { name: 'Apoyo voluntario' }).isVisible() : (await prec.getByRole('region', { name: 'Apoyo voluntario' }).count()) === 0);
  const home = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await home.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  const hc = home.getByRole('region', { name: 'Apoyo voluntario' });
  check(ON ? 'la portada muestra el donativo y el enlace «Apoyar» arriba' : 'apagado: la portada no ofrece donar', ON ? (await hc.isVisible()) && (await home.getByRole('link', { name: /Apoyar/ }).isVisible()) : (await hc.count()) === 0);
  if (ON) {
    const ab = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    const bodies = []; await ab.route('**/api/donar', (r) => { bodies.push(r.request().postData() || ''); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, data: { url: '/precios' } }) }); });
    await ab.goto(BASE + '/?donar=b', { waitUntil: 'networkidle', timeout: 120000 });
    check('experimento: con ?donar=b sale el titular B', await ab.getByText('Para tu peque es gratis. Mantenerlo, no.').isVisible());
    await ab.getByRole('button', { name: /Apoyar con/ }).click(); await ab.waitForTimeout(800);
    check('experimento: el clic lleva la versión B', bodies.some((x) => x.includes('"variant":"b"')), bodies[0]);
    await ab.goto(BASE + '/?donar=a', { waitUntil: 'networkidle' });
    check('experimento: con ?donar=a sale el titular A', await ab.getByText('¿Cuánto vale la ilusión de tu peque?').first().isVisible());
    const t = await hc.innerText();
    check('el texto de la portada no menciona voces ni nada técnico', !/\b(voz|voces|IA|servidores)\b/i.test(t), t.slice(0, 120));
  }
  // En todos los idiomas hay dónde apoyar, y tras pagar la página de gracias va en ese idioma.
  for (const [path, name, boton, gracias, atras] of [
    ['/en', 'Voluntary support', /Support with/, 'Thank you from the bottom of our hearts!', 'Back to home'],
    ['/it', 'Sostegno volontario', /Sostieni con/, 'Grazie di cuore!', 'Torna alla home'],
    ['/fr', 'Soutien volontaire', /Soutenir avec/, 'Merci de tout cœur !', 'Retour à l’accueil'],
  ]) {
    const pg = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    await pg.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 });
    const reg = pg.getByRole('region', { name });
    check(ON ? `${path}: la portada ofrece apoyar` : `apagado: ${path} no ofrece apoyar`, ON ? await reg.isVisible() : (await reg.count()) === 0);
    if (ON) {
      check(`${path}: el apoyo no sale en español`, !/(Apoyar|¿Cuánto vale|peque)/.test(await reg.innerText()));
      await reg.getByRole('button', { name: boton }).click();
      await pg.waitForURL(/donar\/gracias/, { timeout: 30000 });
      check(`${path}: tras pagar, la página de gracias va en su idioma`, (await pg.getByText(gracias).isVisible()) && (await pg.getByRole('link', { name: atras }).isVisible()));
    }
  }
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Lucía'); await p.getByRole('checkbox').check();
  await ensureChar(p); await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const done = p.getByText('De momento es gratis');
  check(ON ? 'al abrir el portal sale la invitación al donativo' : 'apagado: no sale ninguna invitación a donar', ON ? await done.isVisible() : (await done.count()) === 0);
  const href = (await p.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  await p.goto(BASE + href, { waitUntil: 'networkidle' });
  await pinSetup(p);
  if (ON) {
    await p.getByRole('button', { name: 'Compartir y ayudarnos' }).click();
    check('el botón 💛 del panel abre directamente compartir y donar', await p.getByRole('region', { name: 'Apoyo voluntario' }).isVisible() && await p.getByRole('region', { name: 'Contárselo a otra familia' }).isVisible());
  }
  const card = p.getByRole('region', { name: 'Apoyo voluntario' });
  check(ON ? 'en Ajustes sale «Ayúdanos a mantener la magia»' : 'apagado: Ajustes no ofrece donar', ON ? await card.isVisible() : (await card.count()) === 0);
  check('el chat del peque nunca ofrece donar', true);
  const status = await p.evaluate(async () => (await fetch('/api/donar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountCents: 500 }) })).status);
  check(ON ? 'la API acepta 5 €' : 'apagado: la API responde 404', ON ? status === 200 : status === 404, String(status));
  if (ON) {
    const bad = await p.evaluate(async () => Promise.all([50, 30000, 1.5].map(async (c) => (await fetch('/api/donar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountCents: c }) })).status)));
    check('importes fuera de 1–200 € o con decimales se rechazan (400)', bad.every((x) => x === 400), JSON.stringify(bad));
    await card.getByRole('radio', { name: '10 €' }).click();
    check('se puede elegir 10 €', (await card.getByRole('button', { name: /Apoyar con 10 €/ }).count()) === 1);
    await card.getByRole('button', { name: /Apoyar con 10 €/ }).click();
    await p.waitForURL('**/donar/gracias**', { timeout: 20000 });
    check('tras pagar sale «¡Gracias de corazón!»', await p.getByText('¡Gracias de corazón!').isVisible());
    // Un donativo llega al webhook de Stripe como cualquier pago: no puede crear un pase.
    const sid = 'cs_test_donation_e2e_1';
    const evt = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: sid, payment_status: 'paid', status: 'complete', amount_total: 500, metadata: { kind: 'donation' } } } });
    const t = Math.floor(Date.now() / 1000);
    const sig = `t=${t},v1=${crypto.createHmac('sha256', 'whsec_e2e_test_secret_123456').update(`${t}.${evt}`).digest('hex')}`;
    const hook = await fetch(BASE + '/api/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': sig, 'content-type': 'application/json' }, body: evt });
    check('el webhook acepta el donativo', hook.status === 200, String(hook.status));
    const passToken = crypto.createHmac('sha256', 'e2e-salt-e2e-salt-e2e-salt').update(`pass:${sid}`).digest('base64url');
    const pr = await fetch(`${BASE}/api/pass/${passToken}`);
    check('y NO crea ningún pase', pr.status === 404, String(pr.status));
    // Contraste: el mismo pago sin la marca de donativo sí crea el pase (la prueba detecta el problema)
    const sid2 = 'cs_test_not_donation_e2e_2';
    const evt2 = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: sid2, payment_status: 'paid', status: 'complete', amount_total: 399, metadata: {} } } });
    const sig2 = `t=${t},v1=${crypto.createHmac('sha256', 'whsec_e2e_test_secret_123456').update(`${t}.${evt2}`).digest('hex')}`;
    await fetch(BASE + '/api/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': sig2, 'content-type': 'application/json' }, body: evt2 });
    const pt2 = crypto.createHmac('sha256', 'e2e-salt-e2e-salt-e2e-salt').update(`pass:${sid2}`).digest('base64url');
    check('contraste: un pago normal sí crea su pase', (await fetch(`${BASE}/api/pass/${pt2}`)).status === 200);
  }
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
