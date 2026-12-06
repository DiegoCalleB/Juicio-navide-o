import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Cartas, ideas y guías de Navidad · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Cartas, ideas y guías de Navidad', 'Línea Mágica', 'noel');
}
