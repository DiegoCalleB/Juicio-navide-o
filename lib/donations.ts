/** Importes sugeridos (céntimos) y límites del donativo libre. Sin 'server-only': los usa también el cliente. */
export const DONATION_PRESETS = [300, 500, 1000] as const;
export const DONATION_MIN_CENTS = 100;
export const DONATION_MAX_CENTS = 20_000;
