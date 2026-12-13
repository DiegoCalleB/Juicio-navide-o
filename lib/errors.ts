import type { AppError, ErrorCode } from '@/types';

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

export function appError(code: ErrorCode, fieldErrors?: Record<string, string[]>): AppError {
  return fieldErrors ? { code, message: MESSAGES[code], fieldErrors } : { code, message: MESSAGES[code] };
}
