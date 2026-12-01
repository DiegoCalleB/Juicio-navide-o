// Vídeo de la portada: se ve, no se descarga hasta pulsar, se puede reproducir y saltar (rangos HTTP).
const { OUT: S, BASE, launch } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
(async () => {
  const b = await launch();
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const bytes = []; p.on('response', (r) => { if (r.url().includes('/video/elfo-travieso.mp4')) bytes.push(r.status()); });
  await p.goto(BASE + '/', { waitUntil: 'networkidle', timeout: 120000 });
  const sec = p.getByRole('region', { name: 'Míralo en acción' });
  check('la portada tiene «Míralo en acción»', await sec.isVisible());
  check('el vídeo no se descarga hasta pulsarlo (preload none)', bytes.length === 0);
  const poster = await p.locator('video').evaluate((v) => v.getAttribute('poster'));
  check('lleva imagen de portada', (await fetch(BASE + poster)).status === 200);
  const head = await fetch(BASE + '/video/elfo-travieso.mp4', { headers: { Range: 'bytes=0-99' } });
  check('el servidor admite saltar dentro del vídeo (206)', head.status === 206, String(head.status));
  check('el vídeo pesa menos de 8 MB', Number(head.headers.get('content-range').split('/')[1]) < 8_000_000, head.headers.get('content-range'));
  await sec.scrollIntoViewIfNeeded();
  await p.locator('video').evaluate(async (v) => { v.muted = true; await v.play(); });
  await p.waitForTimeout(1500);
  const st = await p.locator('video').evaluate((v) => ({ t: v.currentTime, w: v.videoWidth, d: v.duration, paused: v.paused }));
  check('se reproduce', st.t > 0.5 && !st.paused && st.w === 720, JSON.stringify(st));
  await p.screenshot({ path: S + '/vp1.png' });
  const txt = await p.locator('body').innerText();
  check('la portada sigue sin frases que delatan', !/no somos papá noel|contestas en secreto|los padres hacen/i.test(txt));
  console.log(`RESUMEN: ${results.filter(Boolean).length}/${results.length} pruebas OK`);
  await b.close(); process.exit(results.every(Boolean) ? 0 : 1);
})().catch((e) => { console.error('CRASH', e.message); process.exit(2); });
