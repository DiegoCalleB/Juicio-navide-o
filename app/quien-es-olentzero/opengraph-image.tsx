import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = '¿Quién es Olentzero? · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('¿Quién es Olentzero?', 'Línea Mágica', 'olentzero');
}
