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
  RATON_PASS_REQUIRED: 'El Ratoncito Pérez se abre con el Pase: trabaja todo el año, también cuando se cae un diente en marzo.',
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
  if (code === 'RATON_PASS_REQUIRED') return 'El Ratoncito Pérez se abre con el Pase anual: trabaja todo el año, también cuando se cae un diente en marzo.';
  if (code === 'TRIAL_USED') return 'Ya has creado todos los portales de prueba gratis de este móvil. Con el Pase anual puedes abrir los que quieras.';
  return MESSAGES[code];
}

export function appError(code: ErrorCode, fieldErrors?: Record<string, string[]>): AppError {
  const message = messageFor(code);
  return fieldErrors ? { code, message, fieldErrors } : { code, message };
}

/**
 * Error de la puerta del Ratoncito (hallazgo S7 del plan del panel): el texto dice la
 * verdad de ESTA familia. El Ratoncito se abre con el Pase anual desde el primer día,
 * aunque al peque aún le queden seres gratis — `freeLeft` los cuenta el servidor
 * (services/rooms) y aquí solo se redacta. Antes, esta pantalla afirmaba «Tu familia
 * ya tiene sus peques gratis» a quien llevaba 1 de 2 usados.
 */
export function ratonGateError(freeLeft?: number): AppError {
  const base = 'El Ratoncito Pérez se abre con el Pase anual: trabaja todo el año, también cuando se cae un diente en marzo.';
  const resto = freeLeft === 1
    ? ' A tu peque aún le queda 1 ser mágico gratis: el Ratoncito es el único que va con el Pase desde el primer día.'
    : freeLeft === 2
      ? ' A tu peque aún le quedan sus 2 seres mágicos gratis: el Ratoncito es el único que va con el Pase desde el primer día.'
      : '';
  return { code: 'RATON_PASS_REQUIRED', message: base + resto };
}
