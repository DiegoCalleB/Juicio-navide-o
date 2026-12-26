import type { AppError, ErrorCode } from '@/types';
import { annualPassActive } from '@/lib/billing';

const MESSAGES: Record<ErrorCode, string> = {
  VALIDATION: 'Revisa los campos marcados.',
  RATE_LIMITED: 'Demasiado rápido. Espera un momento y vuelve a intentarlo.',
  DUPLICATE: 'Esto ya estaba hecho.',
  NOT_FOUND: 'No lo encontramos.',
  SPAM: 'Solicitud rechazada.',
  TRIAL_USED: 'Ya has creado todos los portales de prueba gratis de este móvil. Con el Pase de Navidad puedes abrir los que quieras.',
  PASS_REQUIRED: 'Tu familia ya tiene sus peques gratis. Para añadir otro hace falta el Pase de Navidad: es un pago único y ayuda a mantener la web.',
  UNKNOWN: 'Ha habido un problema. Inténtalo de nuevo.',
};

/**
 * Los dos mensajes que nombran el Pase (TRIAL_USED y PASS_REQUIRED) siguen el modelo en vigor:
 * con el modelo anual activo (lib/billing: annualPassActive) nombran el Pase anual;
 * si no, el Pase de Navidad de la tabla.
 */
function messageFor(code: ErrorCode): string {
  if (!annualPassActive()) return MESSAGES[code];
  if (code === 'PASS_REQUIRED') return 'Tu familia ya tiene sus peques gratis. Para añadir otro hace falta el Pase anual: es un pago único y ayuda a mantener la web.';
  if (code === 'TRIAL_USED') return 'Ya has creado todos los portales de prueba gratis de este móvil. Con el Pase anual puedes abrir los que quieras.';
  return MESSAGES[code];
}

export function appError(code: ErrorCode, fieldErrors?: Record<string, string[]>): AppError {
  const message = messageFor(code);
  return fieldErrors ? { code, message, fieldErrors } : { code, message };
}
