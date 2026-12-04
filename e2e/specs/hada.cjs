// Hada de los dientes (solo inglés): se abre un portal con ella y el peque ve su saludo en inglés.
const { BASE, launch } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };

(async () => {
  const b = await launch();
  const errs = [];
  const parent = await (await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' })).newPage();
  parent.on('pageerror', (e) => errs.push(e.message));
  await parent.goto(BASE + '/en/start', { waitUntil: 'networkidle', timeout: 120000 });
  await parent.getByLabel("Your child's first name").fill('Emma');
  await parent.getByRole('radio', { name: /Tooth Fairy/ }).click();
  await parent.getByRole('checkbox').check();
  await parent.getByRole('button', { name: 'Open the portal' }).click();
  await parent.waitForSelector('text=The portal is open!', { timeout: 30000 });
  check('el portal con el Hada se abre', true);
  check('la pantalla final nombra al Hada', (await parent.locator('body').innerText()).includes('the Tooth Fairy'));
  const childLink = await parent.locator('a:has-text("Send on WhatsApp")').last().getAttribute('href').then((h) => decodeURIComponent(h).match(/https?:\/\/\S+\/r\/\S+/)[0]);
  const child = await (await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' })).newPage();
  child.on('pageerror', (e) => errs.push(e.message));
  await child.goto(BASE + childLink.replace(/^https?:\/\/[^/]+/, ''), { waitUntil: 'networkidle', timeout: 60000 });
  check('peque: la entrada va en inglés', await child.getByRole('button', { name: /Open the Tooth Fairy's message/ }).waitFor({ timeout: 20000 }).then(() => true, () => false));
  await child.getByRole('button', { name: /Open the Tooth Fairy's message/ }).click();
  const text = await child.locator('body').innerText();
  check('peque: saludo en inglés del Hada', /Hello, Emma!/.test(text) && /I'm the Tooth Fairy/.test(text), text.slice(0, 120).replace(/\n/g, ' | '));
  check('peque: nada de «app», «IA» ni «parents»', !/\b(app|AI|parents?)\b/.test(text));
  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`\nRESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close();
  process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
