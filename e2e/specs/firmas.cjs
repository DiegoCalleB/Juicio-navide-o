// Quién firma cada mensaje en los portales de Reyes (Melchor, Gaspar, Baltasar o «los tres»).
// Cubre: validación por tipo de portal, «los tres» sin audio (400), voz y caché por rey, chips y vista previa
// en el panel de padres, chat del niño (avatar, firma, audio solo con URL, sin autoplay, sin selector) y varios remitentes seguidos.
// Voz: con `node e2e/run.cjs firmas` el runner activa la voz simulada (VOICE_FAKE, sin red ni créditos);
// en la tanda completa la voz va apagada y esas comprobaciones se saltan con un aviso.
// La restricción en BD y la migración se prueban aparte: supabase/tests/message_signer.sh
const { OUT, BASE, launch, openChild, openIdeas, ensureChar, childLinkOf } = require('../_lib.cjs');
const results = []; const check = (n, ok, x = '') => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + n + (x ? '  → ' + x : '')); };
const skip = (n, why) => console.log('SKIP ' + n + '  → ' + why);

const VOICE_IDS = { melchor: 'QtPMrakdgePQIUwOX7Ut', gaspar: 'DDpfIxnPLRqm8Yhvf5Ou', baltasar: 'LdvLRu0MKMGFvQ4uNHdR' };
const TRIO = 'Melchor, Gaspar y Baltasar';

(async () => {
  const b = await launch();
  const mk = () => b.newContext({ viewport: { width: 390, height: 844 } });
  const parent = await (await mk()).newPage(), child = await (await mk()).newPage();
  const errs = []; for (const [n, p] of [['parent', parent], ['child', child]]) p.on('pageerror', (e) => errs.push(n + ':' + e.message));

  // Portal de prueba (se crea como Papá Noel y se cambia de personaje con la API de edición, como hacen los padres desde Ajustes).
  await parent.goto(BASE + '/crear', { waitUntil: 'networkidle', timeout: 120000 });
  await parent.fill('#child', 'Noa'); await parent.getByRole('checkbox').check();
  await ensureChar(parent); await parent.getByRole('button', { name: /Abrir el portal/ }).click();
  await parent.waitForSelector('text=El portal está abierto', { timeout: 30000 });
  const pajeHref = await parent.getByRole('link', { name: /Abrir mi panel/ }).getAttribute('href');
  const childLink = await childLinkOf(parent);
  const parentToken = pajeHref.split('/paje/')[1], childToken = childLink.split('/r/')[1];

  const api = (path, init = {}) => fetch(`${BASE}/api/rooms/${parentToken}${path}`, { headers: { 'Content-Type': 'application/json' }, ...init });
  const reply = (body) => api('/reply', { method: 'POST', body: JSON.stringify({ delayMinutes: 0, mode: 'text', ...body }) });
  const setChar = async (characterId) => (await api('', { method: 'PATCH', body: JSON.stringify({ characterId }) })).status;
  const list = async (token = parentToken) => (await (await fetch(`${BASE}/api/rooms/${token}/messages`)).json()).data.messages;
  const voiceCalls = async () => (await (await fetch(BASE + '/api/dev-outbox')).json()).voiceCalls ?? [];

  // ── Portal de otro personaje: no hay firmas ────────────────────────────────
  check('Papá Noel: una firma de Rey se rechaza (400)', (await reply({ text: 'Jo, jo, jo', signer: 'melchor' })).status === 400);
  check('Papá Noel: sin firma, el mensaje sale normal (201)', (await reply({ text: 'Jo, jo, jo, ¿qué tal?' })).status === 201);
  check('Papá Noel: el mensaje no lleva firma', (await list()).filter((m) => m.from === 'king').every((m) => m.signer === undefined));

  // ── Portal de un solo Rey: solo ese Rey ─────────────────────────────────────
  check('cambiar a Melchor (portal de un solo Rey)', (await setChar('melchor')) === 200);
  check('Melchor: firma de Gaspar → 400 (incoherente con el portal)', (await reply({ text: 'Hola desde otro Rey', signer: 'gaspar' })).status === 400);
  check('Melchor: firma «los tres» → 400', (await reply({ text: 'Hola los tres', signer: 'reyes' })).status === 400);
  check('Melchor: firma inventada → 400', (await reply({ text: 'Hola', signer: 'herodes' })).status === 400);
  check('Melchor: su propia firma → 201', (await reply({ text: 'Soy Melchor y firmo yo', signer: 'melchor' })).status === 201);
  check('Melchor: sin firma → la suya por defecto', (await reply({ text: 'Mensaje sin firma explícita' })).status === 201);
  const solo = (await list()).filter((m) => m.from === 'king' && /Melchor|firma/.test(m.text || ''));
  check('Melchor: los mensajes quedan firmados por Melchor', solo.length === 2 && solo.every((m) => m.signer === 'melchor'), JSON.stringify(solo.map((m) => m.signer)));

  const suggest = (body) => api('/suggest', { method: 'POST', body: JSON.stringify({ idea: 'ha recogido sus juguetes', ...body }) });
  check('Melchor: el ayudante rechaza la firma de otro Rey (400)', (await suggest({ signer: 'gaspar' })).status === 400);

  // ── Portal de los tres: los cuatro valores ───────────────────────────────────
  check('cambiar a Los Reyes Magos (los tres)', (await setChar('reyes_magos')) === 200);
  for (const s of ['melchor', 'gaspar', 'baltasar', 'reyes']) check(`Los tres: se admite la firma «${s}» (201)`, (await reply({ text: `Mensaje firmado por ${s}`, signer: s })).status === 201);
  check('Los tres: firma inventada → 400', (await reply({ text: 'Hola', signer: 'herodes' })).status === 400);
  check('Los tres: sin firma → «los tres» por defecto', (await reply({ text: 'Mensaje sin firma de los tres' })).status === 201 && (await list()).find((m) => m.text === 'Mensaje sin firma de los tres')?.signer === 'reyes');
  const vp = (text, signer) => api('/voice-preview', { method: 'POST', body: JSON.stringify({ text, ...(signer ? { signer } : {}) }) });
  check('«Los tres» + pedir audio al enviar → 400', (await reply({ text: 'Los tres con voz', signer: 'reyes', mode: 'voice' })).status === 400);
  check('«Los tres» + pedir audio sin firma explícita → 400', (await reply({ text: 'Los tres con voz', mode: 'voice' })).status === 400);
  check('«Los tres» + escuchar antes de enviar → 400', (await vp('Los tres con voz', 'reyes')).status === 400);
  check('el 400 de «los tres» no deja ningún mensaje', !(await list()).some((m) => m.text === 'Los tres con voz'));
  check('foto con firma inventada → 400', await (async () => {
    const f = new FormData(); f.append('image', new Blob([Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0])], { type: 'image/jpeg' }), 'x.jpg'); f.append('signer', 'herodes');
    return (await fetch(`${BASE}/api/rooms/${parentToken}/photo`, { method: 'POST', body: f })).status === 400;
  })());

  // ── «Ayúdame a escribirlo» con el tono del Rey que firma ───────────────────
  const TONES = { melchor: 'cariñoso y abuelete', gaspar: 'sereno y sabio', baltasar: 'alegre y bonachón', reyes: 'los tres a la vez' };
  for (const [k, tone] of Object.entries(TONES)) {
    const r = await suggest({ signer: k }); const j = await r.json();
    check(`ayudante: con ${k} escribe con el tono «${tone}»`, r.status === 200 && j.data.suggestions.every((t) => t.includes(`(${tone}`)), JSON.stringify(j.data?.suggestions?.[0]));
    const w = await (await suggest({ signer: k, mode: 'rewrite', idea: 'hoy vamos a pasar por tu casa' })).json();
    check(`ayudante: «mejorar» con ${k} también usa su tono`, !!w.data?.suggestions?.[0]?.includes(`(${tone}`));
  }
  check('ayudante: firma inventada → 400', (await suggest({ signer: 'herodes' })).status === 400);

  // ── Voz por Rey y caché por hash(texto + voz) ───────────────────────────────
  const probe = await reply({ text: 'Prueba de voz de Melchor', signer: 'melchor', mode: 'voice' });
  const probeJson = await probe.json();
  if (probeJson?.data?.delivered !== 'voice') {
    skip('voz por Rey y caché', 'la voz está apagada en esta tanda; ejecuta `node e2e/run.cjs firmas`');
  } else {
    const calls0 = (await voiceCalls()).length;
    const voices = {};
    for (const k of ['melchor', 'gaspar', 'baltasar']) {
      const r = await (await reply({ text: `Hola desde ${k}, qué ilusión`, signer: k, mode: 'voice' })).json();
      voices[k] = r?.data?.delivered;
    }
    const calls = (await voiceCalls()).slice(calls0);
    check('cada Rey con voz → audio entregado', Object.values(voices).every((v) => v === 'voice'), JSON.stringify(voices));
    check('cada Rey habla con SU voz (Melchor, Gaspar y Baltasar son distintas)', ['melchor', 'gaspar', 'baltasar'].every((k, i) => calls[i]?.voiceId === VOICE_IDS[k]), JSON.stringify(calls.map((c) => c.voiceId)));
    const msgs = await list();
    const audios = msgs.filter((m) => m.kind === 'voice');
    check('los mensajes con voz llevan la firma del Rey y audio', audios.length >= 4 && audios.every((m) => ['melchor', 'gaspar', 'baltasar'].includes(m.signer) && m.audioUrl));
    check('los mensajes de «los tres» no tienen audio', msgs.filter((m) => m.signer === 'reyes').every((m) => m.kind !== 'voice' && !m.audioUrl));
    // Caché: escuchar y enviar lo mismo cuesta una sola síntesis; otro Rey con el mismo texto es otra voz → otra síntesis.
    const base = (await voiceCalls()).length;
    const t = 'Texto para la caché de audio';
    const p1 = await vp(t, 'gaspar'), p2 = await vp(t, 'gaspar');
    check('escuchar dos veces lo mismo (misma voz) → una sola síntesis', p1.status === 200 && p2.status === 200 && (await voiceCalls()).length === base + 1);
    const send = await (await reply({ text: t, signer: 'gaspar', mode: 'voice' })).json();
    check('enviar lo escuchado reutiliza el audio (sin nueva síntesis)', send?.data?.delivered === 'voice' && (await voiceCalls()).length === base + 1);
    const other = await vp(t, 'baltasar');
    check('el mismo texto con OTRA voz sí se sintetiza de nuevo', other.status === 200 && (await voiceCalls()).length === base + 2);
  }

  // ── Panel de padres (portal de los tres) ─────────────────────────────────────
  await parent.goto(BASE + pajeHref.replace(/^https?:\/\/[^/]+/, ''), { waitUntil: 'networkidle' });
  const chips = parent.getByRole('radiogroup', { name: 'Quién firma este mensaje' });
  await chips.waitFor({ timeout: 15000 });
  const labels = (await chips.getByRole('radio').allInnerTexts()).map((s) => s.trim());
  check('padres: cuatro chips Melchor, Gaspar, Baltasar, Los tres', JSON.stringify(labels) === JSON.stringify(['Melchor', 'Gaspar', 'Baltasar', 'Los tres']), JSON.stringify(labels));
  check('padres: por defecto firma «Los tres»', (await chips.getByRole('radio', { name: 'Los tres' }).getAttribute('aria-checked')) === 'true');
  await parent.fill('#reply', 'Hola Noa, esta noche vamos para tu casa');
  const preview = parent.getByTestId('signer-preview');
  await preview.waitFor({ timeout: 5000 });
  check('padres: la vista previa enseña el texto y la firma conjunta', /Hola Noa, esta noche/.test(await preview.innerText()) && (await preview.getByTestId('signer-name').innerText()).trim() === TRIO);
  await chips.getByRole('radio', { name: 'Gaspar' }).click();
  check('padres: la vista previa cambia a Gaspar', (await preview.getByTestId('signer-name').innerText()).trim() === 'Gaspar' && (await preview.locator('img[alt="Avatar de Rey Gaspar"]').count()) === 1);
  const hasVoiceUi = (await parent.getByRole('radio', { name: /Con voz/ }).count()) > 0;
  if (!hasVoiceUi) skip('interruptor de voz con «Los tres»', 'la voz está apagada en esta tanda; ejecuta `node e2e/run.cjs firmas`');
  else {
    const conVoz = parent.getByRole('radio', { name: /Con voz/ });
    check('padres: con un Rey el interruptor de voz está activo', await conVoz.isEnabled());
    await conVoz.click();
    check('padres: con voz, la vista previa es una nota de voz', (await preview.getByRole('button', { name: 'Reproducir nota de voz' }).count()) === 1);
    await chips.getByRole('radio', { name: 'Los tres' }).click();
    check('padres: «Los tres» desactiva el interruptor de voz', await conVoz.isDisabled());
    check('padres: «Los tres» lo deja apagado (Solo texto)', (await parent.getByRole('radio', { name: /Solo texto/ }).getAttribute('aria-checked')) === 'true' && (await conVoz.getAttribute('aria-checked')) === 'false');
    check('padres: aviso «Solo texto»', /Solo texto/.test(await parent.getByTestId('solo-texto').innerText()));
    check('padres: con «Los tres» la vista previa vuelve a ser texto', (await preview.getByRole('button', { name: 'Reproducir nota de voz' }).count()) === 0);
    await chips.getByRole('radio', { name: 'Melchor' }).click();
    check('padres: al volver a un Rey, la voz sigue apagada hasta que se active', (await parent.getByRole('radio', { name: /Solo texto/ }).getAttribute('aria-checked')) === 'true' && await conVoz.isEnabled());
  }

  // El ayudante del panel manda la firma elegida (y no el nombre del niño).
  await chips.getByRole('radio', { name: 'Gaspar', exact: true }).click();
  await parent.fill('#reply', '');
  await openIdeas(parent);
  await parent.getByRole('button', { name: /Ayúdame a escribirlo/ }).click();
  await parent.fill('#assistant-idea', 'ha recogido sus juguetes');
  const [req] = await Promise.all([parent.waitForRequest((r) => r.url().includes('/suggest')), parent.getByRole('button', { name: 'Proponer' }).click()]);
  check('padres: el ayudante pide el mensaje con la firma elegida (Gaspar), sin el nombre del niño', /"signer":"gaspar"/.test(req.postData() || '') && !/Noa/.test(req.postData() || ''), req.postData());
  await parent.getByRole('list', { name: 'Propuestas' }).getByRole('button').first().waitFor({ timeout: 10000 });
  check('padres: las propuestas llegan con el tono de Gaspar', /sereno y sabio/.test(await parent.getByRole('list', { name: 'Propuestas' }).innerText()));
  await parent.getByRole('list', { name: 'Propuestas' }).getByRole('button').first().click();
  await parent.fill('#reply', '');

  // ── Chat del niño: varios remitentes seguidos ────────────────────────────────
  await child.addInitScript(() => { window.__plays = 0; const p = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__plays++; return p.apply(this, arguments); }; });
  // `load` y no `networkidle`: con la voz activa el portal de los tres pide un saludo pregrabado que no existe (reyes_magos.mp3) y `next dev` deja esa petición colgada.
  await openChild(child, childLink, { waitUntil: 'load', timeout: 120000 });
  await child.waitForSelector('[data-signer]', { timeout: 15000 });
  const names = async () => (await child.getByTestId('signer-name').allInnerTexts()).map((s) => s.trim());
  const before = (await names()).length;
  // Cinco mensajes seguidos de remitentes distintos, escritos desde el panel con los chips.
  const seq = [['Melchor', 'Primero habla Melchor, Noa'], ['Gaspar', 'Luego Gaspar con calma'], ['Baltasar', 'Y Baltasar riéndose'], ['Los tres', 'Y los tres juntos os decimos adiós'], ['Melchor', 'Melchor otra vez, el último']];
  for (const [chip, txt] of seq) {
    await parent.getByRole('radiogroup', { name: 'Quién firma este mensaje' }).getByRole('radio', { name: chip, exact: true }).click();
    await parent.fill('#reply', txt);
    await parent.getByRole('button', { name: /^Enviar como/ }).click();
    await child.getByText(txt).first().waitFor({ timeout: 15000 });
  }
  const after = await names();
  check('niño: cada burbuja nueva lleva su firma, en orden', JSON.stringify(after.slice(before)) === JSON.stringify(['Melchor', 'Gaspar', 'Baltasar', TRIO, 'Melchor']), JSON.stringify(after.slice(before)));
  const wrap = (txt) => child.locator('[data-signer]', { hasText: txt }).first();
  const alts = async (txt) => wrap(txt).locator('img').evaluateAll((l) => l.map((i) => i.alt));
  check('niño: el avatar de cada burbuja es el de su Rey', (await wrap('Primero habla Melchor').locator('img[alt="Avatar de Rey Melchor"]').count()) === 1 && (await wrap('Luego Gaspar').locator('img[alt="Avatar de Rey Gaspar"]').count()) === 1 && (await wrap('Baltasar riéndose').locator('img[alt="Avatar de Rey Baltasar"]').count()) === 1, JSON.stringify([await alts('Primero habla Melchor'), await alts('Luego Gaspar'), await alts('Baltasar riéndose')]));
  check('niño: «los tres» llevan el avatar conjunto', (await wrap('Y los tres juntos').locator('img[alt="Avatar de Los Reyes Magos"]').count()) === 1);
  check('niño: el mensaje de los tres no tiene botón de audio', (await wrap('Y los tres juntos').getByRole('button', { name: /nota de voz/ }).count()) === 0);
  check('niño: no ve ningún selector ni control de firma', (await child.getByTestId('signer-chips').count()) === 0 && (await child.getByRole('radiogroup').count()) === 0 && !/Quién firma|Solo texto|Con voz/.test(await child.locator('body').innerText()));

  await child.screenshot({ path: `${OUT}/firmas-nino.png` });
  await parent.screenshot({ path: `${OUT}/firmas-padres.png` });

  // Audio en el chat del niño: solo si hay audio, y nunca solo.
  const kidMsgs = await list(childToken);
  const withAudio = kidMsgs.filter((m) => m.kind === 'voice' && m.audioUrl);
  const playButtons = await child.getByRole('button', { name: 'Reproducir nota de voz' }).count();
  check('niño: hay tantos botones de audio como mensajes con audio', playButtons === withAudio.length, `${playButtons} botones / ${withAudio.length} audios`);
  check('niño: sin autoplay (ningún audio ha sonado sin tocar)', (await child.evaluate(() => window.__plays)) === 0);
  check('niño: los mensajes de «los tres» no traen audio en la API', kidMsgs.filter((m) => m.signer === 'reyes').every((m) => !m.audioUrl && m.kind !== 'voice'));

  // El último Rey elegido se recuerda al recargar el panel.
  await parent.reload({ waitUntil: 'networkidle' });
  const kept = parent.getByRole('radiogroup', { name: 'Quién firma este mensaje' }).getByRole('radio', { name: 'Melchor', exact: true });
  check('padres: tras recargar se mantiene el último elegido', await kept.waitFor({ timeout: 10000 }).then(async () => (await kept.getAttribute('aria-checked')) === 'true', () => false));

  check('sin errores de página', errs.length === 0, errs.join(' | '));
  await b.close();
  const f = results.filter((x) => !x).length; console.log(`\n${results.length - f}/${results.length}`); process.exit(f ? 1 : 0);
})();
