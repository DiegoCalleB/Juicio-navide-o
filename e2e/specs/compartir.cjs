// Invitar a otra familia por WhatsApp: el botón sale en la zona de los padres y el texto solo cuenta la magia.
const { OUT: S, BASE, launch, ensureChar, pinSetup } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const parent = await ctx.newPage();
  await parent.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await parent.fill('#child', 'Lucía'); await parent.getByRole('checkbox').check();
  await ensureChar(parent); await parent.getByRole('button', { name: /Abrir el portal/ }).click();
  await parent.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const inv = parent.getByRole('link', { name: 'Contárselo por WhatsApp' });
  check('al abrir el portal sale «Contárselo por WhatsApp»', await inv.isVisible());
  const href = decodeURIComponent((await inv.getAttribute('href')) || '');
  check('el enlace lleva ?src=wa para medir', href.includes('/?src=wa'), href.slice(0, 80));
  check('el texto solo cuenta la magia (sin trucos)', !/(padres|escribo|contestas|no es real|app|IA)\b/i.test(href.replace(/lineamagica|\/\?src=wa/g, '')), href);
  const social = parent.getByRole('region', { name: 'Seguirnos en redes' });
  check('sale la invitación a las redes en la zona de los padres', await social.isVisible());
  const enlaces = await social.getByRole('link').evaluateAll((a) => a.map((x) => x.getAttribute('href')));
  check('hay un enlace con icono por cada red configurada (mínimo TikTok)', enlaces.length >= 1 && enlaces.some((h) => /tiktok\.com/.test(h)), enlaces.join(' '));
  check('pide no publicar fotos de los peques', /no publiqu[ée]is fotos/i.test(await social.innerText()));
  await social.screenshot({ path: S + '/redes.png' });
  const paje = (await parent.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  await parent.goto(BASE + paje, { waitUntil: 'networkidle' });
  await pinSetup(parent);
  check('también sale en el panel de los padres (Ajustes)', await parent.getByRole('link', { name: 'Contárselo por WhatsApp' }).isVisible());
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
