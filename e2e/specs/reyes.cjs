// Los tres Reyes a la vez: se elige al crear el portal y el peque los ve en plural, sin nada que delate; cada Rey tiene su página.
const { BASE, launch, nextStep, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const DELATAN = /\b(IA|app|aplicaci[oó]n|padres|paje|sint[eé]tic|programad)\b/i;
(async () => {
  const b = await launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Noa'); await p.getByRole('checkbox').check();
  await nextStep(p);
  await p.locator('label', { hasText: 'Los Reyes Magos' }).first().click();
  await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const child = (await childLinkOf(p)).replace(/^https?:\/\/[^/]+/, '');
  const kid = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await kid.goto(BASE + child, { waitUntil: 'networkidle', timeout: 120000 });
  const btn = kid.getByRole('button', { name: /Abrir mensaje de los Reyes/ });
  const sealOk = await btn.waitFor({ timeout: 20000 }).then(() => true, () => false);
  const intro = await kid.locator('body').innerText();
  await btn.click({ timeout: 15000 }).catch(() => {});
  await kid.waitForTimeout(1200);
  const chat = await kid.locator('body').innerText();
  check('Reyes juntos: el sello aparece', sealOk, intro.slice(0, 90).replace(/\n/g, ' | '));
  check('Reyes juntos: el chat habla de los Reyes', /Reyes/.test(chat), chat.slice(0, 140).replace(/\n/g, ' | '));
  const kc = (await kid.locator('[data-kid-countdown]').innerText().catch(() => '')).trim();
  check('Reyes juntos: el peque ve «Faltan N días para la noche de Reyes»', /Falt(an|a) \d+ días? para la noche de Reyes|¡Hoy es la noche de Reyes!/.test(kc), kc);
  check('Reyes juntos: nada que delate', !DELATAN.test(chat + intro));
  check('Reyes juntos: el icono se ve', (await fetch(BASE + '/icons/characters/reyes_magos-512.png')).status === 200);
  for (const k of ['melchor', 'gaspar', 'baltasar']) {
    const r = await fetch(BASE + '/chat-rey-' + k); const h = await r.text();
    check('Rey ' + k + ': su landing responde con historia y canonical', r.status === 200 && /La historia del Rey/.test(h) && new RegExp('rel="canonical" href="[^"]*/chat-rey-' + k).test(h));
  }
  const pg = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await pg.goto(BASE + '/chat-rey-melchor', { waitUntil: 'networkidle', timeout: 120000 });
  const cd = pg.locator('[data-countdown]');
  await pg.waitForFunction(() => !/–/.test(document.querySelector('[data-countdown]')?.textContent || ''), null, { timeout: 10000 }).catch(() => {});
  const txt = (await cd.innerText().catch(() => '')).replace(/\n/g, ' ');
  check('Cuenta atrás: sale en la landing del Rey con fecha y números', /5 de enero/.test(txt) && /días/.test(txt) && /\d/.test(txt) && !/–/.test(txt), txt);
  const pr = await (await b.newContext()).newPage();
  await pr.goto(BASE + '/chat-ratoncito-perez', { waitUntil: 'networkidle', timeout: 120000 });
  check('Cuenta atrás: el Ratoncito no la lleva (no tiene fecha)', (await pr.locator('[data-countdown]').count()) === 0);
  await b.close();
  const f = results.filter((x) => !x).length; console.log(`\n${results.length - f}/${results.length}`); process.exit(f ? 1 : 0);
})();
