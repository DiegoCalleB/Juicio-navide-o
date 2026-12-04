/**
 * Arrastra el origen de la visita (instagram, tiktok…) durante la sesión del navegador para saber de dónde sale cada portal creado.
 * Solo guarda una palabra corta, sin datos personales, y se borra al cerrar la pestaña.
 * Gana el primer origen real de la sesión, salvo que lo guardado sea «directo» (lo genérico): entonces lo sustituye
 * un origen real que llegue después (p. ej. WhatsApp). «web» nunca se guarda: es navegación interna, no un origen.
 */
const KEY = 'lm_src';
const OK = /^[a-z0-9_]{1,20}$/;

export function keepSrc(src: string | null | undefined): void {
  try {
    if (!src || !OK.test(src) || src === 'web') return;
    const prev = sessionStorage.getItem(KEY);
    if (!prev || (prev === 'directo' && src !== 'directo')) sessionStorage.setItem(KEY, src);
  } catch {
    /* sin almacenamiento */
  }
}

export function readSrc(): string | undefined {
  try {
    const v = sessionStorage.getItem(KEY);
    return v && OK.test(v) ? v : undefined;
  } catch {
    return undefined;
  }
}
