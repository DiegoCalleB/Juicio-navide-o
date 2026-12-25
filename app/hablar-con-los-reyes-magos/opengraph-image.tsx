import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Hablar con los Reyes Magos por chat · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Hablar con los Reyes Magos por chat', 'Línea Mágica', 'reyes');
}
