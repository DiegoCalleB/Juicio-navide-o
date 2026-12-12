#!/usr/bin/env node
// Auditoría SEO de la web en vivo: recorre TODAS las URLs del sitemap y comprueba lo que de verdad ve Google.
// Úsalo tras cada despliegue (tarda ~30 s):
//   node scripts/seo-check.mjs                       → producción (https://www.lineamagica.es)
//   SITE_URL=https://mensajeria-desarrollo-production.up.railway.app node scripts/seo-check.mjs   → ojo: desarrollo lleva noindex a propósito
//   node scripts/seo-check.mjs --strict              → los avisos (⚠) también hacen fallar el proceso (código 1)
//   node scripts/seo-check.mjs --allow-noindex       → no cuenta el noindex como error (solo para desarrollo, que lo lleva a propósito)
// Errores (✗): la URL del sitemap no responde 200, redirige, lleva noindex (cabecera o meta; solo con --allow-noindex se ignora), canonical distinto,
//   sin título, sin descripción, h1 ≠ 1, JSON-LD roto, o título/descripción repetidos entre páginas.
// hreflang no recíproco también es error.
// Avisos (⚠): título > 60 o descripción fuera de 70-165 caracteres (se cortan o se desaprovechan en Google), imágenes sin atributo alt,
//   saltos en los encabezados (h1 → h3) y enlaces internos que redirigen. Además comprueba que cada og:image (vista previa) carga y que ningún
//   enlace interno de las páginas del sitemap da 404/5xx (error).
// No guarda nada ni envía nada: solo hace GET a tu propia web.
const SITE = (process.env.SITE_URL ?? 'https://www.lineamagica.es').replace(/\/$/, '');
const STRICT = process.argv.includes('--strict');
const ALLOW_NOINDEX = process.argv.includes('--allow-noindex');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pick = (re, html) => { const m = re.exec(html); return m ? decode(m[1]).trim() : ''; };
const origin = new URL(SITE).origin;

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

async function audit(url) {
  const errors = [], warns = [];
  let r, html = '';
  try { r = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (compatible; seo-check)' } }); html = await r.text(); }
  catch (e) { return { url, errors: [`no responde (${e.message})`], warns, title: '', desc: '' }; }
  if (r.status !== 200) errors.push(`HTTP ${r.status}${r.headers.get('location') ? ' → ' + r.headers.get('location') : ''}`);
  const xr = r.headers.get('x-robots-tag') ?? '';
  if (!ALLOW_NOINDEX && /noindex/i.test(xr)) errors.push(`cabecera X-Robots-Tag: ${xr}`);
  const meta = pick(/<meta name="robots" content="([^"]*)"/i, html);
  if (!ALLOW_NOINDEX && /noindex/i.test(meta)) errors.push(`meta robots: ${meta}`);
  const title = pick(/<title>([^<]*)<\/title>/i, html);
  const desc = pick(/<meta name="description" content="([^"]*)"/i, html);
  const canon = pick(/<link rel="canonical" href="([^"]*)"/i, html);
  if (!title) errors.push('sin <title>'); else if (title.length > 60) warns.push(`título largo (${title.length})`);
  if (!desc) errors.push('sin meta description'); else if (desc.length < 70 || desc.length > 165) warns.push(`descripción de ${desc.length} caracteres`);
  const want = url.replace(/\/$/, '');
  if (!canon) errors.push('sin canonical'); else if (canon.replace(/\/$/, '') !== want) errors.push(`canonical distinto: ${canon}`);
  const h1s = (html.match(/<h1[ >]/g) ?? []).length;
  if (h1s !== 1) errors.push(`${h1s} <h1>`);
  // Módulo 29 (datos estructurados/entidades): además de parsear, cada bloque debe declarar
  // @type y los @id de entidad no deben repetirse con tipos distintos en la misma página.
  const idTypes = new Map();
  const walkLd = (node) => {
    if (Array.isArray(node)) return node.forEach(walkLd);
    if (!node || typeof node !== 'object') return;
    if (node['@id'] && node['@type']) {
      const prev = idTypes.get(node['@id']);
      if (prev && prev !== node['@type']) errors.push(`@id repetido con tipos distintos: ${node['@id']} (${prev} / ${node['@type']})`);
      idTypes.set(node['@id'], node['@type']);
    }
    Object.values(node).forEach(walkLd);
  };
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const ld = JSON.parse(m[1].replace(/\\u003c/g, '<'));
      const roots = Array.isArray(ld) ? ld : [ld];
      if (roots.some((r) => !r?.['@type'] && !r?.['@graph'])) warns.push('bloque JSON-LD sin @type');
      walkLd(ld);
    } catch { errors.push('JSON-LD no válido'); }
  }
  const noAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) ?? []).length;
  if (noAlt) warns.push(`${noAlt} imagen(es) sin alt`);
  const levels = [...html.matchAll(/<h([1-6])[ >]/g)].map((m) => Number(m[1]));
  if (levels.some((l, i) => i > 0 && l > levels[i - 1] + 1)) warns.push(`saltos de encabezado (${levels.join('')})`);
  const og = pick(/<meta property="og:image" content="([^"]*)"/i, html);
  const links = [...html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)].map((m) => decode(m[1])).filter((h) => !h.startsWith('//') && !/^\/(_next|api|r)(\/|$)/.test(h));
  const hl = [...html.matchAll(/hrefLang="([^"]+)" href="([^"]+)"/g)].map((m) => m[2].replace(/\/$/, ''));
  return { url, errors, warns, title, desc, og, links, hl };
}

const main = async () => {
  const sm = await fetch(`${SITE}/sitemap.xml`);
  if (!sm.ok) { console.error(`✗ ${SITE}/sitemap.xml → HTTP ${sm.status}`); process.exit(1); }
  const urls = [...(await sm.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  const foreign = urls.filter((u) => new URL(u).origin !== origin);
  console.log(`${SITE}: ${urls.length} URLs en el sitemap${foreign.length ? ` (⚠ ${foreign.length} de otro dominio: ${foreign[0]}…)` : ''}\n`);
  const res = await pool(urls, 6, audit);

  // Repetidos entre páginas (canibalización y fragmentos indistinguibles en Google)
  const dup = (key) => { const seen = new Map(); for (const x of res) if (x[key]) seen.set(x[key], [...(seen.get(x[key]) ?? []), x]); for (const g of seen.values()) if (g.length > 1) for (const x of g) x.errors.push(`${key === 'title' ? 'título' : 'descripción'} repetido en ${g.length - 1} página(s) más`); };
  dup('title'); dup('desc');

  // hreflang: reciprocidad (si A declara a B como alternativa, B debe declarar a A; si no, Google ignora la anotación)
  const byUrl = new Map(res.map((x) => [x.url.replace(/\/$/, ''), x]));
  for (const x of res) for (const t of x.hl ?? []) {
    const self = x.url.replace(/\/$/, '');
    const other = byUrl.get(t);
    if (t === self || !other) continue;
    if (!(other.hl ?? []).includes(self)) x.errors.push(`hreflang no recíproco: apunta a ${t.replace(origin, '')}, que no la declara a ella`);
  }
  // og:image: cada vista previa debe cargar como imagen
  const ogs = [...new Set(res.map((x) => x.og).filter(Boolean))];
  const ogBad = new Map();
  await pool(ogs, 6, async (u) => { try { const r = await fetch(u, { redirect: 'follow' }); if (!r.ok || !/^image\//.test(r.headers.get('content-type') ?? '')) ogBad.set(u, `HTTP ${r.status} ${r.headers.get('content-type') ?? ''}`); await r.arrayBuffer(); } catch (e) { ogBad.set(u, e.message); } });
  for (const x of res) if (x.og && ogBad.has(x.og)) x.errors.push(`og:image no carga (${ogBad.get(x.og)})`);
  // Enlaces internos: ningún 404/5xx; los que redirigen se avisan
  const targets = new Map();
  for (const x of res) for (const l of x.links ?? []) { if (!targets.has(l)) targets.set(l, x.url); }
  const linkRes = await pool([...targets.keys()], 6, async (l) => { try { const r = await fetch(origin + l, { redirect: 'manual' }); await r.arrayBuffer(); return [l, r.status, r.headers.get('location') ?? '']; } catch (e) { return [l, 0, e.message]; } });
  for (const [l, st, loc] of linkRes) {
    const from = (targets.get(l) ?? '').replace(origin, '') || '/';
    const x = res.find((y) => y.url === targets.get(l));
    if (!x) continue;
    if (st === 0 || st >= 400) x.errors.push(`enlace interno roto: ${l} (HTTP ${st || loc})`);
    else if (st >= 300) x.warns.push(`enlace interno redirige: ${l} → ${loc}`);
  }
  console.log(`(${ogs.length} imágenes og:image y ${targets.size} enlaces internos distintos comprobados)\n`);

  let bad = 0, warn = 0;
  for (const x of res) {
    if (x.errors.length) { bad++; console.log(`✗ ${x.url.replace(origin, '') || '/'}\n   ${x.errors.join('\n   ')}`); }
    if (x.warns.length) { warn++; if (!x.errors.length) console.log(`⚠ ${x.url.replace(origin, '') || '/'}: ${x.warns.join(', ')}`); }
  }
  console.log(`\nResumen: ${res.length - bad} correctas, ${bad} con errores, ${warn} con avisos.`);
  process.exit(bad || (STRICT && warn) ? 1 : 0);
};
main().catch((e) => { console.error('✗', e.message); process.exit(1); });
