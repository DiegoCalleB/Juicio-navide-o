// Inglés: portada, creación, panel de los padres y chat del peque, todo en inglés y sin voces de IA.
const { OUT: S, BASE, launch } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const SPANISH = /Escr[ií]beme|¡Hola|L[ií]nea m[aá]gica con|Toca para abrir|Abrir mensaje|escribiendo…|Cancelar|Enviar una foto|Gracias/;
(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const parent = await ctx.newPage();
  await parent.goto(BASE + '/en', { waitUntil: 'networkidle', timeout: 120000 });
  check('portada /en en inglés', (await parent.locator('h1').first().innerText()).includes('mischievous elf'));
  check('la portada no usa el truco (sin «parents write» en el titular)', !/parents? (write|reply)/i.test(await parent.locator('h1').first().innerText()));
  for (const [path, word] of [['/en/privacy', 'Privacy'], ['/en/terms', 'Terms of use']]) {
    await parent.goto(BASE + path, { waitUntil: 'networkidle' });
    check(`${path} se abre en inglés`, (await parent.locator('h1').innerText()).includes(word));
  }
  await parent.goto(BASE + '/en/start', { waitUntil: 'networkidle' });
  await parent.getByLabel("Your child's first name").fill('Lucy');
  await parent.getByRole('radio', { name: /Santa Claus/ }).click();
  await parent.getByRole('button', { name: 'Open the portal' }).click();
  check('sin consentimiento no se abre', await parent.locator('form [role=alert]').isVisible());
  await parent.getByRole('checkbox').check();
  await parent.getByRole('button', { name: 'Open the portal' }).click();
  await parent.waitForSelector('text=The portal is open!', { timeout: 30000 });
  const panelHref = await parent.getByRole('link', { name: "Open my parents' panel" }).getAttribute('href');
  const childLink = await parent.locator('a:has-text("Send on WhatsApp")').last().getAttribute('href').then((h) => decodeURIComponent(h).match(/https?:\/\/\S+\/r\/\S+/)[0]);
  const childPath = childLink.replace(/^https?:\/\/[^/]+/, '');
  await parent.goto(BASE + panelHref, { waitUntil: 'networkidle' });
  check('panel de los padres en inglés', await parent.getByText("Parents' panel").first().isVisible());
  check('el panel no ofrece voz generada', (await parent.getByText(/voice|Voice/).count()) === 0 || !(await parent.getByRole('button', { name: /with .*voice|Con voz/i }).count()));

  const child = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await child.goto(BASE + childPath, { waitUntil: 'networkidle' });
  const seal = child.getByRole('button', { name: /Open Santa's message/ });
  check('peque: la entrada va en inglés («Open Santa\'s message»)', await seal.waitFor({ timeout: 20000 }).then(() => true, () => false));
  await seal.click().catch(() => {});
  await child.waitForTimeout(2500);
  const text1 = await child.locator('body').innerText();
  check('peque: saludo en inglés', /Hello, Lucy!/.test(text1) && /I'm Santa Claus/.test(text1), text1.slice(0, 120).replace(/\n/g, ' | '));
  check('peque: ningún texto en español', !SPANISH.test(text1), (text1.match(SPANISH) || [''])[0]);
  await parent.fill('#reply-en', 'Ho, ho, ho! Hello Lucy, how are you?');
  await parent.getByRole('button', { name: 'Send', exact: true }).click();
  await child.waitForSelector('text=how are you?', { timeout: 20000 });
  check('peque: recibe el mensaje de Santa', true);
  await child.fill('#royal-draft', 'Hi Santa! I was good!'); await child.keyboard.press('Enter');
  await parent.waitForSelector('text=I was good!', { timeout: 20000 });
  check('padres: ven la respuesta del peque', true);
  await child.screenshot({ path: S + '/en1-peque.png' });
  await parent.screenshot({ path: S + '/en2-panel.png' });
  const text2 = await child.locator('body').innerText();
  check('peque: sigue sin español tras hablar', !SPANISH.test(text2), (text2.match(SPANISH) || [''])[0]);
  const vo = await fetch(`${BASE}/api/rooms/${childPath.split('/r/')[1]}/greeting`).then((r) => r.json()).catch(() => ({}));
  check('el saludo hablado está apagado en inglés', !(vo.data && vo.data.speak), JSON.stringify(vo).slice(0, 80));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
