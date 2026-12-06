// SEO técnico: lo que ve Google SIN ejecutar JS (HTML inicial por fetch) en la portada, las landings por personaje y los idiomas.
const { BASE } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const get = async (p, headers = {}) => { const r = await fetch(BASE + p, { headers, redirect: 'manual' }); return { r, html: await r.text() }; };
const ld = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1].replace(/\\u003c/g, '<')));
const types = (html) => ld(html).flatMap((j) => (j['@graph'] ?? [j]).map((n) => n['@type']));
const LANDINGS = ['/chat-papa-noel', '/chat-reyes-magos', '/chat-rey-melchor', '/chat-rey-gaspar', '/chat-rey-baltasar', '/chat-ratoncito-perez', '/chat-elfo-navidad', '/chat-olentzero', '/chat-tio-de-nadal', '/chat-apalpador'];
const ROBOTS_NOINDEX = /<meta name="robots" content="[^"]*noindex/;

(async () => {
  for (const p of ['/', ...LANDINGS, '/en', '/it', '/fr', '/it/befana', '/fr/saint-nicolas', '/ca/xat-tio-de-nadal', '/eu/olentzero-txata']) {
    const { r, html } = await get(p);
    check(`${p}: 200`, r.status === 200, String(r.status));
    check(`${p}: un único <h1> en el HTML inicial`, (html.match(/<h1[ >]/g) ?? []).length === 1);
    check(`${p}: <title> presente`, /<title>[^<]{10,}<\/title>/.test(html));
    check(`${p}: meta description`, /<meta name="description" content="[^"]{50,}/.test(html));
    check(`${p}: canonical absoluto`, new RegExp(`<link rel="canonical" href="https?://[^"]+${p === '/' ? '' : p}"`).test(html));
    check(`${p}: Open Graph (title, url, image)`, ['og:title', 'og:url', 'og:image'].every((k) => html.includes(`property="${k}"`)));
    check(`${p}: indexable (sin noindex)`, !ROBOTS_NOINDEX.test(html) && !/x-robots/i.test([...r.headers.keys()].join()));
  }
  // Landings: contenido SEO y JSON-LD en el HTML, sin JS
  for (const p of LANDINGS) {
    const { html } = await get(p);
    const t = types(html);
    check(`${p}: JSON-LD FAQPage + BreadcrumbList válido`, t.includes('FAQPage') && t.includes('BreadcrumbList'), t.join());
    const faqs = ld(html).flatMap((j) => (j['@graph'] ?? [j]).filter((n) => n['@type'] === 'FAQPage')).flatMap((n) => n.mainEntity.map((q) => q.name));
    check(`${p}: cada pregunta del JSON-LD está visible en la página`, faqs.length >= 5 && faqs.every((q) => html.includes(q.replace(/'/g, '&#x27;').replace(/"/g, '&quot;')) || html.includes(q)), `${faqs.length} preguntas`);
    check(`${p}: bloque «Cómo funciona en 3 pasos» y «Ideas de mensajes mágicos»`, html.includes('Cómo funciona en 3 pasos') && html.includes('Ideas de mensajes mágicos'));
    check(`${p}: botón de crear portal con el origen (?src=)`, /href="\/crear\?personaje=[a-z_]+&amp;src=[a-z-]+"/.test(html));
    check(`${p}: enlaza a las otras landings`, LANDINGS.filter((x) => x !== p).every((x) => html.includes(`href="${x}"`)));
  }
  // Páginas de cartas (colas largas): textos para copiar, en el HTML inicial y en el sitemap
  const smAll = (await get('/sitemap.xml')).html;
  const llmsAll = (await get('/llms.txt')).html;
  for (const p of ['/carta-ratoncito-perez', '/carta-elfo-travieso', '/carta-papa-noel', '/carta-reyes-magos', '/carta-olentzero', '/carta-tio-de-nadal', '/carta-apalpador']) {
    const { r, html } = await get(p);
    check(`${p}: 200, un único <h1>, canonical, indexable`, r.status === 200 && (html.match(/<h1[ >]/g) ?? []).length === 1 && html.includes(`rel="canonical" href="`) && html.includes(p + '"') && !ROBOTS_NOINDEX.test(html));
    check(`${p}: JSON-LD FAQPage + BreadcrumbList`, ['FAQPage', 'BreadcrumbList'].every((x) => types(html).includes(x)));
    check(`${p}: al menos 5 cartas para copiar con [Nombre]`, (html.match(/\[Nombre\]/g) ?? []).length >= 5 && html.includes('Cartas') && html.includes('para copiar'));
    check(`${p}: en el sitemap y en llms.txt`, smAll.includes(`${p}</loc>`) && llmsAll.includes(`(${p})`));
  }
  // Guías informativas (nombres del elfo, renos, cuento del Ratoncito, historia de los Reyes)
  for (const [p, needle] of [['/nombres-elfo-travieso', 'Jengibre'], ['/renos-de-papa-noel', 'Rudolph'], ['/cuento-ratoncito-perez', 'Luis Coloma'], ['/historia-reyes-magos', 'Melchor'], ['/como-escribir-carta-reyes-magos', 'Queridos Reyes Magos'], ['/como-escribir-carta-papa-noel', 'Querido Papá Noel']]) {
    const { r, html } = await get(p);
    check(`${p}: 200, un único <h1>, canonical, indexable, Article + FAQPage + BreadcrumbList`, r.status === 200 && (html.match(/<h1[ >]/g) ?? []).length === 1 && html.includes(p + '"') && !ROBOTS_NOINDEX.test(html) && !/noindex/i.test(r.headers.get('x-robots-tag') ?? '') && ['Article', 'FAQPage', 'BreadcrumbList'].every((x) => types(html).includes(x)));
    check(`${p}: contenido en el HTML inicial, en el sitemap y en llms.txt`, html.includes(needle) && smAll.includes(`${p}</loc>`) && llmsAll.includes(`(${p})`));
  }
  check('/nombres-elfo-travieso: al menos 60 nombres', ((await get('/nombres-elfo-travieso')).html.match(/rounded-full border border-\[#f6d77a\]\/40/g) ?? []).length >= 60);
  const rec = await get('/recursos');
  const recLinks = ['/ideas-elfo', '/carta-papa-noel', '/carta-reyes-magos', '/carta-elfo-travieso', '/carta-ratoncito-perez', '/nombres-elfo-travieso', '/renos-de-papa-noel', '/cuento-ratoncito-perez', '/historia-reyes-magos', '/como-escribir-carta-papa-noel', '/como-escribir-carta-reyes-magos', '/carta-olentzero', '/carta-tio-de-nadal', '/carta-apalpador', '/guia'];
  check('/recursos: indexable, CollectionPage + ItemList, enlaza a todas las cartas y guías, en sitemap y llms.txt', rec.r.status === 200 && !ROBOTS_NOINDEX.test(rec.html) && !/noindex/i.test(rec.r.headers.get('x-robots-tag') ?? '') && types(rec.html).includes('CollectionPage') && recLinks.every((x) => rec.html.includes(`href="${x}"`)) && smAll.includes('/recursos</loc>') && llmsAll.includes('(/recursos)'));
  check('portada y guías enlazan a /recursos', (await get('/')).html.includes('href="/recursos"') && (await get('/nombres-elfo-travieso')).html.includes('href="/recursos"'));
  // Las 24 noches del elfo: en el sitemap, con título de búsqueda y enlazadas desde la portada, el diario y entre sí
  // hreflang entre equivalentes (reciprocidad) y caché de imágenes
  const grupos = [['/chat-papa-noel', '/en/santa-claus', '/it/babbo-natale', '/fr/pere-noel'], ['/chat-elfo-navidad', '/en/elf', '/it/elfo', '/fr/lutin'], ['/chat-ratoncito-perez', '/en/tooth-fairy']];
  const hl = async (p) => [...(await get(p)).html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => m[2].replace(/^https?:\/\/[^/]+/, ''));
  const recip = await Promise.all(grupos.flatMap((g) => g.map(async (p) => { const h = await hl(p); return g.every((q) => h.includes(q)); })));
  check('hreflang recíproco entre equivalentes (Papá Noel, elfo, Ratoncito/Tooth Fairy en es/en/it/fr)', recip.every(Boolean), recip.join());
  const imgH = (await fetch(BASE + '/elfo/trastadas/1.jpg')).headers.get('cache-control') ?? '';
  const guiaH = (await get('/guia')).r.headers.get('cache-control') ?? '';
  check('imágenes estáticas con caché de 7 días y la página /guia sin ella', /max-age=604800/.test(imgH) && !/max-age=604800/.test(guiaH), `${imgH} | ${guiaH}`);
  check('sitemap: las 24 noches llevan su imagen (image:image)', (smAll.match(/<image:loc>[^<]+<\/image:loc>/g) ?? []).length >= 24);
  check('sitemap: las 24 noches del elfo (/ideas-elfo/1 … /24)', Array.from({ length: 24 }, (_, i) => i + 1).every((n) => smAll.includes(`/ideas-elfo/${n}</loc>`)));
  const n4 = await get('/ideas-elfo/4');
  for (const q of ['/ideas-elfo', '/ideas-elfo/sin-tiempo', '/ideas-elfo/1', '/ideas-elfo/4', '/ideas-elfo/24']) {
    const { r } = await get(q);
    check(`${q}: sin cabecera X-Robots-Tag noindex (está en el sitemap)`, r.status === 200 && !/noindex/i.test(r.headers.get('x-robots-tag') ?? ''), r.headers.get('x-robots-tag') ?? '');
  }
  check('/ideas-elfo/4/imagen: la ficha de imagen sigue en noindex', /noindex/i.test((await get('/ideas-elfo/4/imagen')).r.headers.get('x-robots-tag') ?? ''));
  check('zona de mayores sigue en noindex por cabecera (/precios, /crear)', (await Promise.all(['/precios', '/crear'].map((q) => get(q)))).every(({ r }) => /noindex/i.test(r.headers.get('x-robots-tag') ?? '')));
  const guia = await get('/guia');
  check('/guia: indexable (sin noindex), canonical, HowTo + FAQPage, en sitemap y llms.txt', guia.r.status === 200 && !/noindex/i.test(guia.r.headers.get('x-robots-tag') ?? '') && !ROBOTS_NOINDEX.test(guia.html) && guia.html.includes('/guia"') && ['HowTo', 'FAQPage'].every((x) => types(guia.html).includes(x)) && smAll.includes('/guia</loc>') && llmsAll.includes('(/guia)'));
  const idx = await get('/ideas-elfo');
  check('/ideas-elfo: bloques «Ideas de elfo travieso por tipo» (papel higiénico, peluches…)', idx.html.includes('Ideas de elfo travieso por tipo') && idx.html.includes('con papel higiénico') && idx.html.includes('con peluches'));
  check('/ideas-elfo/4: JSON-LD Article + HowTo + FAQPage + BreadcrumbList y preguntas visibles', ['Article', 'HowTo', 'FAQPage', 'BreadcrumbList'].every((x) => types(n4.html).includes(x)) && n4.html.includes('Preguntas sobre esta trastada') && n4.html.includes('dateModified'));
  const gImg = (await get('/nombres-elfo-travieso')).html.match(/"image":"https?:\/\/[^"]+(\/nombres-elfo-travieso\/opengraph-image)"/);
  const lrg = await Promise.all(['/', '/ideas-elfo/4', '/nombres-elfo-travieso', '/chat-papa-noel'].map(async (q) => /<meta name="robots" content="[^"]*max-image-preview:large/.test((await get(q)).html)));
  check('páginas públicas con max-image-preview:large (imágenes grandes en resultados y Discover)', lrg.every(Boolean), lrg.join());
  // Invariante real: cada ruta privada sigue con noindex (cabecera X-Robots-Tag o meta), con o sin la directiva pública.
  const privs = ['/precios', '/crear', '/contacto', '/privacidad', '/terminos', '/mayores', '/prueba'];
  const prv = await Promise.all(privs.map(async (q) => { const r = await fetch(BASE + q, { redirect: 'manual' }); const h = await r.text(); return /noindex/i.test(r.headers.get('x-robots-tag') ?? '') || /<meta name="robots" content="[^"]*noindex/.test(h); }));
  check('todas las rutas privadas siguen con noindex (cabecera o meta)', prv.every(Boolean), prv.join());
  check('guía: Article con imagen que carga (image/png)', !!gImg && /image\/png/.test((await fetch(BASE + gImg[1])).headers.get('content-type') ?? ''), gImg ? gImg[1] : 'sin image');
  check('guía con fecha visible «Actualizado el» y dateModified', (await get('/nombres-elfo-travieso')).html.includes('Actualizado el') && (await get('/nombres-elfo-travieso')).html.includes('dateModified'));
  check('/ideas-elfo/4: título «Idea de elfo travieso: …», indexable y canonical', /<title>Idea de elfo travieso: [^<]+<\/title>/.test(n4.html) && !ROBOTS_NOINDEX.test(n4.html) && n4.html.includes('/ideas-elfo/4"'));
  check('/ideas-elfo/4: bloque «Más ideas de elfo travieso» con enlaces internos', n4.html.includes('Más ideas de elfo travieso') && n4.html.includes('href="/carta-elfo-travieso"') && n4.html.includes('href="/ideas-elfo"'));
  const homeP = await get('/');
  check('portada y diario enlazan a /ideas-elfo y a noches concretas', homeP.html.includes('href="/ideas-elfo"') && homeP.html.includes('href="/carta-elfo-travieso"') && (await get('/diario-de-chispa')).html.includes('href="/ideas-elfo/4"'));
  const pares = [['/chat-ratoncito-perez', '/carta-ratoncito-perez'], ['/chat-elfo-navidad', '/carta-elfo-travieso'], ['/chat-papa-noel', '/carta-papa-noel'], ['/chat-reyes-magos', '/carta-reyes-magos']];
  const enlaces = await Promise.all(pares.map(async ([a, b]) => (await get(a)).html.includes(`href="${b}"`)));
  check('las landings de chat enlazan a sus cartas (ratoncito, elfo, Papá Noel, Reyes)', enlaces.every(Boolean), enlaces.join());
  // Migas de pan y marcado de ca/eu: sin enlaces a /ca ni /eu (no existen)
  for (const p of ['/ca/xat-tio-de-nadal', '/eu/olentzero-txata']) {
    const { html } = await get(p);
    check(`${p}: sin enlaces a /ca ni /eu (404)`, !/href="\/(ca|eu)"/.test(html) && !/"item":"https?:\/\/[^"]+\/(ca|eu)"/.test(html));
  }
  for (const [p, lang, ctaStart] of [['/it/befana', 'it', '/it/start'], ['/fr/saint-nicolas', 'fr', '/fr/start'], ['/ca/xat-tio-de-nadal', 'ca', '/crear?personaje=tio_nadal'], ['/eu/olentzero-txata', 'eu', '/crear?personaje=olentzero']]) {
    const { html } = await get(p);
    const t = types(html);
    check(`${p}: html lang="${lang}" y FAQPage inLanguage`, html.includes(`<html lang="${lang}"`) && t.includes('FAQPage') && html.includes(`"inLanguage":"${lang}"`));
    check(`${p}: botón al flujo de su idioma`, html.includes(`href="${ctaStart}`));
  }
  for (const [p, lang] of [['/en', 'en'], ['/it', 'it'], ['/fr', 'fr']]) check(`${p}: <html lang="${lang}"> para el rastreador`, (await get(p, { 'accept-language': 'es-ES' })).html.includes(`<html lang="${lang}"`));
  const home = await get('/');
  check('/: etiqueta de verificación de Bing (msvalidate.01) dentro de <head>, antes de <body>', (() => { const i = home.html.indexOf('name="msvalidate.01" content="A1FD2E6E6E05C39A8764BE3D09F1E9BB"'); return i > 0 && i < home.html.indexOf('<body'); })());
  check('/: JSON-LD WebApplication (EntertainmentApplication) + Organization + WebSite', ['WebApplication', 'Organization', 'WebSite'].every((x) => types(home.html).includes(x)) && home.html.includes('EntertainmentApplication'));
  check('/: enlaza a todas las landings (en el HTML)', LANDINGS.every((x) => home.html.includes(`href="${x}"`)));
  const en = await get('/en');
  check('/en: título sin la marca duplicada', !/<title>[^<]*Línea Mágica[^<]*Línea Mágica/.test(en.html));
  for (const p of ['/it', '/fr']) check(`${p}: hreflang x-default`, (await get(p)).html.includes('hrefLang="x-default"'));

  // robots, sitemap y llms.txt
  const robots = (await get('/robots.txt')).html;
  check('robots.txt: permite lo público, bloquea /r/ y /api/, apunta al sitemap', /Allow: \//.test(robots) && /Disallow: \/r\//.test(robots) && /Disallow: \/api\//.test(robots) && /Sitemap: https?:\/\/.+\/sitemap\.xml/.test(robots));
  check('robots.txt: rastreadores de IA permitidos de forma explícita y con los mismos bloqueos', ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'].every((b) => robots.includes('User-Agent: ' + b) || robots.includes('User-agent: ' + b)) && (robots.match(/Disallow: \/r\//g) ?? []).length >= 2);
  const sm = (await get('/sitemap.xml')).html;
  check('sitemap: incluye las ideas del elfo, indexables (sin noindex)', sm.includes('/ideas-elfo</loc>') && sm.includes('/ideas-elfo/sin-tiempo</loc>') && !/noindex/i.test(await (await fetch(BASE + '/ideas-elfo')).text()));
  check('sitemap: incluye todas las landings, /en, /it y /fr', [...LANDINGS, '/en', '/it', '/fr', '/it/befana', '/fr/saint-nicolas', '/ca/xat-tio-de-nadal', '/eu/olentzero-txata'].every((x) => sm.includes(`${x}</loc>`)));
  check('sitemap: sin zonas privadas', !/\/(crear|precios|paje|r|familia|api|mayores|privacidad|terminos)\b/.test(sm.replace(/https?:\/\/[^/]+/g, '')));
  const llms = (await get('/llms.txt')).html;
  check('llms.txt enlaza las landings', LANDINGS.every((x) => (llms).includes(x)));

  // Protección de entornos
  const stg = await get('/', { 'x-forwarded-host': 'staging-prueba.up.railway.app' });
  check('host de Railway que no es el dominio público → X-Robots-Tag noindex, nofollow', /noindex/.test(stg.r.headers.get('x-robots-tag') ?? ''));
  const own = await get('/', { 'x-forwarded-host': 'www.lineamagica.es' });
  check('un dominio propio nunca se bloquea', !/noindex/.test(own.r.headers.get('x-robots-tag') ?? ''));
  const cr = await get('/crear');
  check('/crear sigue con X-Robots-Tag noindex', /noindex/.test(cr.r.headers.get('x-robots-tag') ?? ''));
  const room = await get('/r/' + 'A'.repeat(43));
  check('/r/<token> no se indexa (robots.txt + noindex)', /Disallow: \/r\//.test(robots) && (ROBOTS_NOINDEX.test(room.html) || room.r.status === 404));

  const ok = results.filter(Boolean).length;
  console.log(`\nRESUMEN: ${ok}/${results.length} pruebas OK`);
  process.exit(ok === results.length ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
