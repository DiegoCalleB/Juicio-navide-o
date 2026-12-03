import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Escribe a los Reyes Magos online · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Escribe a los Reyes Magos online', 'Línea Mágica', 'reyes');
}
