import type { Locale } from '@/lib/i18n';
import 'server-only';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { isStripeFake } from '@/lib/billing';

/**
 * Cliente mínimo de Stripe Checkout (sin dependencias): crear la sesión de pago, consultarla
 * y verificar la firma del webhook. Con STRIPE_FAKE=1 (solo pruebas con almacén en memoria)
 * simula un pago completado sin salir de la app.
 */

export interface CheckoutSession {
  id: string;
  url: string | null;
  paid: boolean;
  amountTotal: number | null;
  metadata: Record<string, string>;
  /** Pago de Stripe (pi_…), para poder retirar el pase si se devuelve el dinero. */
  paymentIntent: string | null;
  /** Correo que el comprador puso en Stripe. Solo se usa para mandarle su pase; no se guarda. */
  email: string | null;
}

interface StripeSessionJson {
  id: string;
  url: string | null;
  payment_status: string;
  status: string;
  amount_total: number | null;
  metadata: Record<string, string> | null;
  payment_intent?: string | { id?: string } | null;
  customer_details?: { email?: string | null } | null;
}

const g = globalThis as unknown as { __fakeStripe?: Map<string, CheckoutSession> };
const fakeSessions = () => (g.__fakeStripe ??= new Map());

const toSession = (s: StripeSessionJson): CheckoutSession => ({
  id: s.id,
  url: s.url,
  paid: s.payment_status === 'paid' || s.payment_status === 'no_payment_required',
  amountTotal: s.amount_total,
  metadata: s.metadata ?? {},
  paymentIntent: (typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id) || null,
  email: s.customer_details?.email?.trim().toLowerCase().slice(0, 120) || null,
});

function secretKey(): string {
  const k = process.env.STRIPE_SECRET_KEY;
  if (!k || !/^(sk|rk)_/.test(k)) throw new Error('Falta STRIPE_SECRET_KEY.');
  return k;
}

async function stripeFetch(path: string, init: { method: 'GET' | 'POST'; form?: URLSearchParams }): Promise<StripeSessionJson> {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${secretKey()}`,
      ...(init.form ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
    },
    body: init.form?.toString(),
    cache: 'no-store',
  });
  const body = (await res.json().catch(() => null)) as (StripeSessionJson & { error?: { message?: string } }) | null;
  if (!res.ok || !body) throw new Error(`Stripe ${res.status}: ${body?.error?.message ?? 'sin respuesta'}`);
  return body;
}

export async function createCheckoutSession(opts: {
  amountCents: number;
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
  /** Si el precio es el de la campaña de Black Friday (se nombra así en el recibo). */
  blackFriday?: boolean;
  /** Idioma de la pantalla de pago de Stripe. */
  locale?: Locale;
}): Promise<CheckoutSession> {
  if (isStripeFake()) {
    const id = `cs_fake_${randomBytes(12).toString('hex')}`;
    const s: CheckoutSession = { id, url: opts.successUrl.replace('{CHECKOUT_SESSION_ID}', id), paid: true, amountTotal: opts.amountCents, metadata: opts.metadata, paymentIntent: `pi_fake_${id.slice(8)}`, email: 'pago-de-prueba@example.com' };
    fakeSessions().set(id, s);
    return s;
  }
  const f = new URLSearchParams();
  f.set('mode', 'payment');
  f.set('locale', opts.locale === 'en' ? 'en' : 'es');
  f.set('success_url', opts.successUrl);
  f.set('cancel_url', opts.cancelUrl);
  f.set('line_items[0][quantity]', '1');
  f.set('line_items[0][price_data][currency]', 'eur');
  f.set('line_items[0][price_data][unit_amount]', String(opts.amountCents));
  f.set('line_items[0][price_data][product_data][name]', `Pase de Navidad · Línea Mágica${opts.blackFriday ? ' · Oferta Black Friday' : ''}`);
  f.set(
    'line_items[0][price_data][product_data][description]',
    'Portales sin límite hasta el 20 de enero con Papá Noel, el elfo y los Reyes, para todos los hermanos.',
  );
  // Códigos promocionales creados en el panel de Stripe (p. ej. AMIGOS al 100 %).
  f.set('allow_promotion_codes', 'true');
  f.set('custom_text[submit][message]', 'El pase se activa al momento. Pago único: no es una suscripción.');
  for (const [k, v] of Object.entries(opts.metadata)) f.set(`metadata[${k}]`, v);
  return toSession(await stripeFetch('checkout/sessions', { method: 'POST', form: f }));
}

/** Donativo voluntario: un pago único sin contrapartida. No lleva códigos promocionales ni crea ningún pase. */
export async function createDonationSession(opts: { amountCents: number; successUrl: string; cancelUrl: string; locale?: Locale; metadata?: Record<string, string> }): Promise<CheckoutSession> {
  const metadata = { kind: 'donation', ...(opts.metadata ?? {}) };
  if (isStripeFake()) {
    const id = `cs_fake_${randomBytes(12).toString('hex')}`;
    const s: CheckoutSession = { id, url: opts.successUrl.replace('{CHECKOUT_SESSION_ID}', id), paid: true, amountTotal: opts.amountCents, metadata, paymentIntent: `pi_fake_${id.slice(8)}`, email: null };
    fakeSessions().set(id, s);
    return s;
  }
  const loc: 'es' | 'en' | 'it' | 'fr' = opts.locale === 'en' || opts.locale === 'it' || opts.locale === 'fr' ? opts.locale : 'es';
  const T = (es: string, en: string, it: string, fr: string) => ({ es, en, it, fr })[loc];
  const f = new URLSearchParams();
  f.set('mode', 'payment');
  f.set('locale', loc);
  f.set('success_url', opts.successUrl);
  f.set('cancel_url', opts.cancelUrl);
  f.set('submit_type', 'pay');
  f.set('line_items[0][quantity]', '1');
  f.set('line_items[0][price_data][currency]', 'eur');
  f.set('line_items[0][price_data][unit_amount]', String(opts.amountCents));
  f.set('line_items[0][price_data][product_data][name]', T('Apoyo voluntario · Línea Mágica', 'Voluntary support · Línea Mágica', 'Sostegno volontario · Línea Mágica', 'Soutien volontaire · Línea Mágica'));
  f.set('line_items[0][price_data][product_data][description]', T('Ayuda a cubrir los servidores y las herramientas que mantienen Línea Mágica.', 'Helps cover servers and the tools that keep Línea Mágica running.', 'Aiuta a coprire i server e gli strumenti che fanno funzionare Línea Mágica.', 'Aide à couvrir les serveurs et les outils qui font fonctionner Línea Mágica.'));
  f.set('custom_text[submit][message]', T('¡Gracias! Es un apoyo voluntario: todo funciona igual con o sin él.', 'Thank you! This is voluntary support: everything works the same with or without it.', 'Grazie! È un sostegno volontario: tutto funziona allo stesso modo con o senza.', 'Merci ! C’est un soutien volontaire : tout fonctionne pareil avec ou sans.'));
  for (const [k, v] of Object.entries(metadata)) f.set(`metadata[${k}]`, v);
  return toSession(await stripeFetch('checkout/sessions', { method: 'POST', form: f }));
}

export async function retrieveCheckoutSession(id: string): Promise<CheckoutSession | null> {
  if (!/^cs_[A-Za-z0-9_]{8,200}$/.test(id)) return null;
  if (isStripeFake()) return fakeSessions().get(id) ?? null;
  try {
    return toSession(await stripeFetch(`checkout/sessions/${encodeURIComponent(id)}`, { method: 'GET' }));
  } catch (err) {
    console.error('[stripe retrieve]', err instanceof Error ? err.message : err);
    return null;
  }
}

/** Verifica la cabecera Stripe-Signature (HMAC-SHA256 de `${t}.${cuerpo}`, tolerancia de 5 min). */
export function verifyWebhookSignature(rawBody: string, header: string | null, now = Date.now()): boolean {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !header) return false;
  const parts = header.split(',').map((p) => p.split('=') as [string, string]);
  const t = parts.find(([k]) => k === 't')?.[1];
  const sigs = parts.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!t || sigs.length === 0 || Math.abs(now / 1000 - Number(t)) > 300) return false;
  const expected = Buffer.from(createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex'));
  return sigs.some((s) => {
    const b = Buffer.from(s);
    return b.length === expected.length && timingSafeEqual(b, expected);
  });
}

export function sessionFromWebhookObject(obj: unknown): CheckoutSession | null {
  const s = obj as StripeSessionJson | null;
  return s && typeof s.id === 'string' ? toSession(s) : null;
}
