import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Frases de Papá Noel para niños · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Frases de Papá Noel para niños', 'Línea Mágica', 'noel');
}
