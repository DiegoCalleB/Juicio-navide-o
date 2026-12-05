/**
 * Presencia en vivo: cuántos navegadores han dado latido en los últimos 2,5 minutos.
 * Solo guarda un identificador aleatorio (generado en el navegador) y la hora del último latido. Nunca IP, cabeceras ni datos del niño.
 * Vive en memoria del servidor: si hay varias instancias, cada una cuenta lo suyo (la cifra se enseña a la baja).
 */
const TTL_MS = 150_000;
const ID_OK = /^[a-z0-9]{12,40}$/;

type Store = Map<string, number>;
const g = globalThis as unknown as { __presencia?: Store };
const store: Store = g.__presencia ?? (g.__presencia = new Map());

function prune(now: number): void {
  for (const [id, at] of store) if (now - at > TTL_MS) store.delete(id);
}

/** Registra un latido. Devuelve false si el identificador no tiene el formato esperado. */
export function latido(id: unknown): boolean {
  if (typeof id !== 'string' || !ID_OK.test(id)) return false;
  const now = Date.now();
  prune(now);
  store.set(id, now);
  return true;
}

/** Personas conectadas ahora mismo, redondeado a la baja de 10 en 10 (así no se ven cifras exactas en pantalla). */
export function conectadosAhora(): number {
  prune(Date.now());
  return Math.floor(store.size / 10) * 10;
}
