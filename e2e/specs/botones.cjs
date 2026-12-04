// Métricas de botones y de origen: el origen de la visita llega hasta el portal creado, y cada botón importante cuenta.
const { BASE, launch, ensureChar } = require('../_lib.cjs');
const results = [];
const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const TOKEN = process.env.METRICS_TOKEN || 'clave-de-pruebas-1234';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const b = await launch();
  const get = (path, headers = {}) => fetch(BASE + path, { headers });
  // Calienta rutas (el servidor de pruebas compila cada una la primera vez y reinicia los contadores en memoria)
  await get('/'); await get('/crear'); await get('/diario-de-chispa'); await get('/metricas');
  await fetch(BASE + '/api/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });

  // 1. Origen por enlace propio: /?src=ig → botón «Abre el portal» → /crear?src=ig → portal creado
  const c = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await c.newPage();
  await p.goto(BASE + '/?src=ig', { waitUntil: 'networkidle', timeout: 120000 });
  const hero = p.getByRole('link', { name: 'Abre el portal de tu peque' });
  check('el botón de arriba lleva el origen (/crear?src=ig)', (await hero.getAttribute('href')) === '/crear?src=ig');
  await hero.click();
  await p.waitForURL(/\/crear\?src=ig/, { timeout: 30000 });
  await p.waitForSelector('#child', { timeout: 30000 });
  await p.fill('#child', 'Valentina'); await p.locator('form').getByRole('checkbox').check();
  await ensureChar(p); await p.getByRole('button', { name: /Abrir el portal/ }).click();
  await p.waitForSelector('text=El portal está abierto', { timeout: 30000 });

  // 2. El botón de abajo y los iconos de redes
  const q = await c.newPage();
  await q.goto(BASE + '/?src=ig', { waitUntil: 'networkidle', timeout: 120000 });
  await q.getByRole('link', { name: 'Crear el portal de mi peque' }).click();
  await q.waitForURL(/\/crear/, { timeout: 30000 });
  const r = await c.newPage();
  await r.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  for (const net of ['TikTok', 'Facebook', 'YouTube']) {
    const icon = r.getByRole('link', { name: new RegExp(`Línea Mágica en ${net}`) });
    if (await icon.count()) {
      const popup = c.waitForEvent('page', { timeout: 4000 }).catch(() => null);
      await icon.first().click();
      const pop = await popup; if (pop) await pop.close().catch(() => {});
    }
  }
  // 3. Compartir el diario y cambiar de idioma
  const d = await c.newPage();
  await d.goto(BASE + '/diario-de-chispa', { waitUntil: 'networkidle', timeout: 120000 });
  await d.getByRole('button', { name: /Copiar enlace/ }).first().click();
  await d.waitForTimeout(500);
  await r.getByRole('radio', { name: /English/i }).first().click().catch(() => {});
  await r.waitForTimeout(1500);

  // 4. Otros orígenes: compartir por WhatsApp (utm), navegación interna y red social por «referer»
  const v = await b.newContext();
  const vp = await v.newPage();
  await vp.goto(BASE + '/?utm_source=whatsapp', { waitUntil: 'networkidle', timeout: 120000 });
  await vp.goto(BASE + '/', { waitUntil: 'networkidle', referer: BASE + '/diario-de-chispa' });
  const w = await b.newContext();
  const wp = await w.newPage();
  await wp.goto(BASE + '/', { waitUntil: 'networkidle', referer: 'https://l.instagram.com/' });
  await wait(1500);

  // 4b. Contador público de familias: arranca desde un punto de partida y sube con cada familia nueva
  const hp = await b.newPage();
  await hp.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  check('portada: enseña «Más de N familias ya han abierto su portal mágico»', await hp.getByText(/Más de \d+ familias ya han abierto su portal mágico/).isVisible());
  check('portada: sigue enseñando el contador de portales (para no romper lo anterior)', await hp.getByText(/Ya hay más de \d+ portales mágicos abiertos/).isVisible());

  // 4b. Visita desde un iPhone italiano con país y ciudad por cabecera (como la daría una CDN)
  const mc = await b.newContext({ viewport: { width: 390, height: 844 }, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1', locale: 'it-IT', extraHTTPHeaders: { 'cf-ipcountry': 'IT', 'cf-ipcity': 'Rom%C3%A8', 'accept-language': 'it-IT,it;q=0.9' } });
  const mp = await mc.newPage();
  await mp.goto(BASE + '/?src=google', { waitUntil: 'networkidle', timeout: 120000 });
  await wait(1500);

  // 5. El dueño lee el panel
  const o = await b.newContext({ viewport: { width: 900, height: 1200 } });
  const login = await o.request.post(BASE + '/api/metricas/entrar', { data: { token: TOKEN } });
  check('el dueño entra al panel', login.ok());
  const op = await o.newPage();
  await op.goto(BASE + '/metricas?dias=7', { waitUntil: 'networkidle', timeout: 120000 });
  const body = await op.locator('body').innerText();
  const section = (title) => { const i = body.indexOf(title); return i < 0 ? '' : body.slice(i, i + 1800); };
  const origen = section('Del origen al portal');
  const botones = section('Botones');
  const rowOf = (txt, name) => (txt.split('\n').find((l) => l.startsWith(name)) ?? '');
  const nums = (l) => (l.match(/\d+/g) ?? []).map(Number);

  const ig = rowOf(origen, 'Instagram');
  check('origen: el portal creado se atribuye a Instagram (el origen llega hasta el final)', nums(ig).length >= 3 && nums(ig)[2] >= 1, ig.replace(/\s+/g, ' '));
  check('origen: el enlace de compartir por WhatsApp se atribuye a WhatsApp', /WhatsApp/.test(origen), rowOf(origen, 'WhatsApp').replace(/\s+/g, ' '));
  check('origen: navegar dentro de la web NO se cuenta como «otra web»', !/Otra web/.test(origen) && /Dentro de la web/.test(origen));
  check('botones: el de arriba y el de «Así de fácil» cuentan', /El de arriba\s+\d+/.test(botones) && /El de «Así de fácil»\s+\d+/.test(botones), botones.slice(0, 160).replace(/\s+/g, ' '));
  check('botones: las redes cuentan (al menos una)', /(TikTok|Facebook|YouTube|Instagram)\s+[1-9]/.test(section('Iconos de redes')), section('Iconos de redes').slice(0, 140).replace(/\s+/g, ' '));
  check('botones: copiar el enlace del diario cuenta', /Copiar enlace\s+[1-9]/.test(section('Compartir el diario')));
  check('familia nueva: el portal creado sin enlace de familia suma una familia', /Familias nuevas[^\n]*\s+[1-9]/.test(body), (body.match(/Familias nuevas[^\n]*\n?\s*\d+/) ?? [''])[0].replace(/\s+/g, ' '));
  const quien = section('Quién entra');
  check('quién entra: cuenta el móvil, iPhone, Safari e italiano', /Móvil\s+[1-9]/.test(quien) && /iPhone \/ iPad\s+[1-9]/.test(quien) && /Safari\s+[1-9]/.test(quien) && /Italiano\s+[1-9]/.test(quien), quien.slice(0, 200).replace(/\s+/g, ' '));
  check('quién entra: país (IT) y ciudad (rome) cuando el hosting los manda', /IT\s+[1-9]/.test(quien) && /rome\s+[1-9]/.test(quien), quien.slice(0, 600).replace(/\s+/g, ' '));
  check('el panel no enseña ningún dato del niño', !body.includes('Valentina'));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message, (e.stack || '').split('\n').slice(0, 6).join(' / ')); process.exit(2); });
