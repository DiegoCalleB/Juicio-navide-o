/**
 * Arrastra el origen de la visita (instagram, tiktok…) durante la sesión del navegador para saber de dónde sale cada portal creado.
 * Solo guarda una palabra corta, sin datos personales, y se borra al cerrar la pestaña. Gana el primer origen de la sesión.
 */
const KEY = 'lm_src';
const OK = /^[a-z0-9_]{1,20}$/;

export function keepSrc(src: string | null | undefined): void {
  try {
    if (!src || !OK.test(src) || src === 'web') return;
    if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, src);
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
