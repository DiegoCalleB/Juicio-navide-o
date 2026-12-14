import { CHARACTERS, type CharacterProfile } from '@/lib/characters';
import { SIGNER_INFO, TRIO_PORTAL, type Signer } from '@/lib/kings';

/** Personaje que habla en una burbuja: «los tres» usan el avatar conjunto; cada rey, el suyo. */
export function signerCharacter(signer: Signer, portal: CharacterProfile): CharacterProfile {
  const id = signer === 'reyes' ? TRIO_PORTAL : signer;
  return portal.id === id ? portal : CHARACTERS[id]; // el del portal conserva su foto propia
}

/** En el portal de los tres cada burbuja lleva avatar y firma; en los demás portales, no. */
export const showsSigner = (portal: CharacterProfile): boolean => portal.id === TRIO_PORTAL;

export const signerName = (signer: Signer): string => SIGNER_INFO[signer].signature;
