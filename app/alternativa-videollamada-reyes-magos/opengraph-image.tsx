import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = '¿Videollamada con los Reyes Magos o chat familiar? · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('¿Videollamada con los Reyes Magos o chat familiar?', 'Línea Mágica', 'reyes');
}
