// REGLA DE ORO (AGENTS.md): nada de lo que pueda ver un peque delata la magia, y la zona de mayores
// solo se abre pasando la puerta. Esta prueba navega como un niño (sin sesión de adulto).
const { OUT: S, BASE, launch, ensureChar, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };

// Frases que delatan (ampliar si aparecen otras). Se buscan en el texto visible y en los metadatos.
const DELATAN = [
  /contest\w* en secreto/i, /no somos pap/i, /como si fuer[ae]/i, /\bt[úu] (escribes|contestas|respondes)\b/i,
  /los padres (escriben|contestan|hacen|mueven)/i, /escrito por ti/i, /zona secreta/i, /panel de los padres/i,
  /\bpaje\b/i, /inteligencia artificial/i, /\bIA\b/, /voz sintetizada/i, /se te ha olvidado/i, /mover(lo|le) /i,
  /prueba gratis/i, /para mam[aá]s y pap[aá]s/i, /zona de mayores/i, /crear (otra|otro|un|una)\b/i, /un adulto de tu familia/i, /solo (para )?adultos/i, /pase de navidad/i, /\bprecio/i, /\bsin registrarte\b/i, /\bapp\b/i, /cómo se prepara/i,
  // Italiano y francés (portal del peque y personajes): lo que delataría que no es real.
  /non siamo (la )?befana/i, /non siamo babbo/i, /i genitori (scrivono|rispondono|fanno)/i, /scritto da (mamma|papà|un genitore)/i, /intelligenza artificiale/i, /voce sintetica/i, /messaggio programmato/i,
  /nous ne sommes pas (saint|le p[èe]re)/i, /les parents ([ée]crivent|r[ée]pondent|font)/i, /[ée]crit par (maman|papa|un parent)/i, /intelligence artificielle/i, /voix synth[ée]tique/i, /message programm[ée]/i,
];
// Una IP inventada por ejecución: el bloqueo por red no se acumula entre ejecuciones ni afecta a otras pruebas.
const r255 = () => 1 + Math.floor(Math.random() * 250);
const IP = `10.${r255()}.${r255()}.${r255()}`;
const HDR = { 'x-forwarded-for': IP };
// Espera a que React haya «enganchado» el campo (si se escribe antes, el texto se pierde y el botón sigue desactivado).
const hydrated = (page, sel) => page.waitForFunction((q) => { const el = document.querySelector(q); return !!el && Object.keys(el).some((k) => k.startsWith('__reactProps')); }, sel, { timeout: 30000 });
const delata = (txt) => DELATAN.filter((r) => r.test(txt)).map(String);

(async () => {
  // Un portal de verdad, creada por un adulto (para revisar luego lo que ve el niño)
  const adult = await launch();
  const a = await (await adult.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await a.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await a.fill('#child', 'Lucía'); await a.locator('form').getByRole('checkbox').check();
  await ensureChar(a); await a.getByRole('button', { name: /Abrir el portal/ }).click();
  await a.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const childLink = (await childLinkOf(a)).replace(/^https?:\/\/[^/]+/, '');
  const panelLink = (await a.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href')).replace(/^https?:\/\/[^/]+/, '');
  const familyLink = await a.locator('[data-family-link]').first().getAttribute('data-family-link').catch(() => null);
  await adult.close();

  // ── Como un niño: sin sesión de adulto
  const b = await launch([], { adult: false });
  const kid = await (await b.newContext({ viewport: { width: 390, height: 844 }, extraHTTPHeaders: HDR })).newPage();
  const errs = []; kid.on('pageerror', (e) => errs.push(e.message));
  const meta = async () => kid.evaluate(() => [document.title, ...[...document.querySelectorAll('meta[name=description],meta[property^="og:"],meta[name^="twitter:"]')].map((m) => m.getAttribute('content') || '')].join(' | '));

  for (const [name, path] of [['portada', '/'], ['diario de Chispa', '/diario-de-chispa'], ['Polo Norte de Chispa', '/polo-norte']]) {
    await kid.goto(BASE + path, { waitUntil: 'networkidle', timeout: 120000 });
    const txt = (await kid.locator('body').innerText()) + ' | ' + (await meta());
    const bad = delata(txt);
    check(`${name}: ninguna frase que delate la magia`, bad.length === 0, bad.join(', '));
  }
  await kid.goto(BASE + '/', { waitUntil: 'networkidle' });
  await kid.screenshot({ path: S + '/mg1-portada.png' });
  check('portada: lo más vistoso es el diario de Chispa', await kid.getByRole('link', { name: 'Lee el diario del elfo' }).isVisible());
  // Decisión del dueño (2026-11-28): sin pregunta de edad ni puerta. «Mi cuenta» y «Condiciones de uso» son enlaces normales y discretos.
  const cuenta = kid.getByRole('link', { name: /^(Mi cuenta|Condiciones de uso)$/ });
  const sizes = await Promise.all([0, 1].map((i) => cuenta.nth(i).evaluate((el) => parseFloat(getComputedStyle(el).fontSize)).catch(() => 0)));
  check('portada: «Mi cuenta» y «Condiciones de uso» existen, normales y aburridos (12-15 px)', (await cuenta.count()) === 2 && sizes.every((x) => x >= 12 && x <= 15), sizes.join('/'));
  check('portada: ninguna palabra que despierte curiosidad en los enlaces (mamás, papás, mayores, adultos, zona secreta)', (await kid.getByRole('link', { name: /mam[aá]s|pap[aá]s|mayores|adultos|secret/i }).count()) === 0);
  check('portada: el embudo lleva a /crear sin puertas ni preguntas', (await kid.locator('a[href^="/crear"]').count()) >= 1 && (await kid.getByLabel(/Cuántos años tienes/).count()) === 0);


  check('portada: ni precios ni «Mis salas»', (await kid.getByText(/€|Ya tengo portales|Tus portales/).count()) === 0);

  // La pantalla de error del peque: con magia, sin hablar de enlaces, de adultos ni de crear nada
  await kid.goto(BASE + '/r/' + 'A'.repeat(43), { waitUntil: 'networkidle' });
  const perdido = await kid.locator('body').innerText();
  check('enlace del peque que ya no sirve: «Se ha perdido el camino», sin nada que delate', /Se ha perdido el camino/.test(perdido) && !/enlace|adulto|crear|copiado|error/i.test(perdido) && delata(perdido).length === 0, perdido.replace(/\s+/g, ' ').slice(0, 140));

  // El rincón del Polo Norte: contenido para curiosos, sin formularios ni enlaces de mayores
  await kid.goto(BASE + '/', { waitUntil: 'networkidle' });
  check('portada: enlace a los rincones del Polo Norte', (await kid.locator('a[href="/polo-norte"]').count()) >= 1);
  await kid.goto(BASE + '/polo-norte#chistes', { waitUntil: 'networkidle' });
  const q1 = await kid.getByTestId('chiste-pregunta').innerText();
  await kid.getByRole('button', { name: '¿Y qué dice?' }).click();
  check('chiste: se ve la respuesta al pulsar', (await kid.getByTestId('chiste-respuesta').innerText()).length > 3);
  await kid.getByRole('button', { name: 'Otro chiste' }).click();
  check('«Otro chiste» enseña un chiste distinto', (await kid.getByTestId('chiste-pregunta').innerText()) !== q1);
  const det = kid.locator('#adivinanzas details').first();
  await det.locator('summary').click();
  check('adivinanzas: la respuesta aparece al pulsar', await det.locator('p').isVisible());
  check('hay 8 renos y 6 sitios en el mapa', (await kid.locator('#renos li').count()) === 8 && (await kid.locator('#mapa details').count()) === 6);
  check('el rincón no tiene formularios ni enlaces de mayores', (await kid.locator('form, input, textarea, a[href*="mayores"], a[href*="crear"]').count()) === 0);

  // El portal del niño, su manifiesto, robots, sitemap y manifiesto general
  await kid.goto(BASE + childLink, { waitUntil: 'networkidle' });
  const room = (await kid.locator('body').innerText()) + ' | ' + (await meta());
  check('sala del niño: ninguna frase que delate la magia', delata(room).length === 0, delata(room).join(', '));
  for (const [name, path] of [['manifiesto general', '/manifest.webmanifest'], ['manifiesto del portal', childLink + '/manifest.webmanifest'], ['robots.txt', '/robots.txt'], ['sitemap', '/sitemap.xml']]) {
    const t = await (await fetch(BASE + path)).text();
    const bad = delata(t.replace(/"categories":\[[^\]]*\]/, ''));
    check(`${name}: ninguna frase que delate la magia`, bad.length === 0, bad.join(', '));
  }
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  check('sitemap: solo el mundo mágico y las landings de SEO (sin crear, precios…)', !/crear|precios|mayores|privacidad|terminos/.test(sm));

  // ── Sin puerta (decisión del dueño): la zona de mayores se abre, pero nunca se indexa
  // /guia e /ideas-elfo son indexables desde el 6-dic y el 4-dic (app/guia/page.tsx, AGENTS.md): se comprueba aparte.
  const adultPaths = ['/crear', '/precios', '/prueba', '/privacidad', '/terminos', '/mayores', panelLink];
  let openOk = true; const bad2 = [];
  for (const p of adultPaths) {
    const r = await fetch(BASE + p, { headers: HDR, redirect: 'manual' });
    const robots = r.headers.get('x-robots-tag') ?? '';
    if (r.status !== 200 || !/noindex/.test(robots + (await r.text()).slice(0, 4000))) { openOk = false; bad2.push(`${p}:${r.status}`); }
  }
  check('la zona de mayores se abre sin puerta y no se indexa (noindex)', openOk, bad2.join(', '));
  const indexable = ['/guia', '/ideas-elfo'];
  let idxOk = true; const bad3 = [];
  for (const p of indexable) {
    const r = await fetch(BASE + p, { headers: HDR, redirect: 'manual' });
    if (r.status !== 200 || /noindex/.test(r.headers.get('x-robots-tag') ?? '')) { idxOk = false; bad3.push(`${p}:${r.status}`); }
  }
  check('/guia e /ideas-elfo se abren y se indexan (decisión del dueño)', idxOk, bad3.join(', '));
  const age = await fetch(BASE + '/mayores', { headers: HDR });
  check('/mayores no pregunta la edad', !/Cuántos años tienes/.test(await age.text()));

  // CSRF: una web ajena no puede hacer que el navegador de un visitante cambie datos
  const other = (await b.newContext({ extraHTTPHeaders: HDR })).request;
  const ev = { ev: 'cta_crear', d: 'arriba' };
  const evil = await other.post(BASE + '/api/evento', { data: ev, headers: { origin: 'https://sitio-ajeno.example' } });
  check('CSRF: una petición que cambia datos desde otro origen se rechaza (403)', evil.status() === 403);
  const evil2 = await other.post(BASE + '/api/evento', { data: ev, headers: { 'sec-fetch-site': 'cross-site' } });
  check('CSRF: «Sec-Fetch-Site: cross-site» también se rechaza', evil2.status() === 403);
  const okSame = await other.post(BASE + '/api/evento', { data: ev, headers: { origin: BASE, 'sec-fetch-site': 'same-origin' } });
  check('CSRF: desde nuestra propia web, la misma petición funciona', okSame.status() === 200);


  check('sin errores de página', errs.length === 0, errs.slice(0, 2).join(' | '));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message, (e.stack || '').split('\n').slice(0, 8).join(' / ')); process.exit(2); });
