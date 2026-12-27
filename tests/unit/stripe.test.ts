import { createHmac } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { sessionFromWebhookObject, verifyWebhookSignature } from '@/lib/stripe';

/**
 * Stripe, en su parte pura: la firma del webhook (la puerta de los pases)
 * y la traducción de la sesión de checkout.
 */
const SECRET = 'whsec_secreto_de_pruebas_1234567890';
const BODY = '{"id":"evt_1","type":"checkout.session.completed"}';

function headerFor(body: string, t: number, secret = SECRET): string {
  const v1 = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  return `t=${t},v1=${v1}`;
}

let savedSecret: string | undefined;

beforeEach(() => {
  savedSecret = process.env.STRIPE_WEBHOOK_SECRET;
  process.env.STRIPE_WEBHOOK_SECRET = SECRET;
});

afterEach(() => {
  if (savedSecret === undefined) delete process.env.STRIPE_WEBHOOK_SECRET;
  else process.env.STRIPE_WEBHOOK_SECRET = savedSecret;
});

describe('verifyWebhookSignature', () => {
  const now = 1_800_000_000_000; // ms
  const t = Math.floor(now / 1000);

  it('acepta una firma válida y reciente', () => {
    expect(verifyWebhookSignature(BODY, headerFor(BODY, t), now)).toBe(true);
  });

  it('rechaza el cuerpo alterado tras firmar', () => {
    expect(verifyWebhookSignature(BODY.replace('evt_1', 'evt_2'), headerFor(BODY, t), now)).toBe(false);
  });

  it('rechaza una firma hecha con otro secreto', () => {
    expect(verifyWebhookSignature(BODY, headerFor(BODY, t, 'whsec_otro_secreto_distinto'), now)).toBe(false);
  });

  it('rechaza lo firmado hace más de 5 minutos y acepta lo de hace 4', () => {
    expect(verifyWebhookSignature(BODY, headerFor(BODY, t - 301), now)).toBe(false);
    expect(verifyWebhookSignature(BODY, headerFor(BODY, t - 240), now)).toBe(true);
  });

  it('sin cabecera, sin secreto o con cabecera basura: false, sin lanzar', () => {
    expect(verifyWebhookSignature(BODY, null, now)).toBe(false);
    expect(verifyWebhookSignature(BODY, 'basura-sin-formato', now)).toBe(false);
    delete process.env.STRIPE_WEBHOOK_SECRET;
    expect(verifyWebhookSignature(BODY, headerFor(BODY, t), now)).toBe(false);
  });

  it('acepta si alguna de las firmas v1 es la buena (rotación de secretos)', () => {
    const good = createHmac('sha256', SECRET).update(`${t}.${BODY}`).digest('hex');
    expect(verifyWebhookSignature(BODY, `t=${t},v1=${'0'.repeat(64)},v1=${good}`, now)).toBe(true);
  });
});

describe('sessionFromWebhookObject — la sesión tal como llega de Stripe', () => {
  it('traduce los campos esenciales de una sesión pagada', () => {
    const s = sessionFromWebhookObject({
      id: 'cs_test_123',
      url: 'https://checkout.stripe.com/x',
      payment_status: 'paid',
      status: 'complete',
      amount_total: 499,
      metadata: { kind: 'pass' },
      payment_intent: 'pi_123',
      customer_details: { email: '  Familia@Ejemplo.COM ' },
    });
    expect(s).toMatchObject({ id: 'cs_test_123', paid: true, amountTotal: 499, paymentIntent: 'pi_123', email: 'familia@ejemplo.com' });
    expect(s?.metadata).toEqual({ kind: 'pass' });
  });

  it('«no_payment_required» también cuenta como pagada; «unpaid», no', () => {
    const base = { id: 'cs_x', url: null, status: 'complete', amount_total: 0, metadata: null, payment_intent: null };
    expect(sessionFromWebhookObject({ ...base, payment_status: 'no_payment_required' })?.paid).toBe(true);
    expect(sessionFromWebhookObject({ ...base, payment_status: 'unpaid' })?.paid).toBe(false);
  });

  it('el payment_intent puede venir como objeto con id', () => {
    const s = sessionFromWebhookObject({ id: 'cs_x', url: null, payment_status: 'paid', status: 'complete', amount_total: 1, metadata: null, payment_intent: { id: 'pi_obj' } });
    expect(s?.paymentIntent).toBe('pi_obj');
  });

  it('el correo se recorta a 120 caracteres y la metadata ausente es {}', () => {
    const s = sessionFromWebhookObject({ id: 'cs_x', url: null, payment_status: 'paid', status: 'complete', amount_total: 1, metadata: null, payment_intent: null, customer_details: { email: `${'a'.repeat(130)}@x.com` } });
    expect(s?.email?.length).toBe(120);
    expect(s?.metadata).toEqual({});
  });

  it('sin id de sesión no hay sesión', () => {
    expect(sessionFromWebhookObject(null)).toBeNull();
    expect(sessionFromWebhookObject({})).toBeNull();
    expect(sessionFromWebhookObject('cs_test')).toBeNull();
  });
});
