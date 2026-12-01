// Olentzero (castellano o euskera) y el Tió de Nadal (castellano o catalán): el peque lo ve en su lengua y sin nada que delate.
const { BASE, launch, nextStep, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const DELATAN = /\b(IA|app|aplicaci[oó]n|padres|paje|sint[eé]tic|programad)\b/i;

async function crear(b, { label, idioma }) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Lucía'); await p.getByRole('checkbox').check();
  await nextStep(p);
  await p.locator('label', { hasText: label }).first().click();
  if (idioma) await p.getByRole('radio', { name: idioma }).click();
  await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const paje = (await p.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  const child = (await childLinkOf(p)).replace(/^https?:\/\/[^/]+/, '');
  return { ctx, p, paje, child };
}

async function peque(b, child, seal) {
  const kid = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await kid.goto(BASE + child, { waitUntil: 'networkidle', timeout: 120000 });
  const btn = kid.getByRole('button', { name: seal });
  const sealOk = await btn.waitFor({ timeout: 20000 }).then(() => true, () => false);
  const intro = (await kid.locator('body').innerText());
  await btn.click({ timeout: 15000 }).catch(() => {});
  await kid.waitForTimeout(1200);
  return { kid, intro, sealOk, chat: await kid.locator('body').innerText() };
}

(async () => {
  const b = await launch();

  // Olentzero en euskera
  let r = await crear(b, { label: 'Olentzero', idioma: 'Euskera' });
  let k = await peque(b, r.child, /Ireki Olentzeroren mezua/);
  check('Olentzero euskera: el sello habla en euskera', k.sealOk, k.intro.slice(0, 80));
  check('Olentzero euskera: el chat está en euskera', /lerro magikoa|Kaixo|Idatzi Olentzerori/i.test(k.chat), k.chat.slice(0, 160).replace(/\n/g, ' | '));
  check('Olentzero euskera: sin castellano en lo que ve el peque', !/Escribe a|Línea mágica|Toca para|Abrir mensaje/.test(k.chat + k.intro) && (await k.kid.getByPlaceholder(/Idatzi Olentzerori/).count()) === 1);
  check('Olentzero euskera: nada que delate', !DELATAN.test(k.chat + k.intro));
  const pj = await r.ctx.newPage();
  await pj.goto(BASE + r.paje, { waitUntil: 'networkidle', timeout: 120000 });
  const panel = await pj.locator('body').innerText();
  check('Olentzero: el panel de los padres sigue en español', /Panel de los padres|Contestas como/.test(panel));
  check('Olentzero euskera: el icono del personaje se ve', (await fetch(BASE + '/icons/characters/olentzero-512.png')).status === 200);

  // Olentzero en castellano
  r = await crear(b, { label: 'Olentzero', idioma: 'Castellano' });
  k = await peque(b, r.child, /Abrir mensaje de Olentzero/);
  check('Olentzero castellano: sello y chat en castellano', k.sealOk && /Línea mágica con el monte/.test(k.chat), k.chat.slice(0, 120).replace(/\n/g, ' | '));

  // Tió en catalán
  r = await crear(b, { label: 'El Tió de Nadal', idioma: 'Català' }).catch(() => crear(b, { label: 'Tió de Nadal', idioma: 'Català' }));
  k = await peque(b, r.child, /Obre el missatge del Tió de Nadal/);
  check('Tió català: el sello habla en catalán', k.sealOk, k.intro.slice(0, 80));
  check('Tió català: el chat está en catalán', /Línia màgica|Hola, Lucía|Escriu al Tió/i.test(k.chat), k.chat.slice(0, 160).replace(/\n/g, ' | '));
  check('Tió català: sin castellano en lo que ve el peque', !/Escribe a|Línea mágica|Toca para|Abrir mensaje/.test(k.chat + k.intro));
  check('Tió català: nada que delate', !DELATAN.test(k.chat + k.intro));
  await k.kid.screenshot({ path: process.env.SHOT_DIR ? process.env.SHOT_DIR + '/tio-ca.png' : '/tmp/tio-ca.png' });

  // Tió en castellano
  r = await crear(b, { label: 'Tió de Nadal', idioma: 'Castellano' });
  k = await peque(b, r.child, /Abrir mensaje del Tió de Nadal/);
  check('Tió castellano: sello y chat en castellano', k.sealOk && /Línea mágica con la casa del Tió/.test(k.chat), k.chat.slice(0, 120).replace(/\n/g, ' | '));

  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
