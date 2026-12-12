import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Qué es Línea Mágica · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Qué es Línea Mágica', 'Línea Mágica', 'none');
}
