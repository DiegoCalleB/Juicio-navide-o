#!/usr/bin/env node
// Avisa a Bing (y, a través de IndexNow, a Yandex, Seznam, Naver…) de las URLs públicas del sitio.
// Bing alimenta a ChatGPT Search y a otros asistentes. Google NO usa IndexNow: allí vale Search Console.
// Lee las URLs del sitemap en vivo, así que solo avisa de lo que de verdad está publicado.
//   node scripts/indexnow.mjs            → avisa de todas las URLs del sitemap
//   node scripts/indexnow.mjs --dry      → solo enseña qué enviaría
//   node scripts/indexnow.mjs /chat-papa-noel /ideas-elfo   → solo esas rutas
// Requisito: el fichero public/<KEY>.txt ya desplegado en producción (IndexNow lo comprueba al recibir el aviso).
// La clave es pública por diseño (se sirve en la web); no es un secreto.
const KEY = 'b1fa03f36aff5d3b4ceff3ed7338f940';
const SITE = (process.env.SITE_URL ?? 'https://www.lineamagica.es').replace(/\/$/, '');
const host = new URL(SITE).host;
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const only = args.filter((a) => a.startsWith('/'));

async function main() {
  const keyRes = await fetch(`${SITE}/${KEY}.txt`);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== KEY) {
    console.error(`✗ ${SITE}/${KEY}.txt no está desplegado (HTTP ${keyRes.status}). Despliega primero y vuelve a lanzar el script.`);
    process.exit(1);
  }
  let urls;
  if (only.length) {
    urls = only.map((p) => SITE + p);
  } else {
    const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  }
  urls = urls.filter((u) => new URL(u).host === host);
  if (!urls.length) {
    console.error('✗ Sin URLs que enviar.');
    process.exit(1);
  }
  console.log(`${urls.length} URLs de ${host}:`);
  for (const u of urls) console.log('  ' + u);
  if (dry) return console.log('(--dry: no se ha enviado nada)');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
  });
  // 200 = recibido; 202 = recibido y pendiente de validar la clave; 4xx = clave/host/URLs mal.
  console.log(`IndexNow → HTTP ${res.status} ${res.statusText}`);
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}
main().catch((e) => {
  console.error('✗', e.message);
  process.exit(1);
});
