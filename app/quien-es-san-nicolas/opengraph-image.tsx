import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = '¿Quién es San Nicolás? · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('¿Quién es San Nicolás?', 'Línea Mágica', 'san_nicolas');
}
