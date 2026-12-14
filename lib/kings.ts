/**
 * Quién firma cada mensaje en los portales de Reyes. Sin secretos: viaja al cliente.
 * Las voces (VOICES) viven en lib/voice.ts, solo en el servidor.
 */

export const KING_SIGNERS = ['melchor', 'gaspar', 'baltasar'] as const;
export type KingSigner = (typeof KING_SIGNERS)[number];

/** Un rey concreto, o «los tres» (solo texto, sin voz). */
export const SIGNERS = [...KING_SIGNERS, 'reyes'] as const;
export type Signer = (typeof SIGNERS)[number];

export const TRIO_PORTAL = 'reyes_magos';

export const isSigner = (v: unknown): v is Signer => typeof v === 'string' && (SIGNERS as readonly string[]).includes(v);
export const isKingSigner = (v: unknown): v is KingSigner => typeof v === 'string' && (KING_SIGNERS as readonly string[]).includes(v);

export interface SignerInfo {
  /** Texto del chip y de la burbuja. */
  label: string;
  /** Firma bajo la burbuja del niño. */
  signature: string;
  /** Tono con el que escribe (lo usa el ayudante de redacción). */
  tone: string;
}

export const SIGNER_INFO: Record<Signer, SignerInfo> = {
  melchor: { label: 'Melchor', signature: 'Melchor', tone: 'cariñoso y abuelete' },
  gaspar: { label: 'Gaspar', signature: 'Gaspar', tone: 'sereno y sabio' },
  baltasar: { label: 'Baltasar', signature: 'Baltasar', tone: 'alegre y bonachón' },
  reyes: { label: 'Los tres', signature: 'Melchor, Gaspar y Baltasar', tone: 'los tres a la vez, en primera persona del plural' },
};

/** ¿Es un portal en el que se puede elegir quién firma? (los tres Reyes juntos, o un solo Rey). */
export const isKingsPortal = (characterId: string): boolean => characterId === TRIO_PORTAL || isKingSigner(characterId);

/** Firmantes admitidos según el portal: los cuatro en el de los tres; solo ese rey en uno suelto; ninguno en el resto. */
export function allowedSigners(characterId: string): readonly Signer[] {
  if (characterId === TRIO_PORTAL) return SIGNERS;
  if (isKingSigner(characterId)) return [characterId];
  return [];
}

/** Firma por defecto de un portal (null si el personaje no usa firmas). */
export function defaultSigner(characterId: string): Signer | null {
  if (characterId === TRIO_PORTAL) return 'reyes';
  return isKingSigner(characterId) ? characterId : null;
}

/**
 * Resuelve la firma de un mensaje nuevo. Sin firma pedida → la del portal. Una firma que el portal no admite
 * devuelve 'invalid'; en portales sin Reyes la firma no existe (null).
 */
export function resolveSigner(characterId: string, requested?: string | null): Signer | null | 'invalid' {
  const allowed = allowedSigners(characterId);
  if (allowed.length === 0) return requested ? 'invalid' : null;
  if (requested == null || requested === '') return defaultSigner(characterId);
  return isSigner(requested) && allowed.includes(requested) ? requested : 'invalid';
}
