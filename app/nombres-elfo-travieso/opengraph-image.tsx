import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Nombres para el elfo travieso · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Nombres para el elfo travieso', 'Línea Mágica', 'chispa');
}
