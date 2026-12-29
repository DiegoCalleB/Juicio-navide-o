export type RoomErrorCode = 'RATE_LIMITED' | 'NOT_FOUND' | 'INVALID_FILE' | 'TRIAL_USED' | 'PASS_REQUIRED' | 'RATON_PASS_REQUIRED' | 'TRIAL_ENDED' | 'UNKNOWN';

export class RoomError extends Error {
  /**
   * `freeLeft`: seres mágicos gratis que aún le quedan a ESTE peque. Solo lo trae
   * RATON_PASS_REQUIRED (la puerta del Ratoncito con la cuota sin agotar), para que
   * el texto de la puerta diga la verdad de esa familia y no «ya tiene sus peques
   * gratis» a quien lleva 1 de 2 (hallazgo S7 del plan del panel).
   */
  constructor(public readonly code: RoomErrorCode, public readonly freeLeft?: number) {
    super(code);
  }
}
