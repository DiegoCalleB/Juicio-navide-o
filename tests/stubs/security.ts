// Sustituto de los límites con estado de lib/security: en los tests no se consume cuota.
export function rateLimit(_key: string, _max: number, _windowMs: number): boolean {
  return true;
}
