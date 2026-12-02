// Los padres pueden borrar un portal cuando quieran (desde la página de la familia y desde el panel); la portada no promete «se borra solo».
const { BASE, launch, ensureChar, familyLinkOf, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch();
  const home = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await home.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  const ventajas = await home.getByRole('list', { name: 'Ventajas' }).innerText();
  check('portada: bajo el botón ya no dice «Se borra solo»', !/se borra solo/i.test(ventajas), ventajas.replace(/\n/g, ' | '));
  check('portada: dice «Bórralo cuando quieras»', /Bórralo cuando quieras/.test(ventajas));

  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  await p.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await p.fill('#child', 'Lucía'); await p.getByRole('checkbox').check();
  await ensureChar(p); await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const child = (await childLinkOf(p)).replace(/^https?:\/\/[^/]+/, '');
  const fam = (await familyLinkOf(p)).replace(/^https?:\/\/[^/]+/, '');
  await p.goto(BASE + fam, { waitUntil: 'networkidle', timeout: 60000 });
  check('familia: cada portal tiene «Borrar este portal»', await p.getByRole('button', { name: 'Borrar este portal' }).first().isVisible());
  await p.getByRole('button', { name: 'Borrar este portal' }).first().click();
  check('familia: pide confirmar antes de borrar', await p.getByRole('alertdialog', { name: 'Confirmar borrado del portal' }).isVisible());
  await p.getByRole('button', { name: 'No', exact: true }).click();
  check('familia: «No» no borra nada', await p.getByRole('button', { name: 'Borrar este portal' }).first().isVisible());
  await p.getByRole('button', { name: 'Borrar este portal' }).first().click();
  await Promise.all([p.waitForLoadState('load'), p.getByRole('button', { name: 'Sí, borrar' }).click()]);
  await p.waitForTimeout(1500);
  const chat = await fetch(BASE + '/api/rooms/' + child.split('/r/')[1] + '/messages');
  check('el portal borrado ya no existe para el peque', chat.status === 404 || chat.status === 400, String(chat.status));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
