import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Frases de los Reyes Magos para niños · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Frases de los Reyes Magos para niños', 'Línea Mágica', 'reyes');
}
