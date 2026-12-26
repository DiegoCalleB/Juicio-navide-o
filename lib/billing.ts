import 'server-only';
import { createHmac } from 'node:crypto';
import { siteNow } from '@/lib/clock';
import { isMemoryStore } from '@/services/room-store';

/**
 * Monetización (decidida el 12-nov):
 *  - Prueba gratis: 1 portal, texto y fotos durante 3 días.
 *  - Pase de Navidad: pago único (3,99 €; 2,99 € en Black Friday; se cambia con PASS_PRICE_CENTS), salas ilimitadas
 *    (tope suave de 10), válido hasta el 20 de enero.
 *  - Pase anual (decidido el 26-dic): desde el 26 de diciembre de 2026 (hora de Madrid) el Pase pasa a ser anual:
 *    pago único (4,99 € vía PASS_PRICE_CENTS), 12 meses rodantes desde la compra y todos los seres incluidos.
 *    Los pases comprados antes de esa fecha conservan su caducidad de siempre (grandfathering).
 * Todo está apagado mientras no haya STRIPE_SECRET_KEY, o mientras PAYMENTS_OFF=1: la app es gratis y sin límites.
 */

export const TRIAL_DAYS = 3;
/** Pruebas gratis por dispositivo/conexión cada 30 días: una por peque (5 por defecto). Límite suave, nunca un bloqueo por IP. */
export const TRIALS_PER_CREATOR = Math.max(1, Math.min(20, Number(process.env.TRIALS_PER_DEVICE) || 5));
export const TRIAL_WINDOW_DAYS = 30;

const num = (v: string | undefined, fallback: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : fallback;
};

/** Pruebas automáticas: Stripe simulado (solo con el almacén en memoria, que nunca va en producción). */
export function isStripeFake(): boolean {
  return process.env.STRIPE_FAKE === '1' && isMemoryStore();
}

/** Duración de la prueba. En las pruebas automáticas (Stripe simulado) se puede acortar a segundos. */
export function trialMs(): number {
  const s = Number(process.env.TRIAL_TEST_SECONDS);
  if (isStripeFake() && Number.isFinite(s) && s > 0) return s * 1000;
  return TRIAL_DAYS * 86_400_000;
}

/** Hay clave de Stripe (o el simulador de pruebas), con independencia de los interruptores de cobro. */
function stripeConfigured(): boolean {
  return isStripeFake() || /^(sk|rk)_/.test(process.env.STRIPE_SECRET_KEY ?? '');
}

/** Cobros activos: hay clave de Stripe (o el simulador de pruebas). */
export function paymentsEnabled(): boolean {
  // Interruptor para ir gratis «de momento» sin tocar las claves de Stripe: PAYMENTS_OFF=1 apaga los cobros y los límites de la prueba.
  if (process.env.PAYMENTS_OFF === '1') return false;
  return stripeConfigured();
}

/** Obsoleto (16-dic): ya no hay límite de peques por familia. Se mantiene exportado por compatibilidad. */
export const FREE_KIDS_PER_FAMILY = Math.max(1, Math.min(10, Math.round(Number(process.env.FREE_KIDS_PER_FAMILY)) || 2));
/** Seres mágicos gratis por peque en el modo de cuota (EXTRA_PORTALS_PAID=1). Entre 1 y 10; 2 por defecto.
 *  El nombre de la constante y de la variable es histórico: la cuota cuenta seres, no grupos. */
export const FREE_GROUPS_PER_KID = Math.max(1, Math.min(10, Math.round(Number(process.env.FREE_GROUPS_PER_KID)) || 2));
/** Obsoleto (16-dic): el límite ya no es por número de portales, sino por seres mágicos por peque. Se mantiene por compatibilidad. */
export const MAX_PORTALS_PER_KID = Math.max(1, Math.min(10, Math.round(Number(process.env.MAX_PORTALS_PER_KID)) || 5));

/**
 * Modo «gratis, con los seres mágicos de cada peque» (decisión del dueño, 16-dic; cuenta por seres desde el 21-dic):
 * cada peque tiene gratis hasta FREE_GROUPS_PER_KID seres mágicos, contados uno a uno (Melchor, Gaspar y Baltasar
 * son tres seres; el chat con los tres Reyes juntos es un solo ser); añadir un ser más a un peque que ya tiene
 * su cuota pide el Pase. Sin límite de peques por familia: cada peque nuevo empieza con su cuota gratis.
 * Funciona con PAYMENTS_OFF=1. Si los cobros normales están activos, ya hay prueba de 3 días en cada portal y esta regla no se aplica.
 */
export function extraPortalsPaid(): boolean {
  return process.env.EXTRA_PORTALS_PAID === '1' && !paymentsEnabled() && stripeConfigured();
}

/** ¿Se puede abrir el pago del Pase? Con los cobros normales o con el modo del ser mágico por peque. */
export function checkoutEnabled(): boolean {
  return paymentsEnabled() || extraPortalsPaid();
}

/**
 * Donativos voluntarios (Stripe Checkout, pago único): apagados salvo DONATIONS_ON=1 y con Stripe configurado.
 * Son una ayuda aparte, no un pago por el servicio; pero si la familia apoya desde su panel con el precio
 * del Pase o más, ese apoyo le activa el Pase (decisión del dueño, 16-dic: ver donationPassThresholdCents).
 * Independientes de PAYMENTS_OFF: se puede ir gratis y aceptar donativos.
 */
export function donationsEnabled(): boolean {
  if (process.env.DONATIONS_ON !== '1') return false;
  return isStripeFake() || /^(sk|rk)_/.test(process.env.STRIPE_SECRET_KEY ?? '');
}

/** Hora que usa la facturación (la real, salvo FAKE_NOW en pruebas). */
export function billingNow(): Date {
  return siteNow();
}

/**
 * Puerta por fecha del Pase anual: el modelo anual entra en vigor el 26 de diciembre de 2026
 * a las 00:00 (hora de Madrid) y ni un minuto antes. Antes de esa fecha, todo sigue siendo
 * el Pase de Navidad de siempre (nombre, textos y caducidad del 20 de enero). Es la ÚNICA
 * fuente de verdad del cambio de modelo: textos, checkout y caducidad la consultan a ella.
 */
export const ANNUAL_PASS_FROM = Date.parse('2026-12-26T00:00:00+01:00');

/** ¿Está ya en vigor el modelo del Pase anual? */
export function annualPassActive(now: Date = billingNow()): boolean {
  return now.getTime() >= ANNUAL_PASS_FROM;
}

/** Campaña de Black Friday: del 27 al 30 de noviembre (hora de España), a 2,99 € por defecto. Se apaga con BLACKFRIDAY=0. */
export function blackFridayWindow(now: Date = billingNow()): { from: string; until: string; active: boolean } | null {
  if (process.env.BLACKFRIDAY === '0') return null;
  const year = now.getUTCFullYear();
  const from = process.env.BLACKFRIDAY_FROM || `${year}-11-27`;
  const until = process.env.BLACKFRIDAY_UNTIL || `${year}-11-30`; // inclusive
  const start = Date.parse(`${from}T00:00:00+01:00`);
  const end = Date.parse(`${until}T00:00:00+01:00`) + 86_400_000;
  if (Number.isNaN(start) || Number.isNaN(end)) return null;
  return { from, until, active: now.getTime() >= start && now.getTime() < end };
}

/** Precio actual en céntimos (IVA incluido). Configurable sin tocar código. */
export function currentPrice(now: Date = billingNow()): { cents: number; launch: boolean; launchUntil: string | null; blackFriday: boolean } {
  // Precio de temporada: 3,99 € todo el año. "Lanzamiento" solo existe si se configura PASS_LAUNCH_UNTIL (AAAA-MM-DD).
  const launchUntil = process.env.PASS_LAUNCH_UNTIL || null;
  const launch = !!launchUntil && now.getTime() < Date.parse(`${launchUntil}T00:00:00+01:00`);
  const bf = blackFridayWindow(now)?.active ?? false;
  return {
    cents: bf ? num(process.env.PASS_PRICE_BLACKFRIDAY_CENTS, 299) : launch ? num(process.env.PASS_PRICE_LAUNCH_CENTS, 399) : num(process.env.PASS_PRICE_CENTS, 399),
    launch,
    launchUntil,
    blackFriday: bf,
  };
}

export const formatEuros = (cents: number) => (cents / 100).toFixed(2).replace('.', ',') + ' €';

/**
 * Aportación voluntaria que activa el Pase si nace enlazada a una familia (desde su panel):
 * el precio del Pase (PASS_PRICE_CENTS, 3,99 € por defecto). No lo bajan ni el lanzamiento ni Black Friday:
 * es el precio normal del Pase, para que la regla sea siempre la misma.
 */
export function donationPassThresholdCents(): number {
  return num(process.env.PASS_PRICE_CENTS, 399);
}

/** Año de la Navidad en curso (en enero, la del año anterior). */
function seasonYear(now: Date): number {
  return now.getUTCMonth() === 0 ? now.getUTCFullYear() - 1 : now.getUTCFullYear();
}

/**
 * Caducidad de un pase comprado en `now`:
 *  - Bajo el modelo anual (desde el 26-dic-2026): 12 meses rodantes desde la compra.
 *  - Bajo el modelo de Navidad: hasta el 20 de enero de esta temporada (mínimo 7 días);
 *    fuera de temporada, 45 días. Los pases de Navidad ya vendidos NO se tocan: su
 *    caducidad quedó fijada al comprarlos (grandfathering total).
 */
export function passExpiresAt(now: Date = billingNow()): Date {
  if (annualPassActive(now)) {
    const d = new Date(now.getTime());
    d.setUTCFullYear(d.getUTCFullYear() + 1);
    return d;
  }
  const end = new Date(Date.UTC(seasonYear(now) + 1, 0, 20, 23, 59));
  const left = end.getTime() - now.getTime();
  if (left > 0 && left <= 130 * 86_400_000) return new Date(Math.max(end.getTime(), now.getTime() + 7 * 86_400_000));
  return new Date(now.getTime() + 45 * 86_400_000);
}

/**
 * Tokens del pase derivados de la sesión de Stripe con un secreto del servidor: así el webhook
 * y la página de "pago completado" llegan al mismo pase sin guardarlo en claro.
 */
export function derivePassTokens(stripeSessionId: string): { pass: string } {
  const secret = process.env.PASS_SECRET || process.env.FINGERPRINT_SALT;
  if (!secret || secret.length < 16) throw new Error('Falta PASS_SECRET (o FINGERPRINT_SALT) para los pases.');
  const mk = (kind: string) => createHmac('sha256', secret).update(`${kind}:${stripeSessionId}`).digest('base64url');
  return { pass: mk('pass') };
}

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** Lo que necesitan las pantallas de los padres para mostrar la oferta. */
export function billingInfo(now: Date = billingNow()): { enabled: boolean; price: string; launchNote: string | null; campaign: { label: string; until: string } | null; donations: boolean; extraPortals: boolean; freeGroups: number; annual: boolean } {
  const p = currentPrice(now);
  let launchNote: string | null = null;
  let campaign: { label: string; until: string } | null = null;
  const bf = blackFridayWindow(now);
  if (p.blackFriday && bf) {
    // Último día de la campaña, escrito como "lunes 30 de noviembre".
    const last = new Date(Date.parse(`${bf.until}T12:00:00+01:00`));
    const until = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' }).format(last).replace(',', '');
    campaign = { label: 'Oferta Black Friday', until };
  } else if (p.launch && p.launchUntil) {
    // El lanzamiento acaba al empezar `launchUntil`: el último día es el anterior.
    const last = new Date(Date.parse(`${p.launchUntil}T12:00:00Z`) - 86_400_000);
    launchNote = `hasta el ${last.getUTCDate()} de ${MONTHS[last.getUTCMonth()]}`;
  }
  return { enabled: paymentsEnabled(), price: formatEuros(p.cents), launchNote, campaign, donations: donationsEnabled(), extraPortals: extraPortalsPaid(), freeGroups: FREE_GROUPS_PER_KID, annual: annualPassActive(now) };
}
