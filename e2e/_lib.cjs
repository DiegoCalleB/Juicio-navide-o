/** Utilidades comunes de las pruebas E2E. */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BASE = process.env.E2E_BASE || 'http://localhost:3800';
const OUT = process.env.E2E_OUT || path.join(__dirname, 'out');
const FIX = path.join(__dirname, '.fixtures');
fs.mkdirSync(OUT, { recursive: true });

/**
 * Sesión de «adulto» ya pasada por la puerta (misma firma que lib/adultGate.ts). La puerta está SIEMPRE
 * activa en las pruebas; así las que trabajan en la zona de mayores no tienen que contestar la cuenta.
 */
function adultCookie() {
  const crypto = require('crypto');
  const secret = process.env.ADULT_GATE_SECRET || process.env.FINGERPRINT_SALT || 'lm-dev-only-secret-change-me';
  const ts = String(Date.now());
  const sig = crypto.createHmac('sha256', `adult-gate:${secret}`).update(`session|${ts}`).digest('base64url');
  return { name: 'lm_mayores', value: `${ts}.${sig}`, url: BASE };
}

/** fetch con sesión de mayores (para pedir sin navegador rutas de la zona de mayores). */
const adultFetch = (url, opts = {}) => { const c = adultCookie(); return fetch(url, { ...opts, headers: { ...(opts.headers || {}), Cookie: `${c.name}=${c.value}` } }); };

/**
 * Chromium: usa CHROMIUM_PATH si existe (p. ej. entornos sin descarga de navegadores).
 * Por defecto cada contexto nace con la puerta de mayores pasada; `{ adult: false }` para navegar como un peque.
 */
/** Cookie de edad firmada «mayor» (Chispa ya le ha preguntado): la portada enseña los enlaces discretos. */
function ageCookie() {
  const crypto = require('crypto');
  const secret = process.env.ADULT_GATE_SECRET || process.env.FINGERPRINT_SALT || 'lm-dev-only-secret-change-me';
  const ts = String(Date.now());
  const sig = crypto.createHmac('sha256', `adult-gate:${secret}`).update(`age|ok|${ts}`).digest('base64url');
  return { name: 'lm_edad', value: `ok.${ts}.${sig}`, url: BASE };
}

const launch = async (args = [], { adult = true } = {}) => {
  const browser = await chromium.launch({
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
    args: ['--no-sandbox', ...args.filter((a) => a !== '--no-sandbox')],
  });
  if (adult) {
    const newContext = browser.newContext.bind(browser);
    browser.newContext = async (opts) => {
      const ctx = await newContext(opts);
      await ctx.addCookies([adultCookie(), ageCookie()]);
      return ctx;
    };
    browser.newPage = async (opts) => (await browser.newContext(opts)).newPage();
  }
  return browser;
};

/** Genera las fotos de prueba la primera vez (dibujadas en un canvas; sin dependencias). */
async function ensureFixtures() {
  if (fs.existsSync(path.join(FIX, 'foto-nino.jpg')) && fs.existsSync(path.join(FIX, 'foto-padres.png'))) return;
  fs.mkdirSync(FIX, { recursive: true });
  const b = await launch();
  const page = await b.newPage();
  const make = (w, h, type, bg) =>
    page.evaluate(
      ([w, h, type, bg]) => {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const g = c.getContext('2d');
        g.fillStyle = bg; g.fillRect(0, 0, w, h);
        g.fillStyle = '#fff';
        for (let i = 0; i < w; i += 80) { g.beginPath(); g.arc(i + 60, 260 + (i % 240), 60, 0, 7); g.fill(); }
        return c.toDataURL(type, 0.92);
      },
      [w, h, type, bg],
    );
  const save = (file, dataUrl) => fs.writeFileSync(path.join(FIX, file), Buffer.from(dataUrl.split(',')[1], 'base64'));
  save('foto-nino.jpg', await make(1600, 1200, 'image/jpeg', '#d33'));
  save('foto-padres.png', await make(900, 700, 'image/png', '#147a3c'));
  await b.close();
}

/** Abre el enlace del niño y pasa la pantalla de entrada (toca el sello cuando aparece). */
async function openChild(page, link, opts = {}) {
  await page.goto(link.replace(/^https?:\/\/[^/]+/, BASE), { waitUntil: 'networkidle', ...opts });
  const seal = page.getByRole('button', { name: /Abrir mensaje de/ });
  await seal.click({ timeout: 15000 }).catch(() => {});
  await page.waitForSelector('[aria-label="Mensaje de Papá Noel"]', { state: 'detached', timeout: 5000 }).catch(() => {});
}

/** Abre los Ajustes del panel (⚙️) y despliega todos sus grupos. El chat queda oculto mientras están abiertos: `closeSetup` vuelve a él. */
async function pinSetup(page) {
  const g = page.getByRole('button', { name: 'Ajustes', exact: true });
  await g.waitFor({ timeout: 15000 });
  // el primer clic puede llegar antes de hidratar: se repite hasta que aparecen los ajustes
  for (let i = 0; i < 8; i++) {
    if ((await g.getAttribute('aria-expanded')) !== 'true') await g.click();
    if (await page.locator('#panel-setup').waitFor({ timeout: 1500 }).then(() => true, () => false)) break;
  }
  await page.locator('#panel-setup').waitFor({ timeout: 5000 });
  const closed = page.locator('#panel-setup details:not([open]) > summary');
  for (let i = 0; i < 8 && (await closed.count()) > 0; i++) await closed.first().click();
}

/** Abre la hoja «💡 Ideas» del panel (momentos, mensajes de ejemplo, ayudante, programar, travesuras y modo sorpresa). */
async function openIdeas(page) {
  const d = page.getByRole('dialog', { name: 'Ideas para escribir' });
  for (let i = 0; i < 6 && !(await d.isVisible()); i++) {
    await page.getByRole('button', { name: '💡 Ideas', exact: true }).click();
    await d.waitFor({ timeout: 1500 }).catch(() => {});
  }
  await d.waitFor({ timeout: 5000 });
}

/** Abre la hoja del Modo sorpresa (grabar la reacción y «Empezar la sorpresa»), pasando por «💡 Ideas». */
async function openSurprise(page) {
  const d = page.getByRole('dialog', { name: 'Modo sorpresa' });
  if (await d.isVisible()) return;
  await openIdeas(page);
  await page.getByRole('dialog', { name: 'Ideas para escribir' }).getByRole('button', { name: /Modo sorpresa/ }).click();
  await d.waitFor({ timeout: 10000 });
}

/** Cierra los Ajustes del panel y vuelve al chat. */
async function closeSetup(page) {
  const g = page.getByRole('button', { name: 'Ajustes', exact: true });
  if ((await g.getAttribute('aria-expanded')) === 'true') await g.click();
}

/** Enlace del móvil del niño en la pantalla de "sala creada" (ya no se muestra el enlace largo: va en un atributo). */
async function childLinkOf(page, i = 0) {
  const el = page.locator('[data-child-link]').nth(i);
  await el.waitFor({ timeout: 15000 });
  return (await el.getAttribute('data-child-link')).trim();
}

/** Enlace de familia en la pantalla de "sala creada". */
async function familyLinkOf(page) {
  const el = page.locator('[data-family-link]').first();
  await el.waitFor({ timeout: 15000 });
  return (await el.getAttribute('data-family-link')).trim();
}

/** El formulario ya no marca ningún personaje: si la prueba no eligió uno, elige Papá Noel. */
/** Paso a paso de /crear: del paso 1 (el peque) al paso 2 (el personaje). */
async function nextStep(page) {
  const next = page.getByRole('button', { name: /Siguiente/ });
  if (await next.isVisible().catch(() => false)) {
    await next.click();
    await page.getByRole('heading', { name: /Con quién quiere hablar/ }).waitFor({ timeout: 10000 });
  }
}

async function ensureChar(page) {
  await nextStep(page);
  if (await page.getByRole('button', { name: 'Cambiar de personaje' }).isVisible().catch(() => false)) return;
  await page.locator('label', { hasText: 'Desde el Polo Norte, con sus renos' }).first().click();
}

/**
 * ¿Está activa la puerta de adultos? (`gateEnabled()` en lib/adultGate.ts; apagada desde el 28-nov, ADR-008.)
 * Se detecta desde fuera: sin sesión, una ruta de mayores redirige a /mayores solo si la puerta está encendida.
 * Así las pruebas de la puerta valen en los dos estados y no hay que editarlas al apagarla o reactivarla.
 */
async function gateEnabled() {
  const r = await fetch(BASE + '/prueba', { redirect: 'manual' });
  return r.status >= 300 && r.status < 400 && /\/mayores/.test(r.headers.get('location') || '');
}

module.exports = { BASE, OUT, FIX, gateEnabled, launch, adultCookie, ageCookie, adultFetch, ensureFixtures, openChild, pinSetup, closeSetup, openIdeas, openSurprise, childLinkOf, familyLinkOf, ensureChar, nextStep };
