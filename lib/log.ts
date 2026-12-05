/**
 * Registro único de errores y avisos del servidor (se leen en los logs de Railway).
 * Una línea JSON por evento, con los enlaces secretos (43 caracteres base64url) tapados como «:token».
 * Solo recibe ámbito, mensaje y datos técnicos: nunca textos de niños, nombres ni claves.
 */
/* eslint-disable no-console -- este módulo es el único autorizado a escribir en consola */

const TOKEN = /[A-Za-z0-9_-]{43}/g;

/** Tapa los enlaces secretos que pudieran colarse en un mensaje o en una ruta. */
export const redact = (s: string): string => s.replace(TOKEN, ':token');

type Data = Record<string, string | number | boolean | null | undefined>;

function describe(err: unknown): { message: string; stack?: string } {
  if (err instanceof Error) {
    return { message: redact(err.message), stack: err.stack ? redact(err.stack.split('\n').slice(0, 4).join('\n')) : undefined };
  }
  if (typeof err === 'string') return { message: redact(err) };
  if (err === undefined || err === null) return { message: 'sin detalle' };
  try {
    return { message: redact(JSON.stringify(err)).slice(0, 300) };
  } catch {
    return { message: 'error no serializable' };
  }
}

function clean(data?: Data): Data | undefined {
  if (!data) return undefined;
  return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, typeof v === 'string' ? redact(v) : v]));
}

/** Error del servidor: `logError('stripe webhook', err, { status: 400 })`. */
export function logError(scope: string, err?: unknown, data?: Data): void {
  console.error(JSON.stringify({ level: 'error', scope, ...describe(err), ...(data ? { data: clean(data) } : {}) }));
}

/** Aviso que no rompe nada pero conviene ver: `logWarn('config', 'Falta X')`. */
export function logWarn(scope: string, message: string, data?: Data): void {
  console.warn(JSON.stringify({ level: 'warn', scope, message: redact(message), ...(data ? { data: clean(data) } : {}) }));
}
