import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Cómo escribir la carta a los Reyes Magos · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Cómo escribir la carta a los Reyes Magos', 'Línea Mágica', 'reyes');
}
