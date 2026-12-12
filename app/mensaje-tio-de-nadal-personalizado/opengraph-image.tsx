import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Mensaje del Tió de Nadal · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Mensaje del Tió de Nadal', 'Línea Mágica', 'tio_nadal');
}
