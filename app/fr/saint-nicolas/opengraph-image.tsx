import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Discuter avec Saint Nicolas en ligne · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Discuter avec Saint Nicolas en ligne', 'Línea Mágica · Saint Nicolas', 'san_nicolas');
}
