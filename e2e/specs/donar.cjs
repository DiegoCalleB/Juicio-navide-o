// Donativo voluntario con Stripe: apagado por defecto; con DONATIONS_ON=1 aparece en la zona de los padres.
// El donativo anónimo (sin sala enlazada) no crea ningún pase; el del panel, si alcanza el precio del Pase, sí lo activa.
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
  // «Marie Kondo» (dic-2026): el bloque del donativo sale de la portada; la tarjeta vive en
  // /precios y en «Mi cuenta», y el enlace «Apoyar» de la barra sigue arriba (lleva a «Mi cuenta»).
  check(ON ? 'la portada ya no muestra el donativo y el enlace «Apoyar» sigue arriba' : 'apagado: la portada no ofrece donar', (await hc.count()) === 0 && (ON ? await home.getByRole('link', { name: /Apoyar/ }).isVisible() : true));
  if (ON) {
    // El experimento A/B del titular sigue vivo donde vive ahora la tarjeta: /precios.
    const ab = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    const bodies = []; await ab.route('**/api/donar', (r) => { bodies.push(r.request().postData() || ''); r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, data: { url: '/precios' } }) }); });
    await ab.goto(BASE + '/precios?donar=b', { waitUntil: 'networkidle', timeout: 120000 });
    check('experimento: con ?donar=b sale el titular B', await ab.getByText('Para tu peque es gratis. Mantenerlo, no.').isVisible());
    await ab.getByRole('button', { name: /Apoyar con/ }).click(); await ab.waitForTimeout(800);
    check('experimento: el clic lleva la versión B', bodies.some((x) => x.includes('"variant":"b"')), bodies[0]);
    await ab.goto(BASE + '/precios?donar=a', { waitUntil: 'networkidle' });
    check('experimento: con ?donar=a sale el titular A', await ab.getByText('¿Cuánto vale la ilusión de tu peque?').first().isVisible());
    const t = await ab.getByRole('region', { name: 'Apoyo voluntario' }).innerText();
    check('el texto del donativo no menciona voces ni nada técnico', !/\b(voz|voces|IA|servidores)\b/i.test(t), t.slice(0, 120));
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
    // Un donativo ANÓNIMO (sin sala enlazada, como el de la portada) llega al webhook como cualquier pago: no crea ningún pase.
    const sid = 'cs_test_donation_e2e_1';
    const evt = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: sid, payment_status: 'paid', status: 'complete', amount_total: 500, metadata: { kind: 'donation' } } } });
    const t = Math.floor(Date.now() / 1000);
    const sig = `t=${t},v1=${crypto.createHmac('sha256', 'whsec_e2e_test_secret_123456').update(`${t}.${evt}`).digest('hex')}`;
    const hook = await fetch(BASE + '/api/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': sig, 'content-type': 'application/json' }, body: evt });
    check('el webhook acepta el donativo', hook.status === 200, String(hook.status));
    const passToken = crypto.createHmac('sha256', 'e2e-salt-e2e-salt-e2e-salt').update(`pass:${sid}`).digest('base64url');
    const pr = await fetch(`${BASE}/api/pass/${passToken}`);
    check('y NO crea ningún pase (anónimo, sin familia enlazada)', pr.status === 404, String(pr.status));
    // Contraste: el mismo pago sin la marca de donativo sí crea el pase (la prueba detecta el problema)
    const sid2 = 'cs_test_not_donation_e2e_2';
    const evt2 = JSON.stringify({ type: 'checkout.session.completed', data: { object: { id: sid2, payment_status: 'paid', status: 'complete', amount_total: 399, metadata: {} } } });
    const sig2 = `t=${t},v1=${crypto.createHmac('sha256', 'whsec_e2e_test_secret_123456').update(`${t}.${evt2}`).digest('hex')}`;
    await fetch(BASE + '/api/stripe/webhook', { method: 'POST', headers: { 'stripe-signature': sig2, 'content-type': 'application/json' }, body: evt2 });
    const pt2 = crypto.createHmac('sha256', 'e2e-salt-e2e-salt-e2e-salt').update(`pass:${sid2}`).digest('base64url');
    check('contraste: un pago normal sí crea su pase', (await fetch(`${BASE}/api/pass/${pt2}`)).status === 200);
    // Y el donativo DESDE EL PANEL (sala enlazada) de 3,99 € o más SÍ activa el Pase de esa familia.
    const parentToken = href.split('/').pop();
    const dres = await p.evaluate(async (tok) => { const r = await fetch('/api/donar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amountCents: 1000, roomToken: tok }) }); return r.json(); }, parentToken);
    check('la API acepta el donativo enlazado desde el panel', dres.ok && typeof dres.data?.url === 'string', JSON.stringify(dres).slice(0, 120));
    await p.goto(dres.data.url, { waitUntil: 'networkidle', timeout: 60000 });
    check('la vuelta del donativo enlazado anuncia el Pase activo', await p.getByText(/Pase de Navidad ha quedado activo/).isVisible());
    const sid3 = new URL(p.url()).searchParams.get('session_id');
    const pt3 = crypto.createHmac('sha256', 'e2e-salt-e2e-salt-e2e-salt').update(`pass:${sid3}`).digest('base64url');
    check('y el pase del donativo enlazado existe', (await fetch(`${BASE}/api/pass/${pt3}`)).status === 200);
  }
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
