// Apalpador (Galicia): se elige al crear el portal, el peque lo ve en castellano con su «Bo Nadal» y sin nada que delate; la landing y su icono existen.
const { BASE, launch, nextStep, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const DELATAN = /\b(IA|app|aplicaci[oó]n|padres|paje|sint[eé]tic|programad)\b/i;

(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Noa'); await p.getByRole('checkbox').check();
  await nextStep(p);
  await p.locator('label', { hasText: 'Apalpador' }).first().click();
  await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const child = (await childLinkOf(p)).replace(/^https?:\/\/[^/]+/, '');
  const kid = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await kid.goto(BASE + child, { waitUntil: 'networkidle', timeout: 120000 });
  const btn = kid.getByRole('button', { name: /Abrir mensaje del Apalpador/ });
  const sealOk = await btn.waitFor({ timeout: 20000 }).then(() => true, () => false);
  const intro = await kid.locator('body').innerText();
  await btn.click({ timeout: 15000 }).catch(() => {});
  await kid.waitForTimeout(1200);
  const chat = await kid.locator('body').innerText();
  check('Apalpador: el sello del peque aparece con su nombre', sealOk, intro.slice(0, 90).replace(/\n/g, ' | '));
  check('Apalpador: el chat habla del Apalpador y de la montaña', /Apalpador/.test(chat) && /monta/i.test(chat), chat.slice(0, 140).replace(/\n/g, ' | '));
  check('Apalpador: nada que delate', !DELATAN.test(chat + intro));
  check('Apalpador: el icono del personaje se ve', (await fetch(BASE + '/icons/characters/apalpador-512.png')).status === 200);
  const land = await fetch(BASE + '/chat-apalpador'); const html = await land.text();
  check('Apalpador: la landing responde con h1 y canonical', land.status === 200 && /gigante que reparte castañas/.test(html) && /rel="canonical" href="[^"]*\/chat-apalpador"/.test(html));
  await b.close();
  const f = results.filter((x) => !x).length; console.log(`\n${results.length - f}/${results.length}`); process.exit(f ? 1 : 0);
})();
