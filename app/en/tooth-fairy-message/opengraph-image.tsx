import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Tooth Fairy message · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Tooth Fairy message', 'Línea Mágica', 'raton');
}
