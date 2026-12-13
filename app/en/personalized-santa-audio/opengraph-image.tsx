import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Personalized Santa audio · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Personalized Santa audio', 'Línea Mágica', 'noel');
}
