import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = '¿Cuándo vienen los Reyes Magos? · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('¿Cuándo vienen los Reyes Magos?', 'Línea Mágica', 'reyes');
}
