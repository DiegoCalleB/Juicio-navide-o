// Foto de perfil propia del personaje: los padres la suben, el peque la ve en su chat; solo los padres pueden cambiarla.
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const { OUT: S, FIX, BASE, launch, ensureChar, childLinkOf, openChild } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  fs.mkdirSync(FIX, { recursive: true });
  const pic = FIX + '/mi-elfo.png';
  execSync(`ffmpeg -loglevel error -y -f lavfi -i testsrc=size=640x420:rate=1 -frames:v 1 ${pic}`);
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const parent = await ctx.newPage();
  await parent.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await parent.fill('#child', 'Lucía'); await parent.getByRole('checkbox').check();
  await ensureChar(parent); await parent.getByRole('button', { name: /Abrir el portal/ }).click();
  await parent.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const pajeHref = await parent.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href');
  const childLink = await childLinkOf(parent);
  const childToken = childLink.split('/r/')[1];
  const parentToken = pajeHref.split('/paje/')[1];
  await parent.goto(BASE + pajeHref.replace(/^https?:\/\/[^/]+/, ''), { waitUntil: 'networkidle' });

  // El editor está en «⚙️ Ajustes» → desplegable «… y el portal»; tras cada recarga vuelve a estar todo cerrado.
  const openAdmin = async (name = /^(Subir|Cambiar) foto$/) => {
    const btn = parent.getByRole('button', { name });
    for (let i = 0; i < 8; i++) {
      if (await btn.isVisible()) return;
      const sum = parent.locator('summary', { hasText: 'y el portal' });
      if (await sum.isVisible()) {
        if (!(await sum.evaluate((el) => el.parentElement.open))) await sum.click();
      } else {
        await parent.getByRole('button', { name: /Ajustes/ }).first().click();
      }
      await parent.waitForTimeout(700);
    }
    await btn.waitFor({ timeout: 5000 });
  };
  await openAdmin();
  check('panel: sin foto propia se ve «Subir foto»', await parent.getByRole('button', { name: 'Subir foto' }).isVisible());
  await Promise.all([
    parent.waitForNavigation({ waitUntil: 'networkidle', timeout: 30000 }),
    parent.getByLabel('Elegir foto de perfil').setInputFiles(pic),
  ]);
  await openAdmin();
  check('panel: tras subirla pasa a «Cambiar foto»', await parent.getByRole('button', { name: 'Cambiar foto' }).isVisible());
  check('panel: la cabecera usa la foto propia', (await parent.locator('header img[src*="/avatar"]').count()) >= 1);

  const child = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await openChild(child, childLink);
  await child.waitForSelector('img[src*="/avatar?v="]', { timeout: 20000 });
  const loaded = await child.waitForFunction(() => { const i = document.querySelector('img[src*="/avatar?v="]'); return !!i && i.complete && i.naturalWidth > 0; }, null, { timeout: 15000 }).then(() => true, () => false);
  check('peque: ve la foto de su elfo en el chat (carga bien)', loaded);
  await child.screenshot({ path: S + '/av1-chat-con-foto.png' });

  const form = () => { const f = new FormData(); f.append('image', new Blob([fs.readFileSync(pic)], { type: 'image/png' }), 'a.png'); return f; };
  const asChild = await fetch(`${BASE}/api/rooms/${childToken}/avatar`, { method: 'POST', body: form() });
  check('el peque no puede cambiarla (404)', asChild.status === 404, String(asChild.status));
  const fakeForm = new FormData(); fakeForm.append('image', new Blob([Buffer.from('no soy una foto')], { type: 'image/webp' }), 'a.webp');
  const fake = await fetch(`${BASE}/api/rooms/${parentToken}/avatar`, { method: 'POST', body: fakeForm });
  check('un archivo que no es imagen se rechaza', fake.status >= 400, String(fake.status));
  const noPeek = await fetch(`${BASE}/api/rooms/${'a'.repeat(43)}/avatar`, { redirect: 'manual' });
  check('un enlace inventado no da la foto', noPeek.status === 404, String(noPeek.status));

  await openAdmin(/^Quitar$/);
  await parent.getByRole('button', { name: 'Quitar', exact: true }).click();
  await parent.waitForLoadState('networkidle');
  await openAdmin(/^Subir foto$/);
  check('panel: «Quitar» vuelve al retrato de siempre', (await parent.locator('header img[src*="/avatar"]').count()) === 0);
  const gone = await fetch(`${BASE}/api/rooms/${childToken}/avatar`, { redirect: 'manual' });
  check('tras quitarla, la foto ya no se sirve', gone.status === 404, String(gone.status));

  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
