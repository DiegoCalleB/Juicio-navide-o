import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Mensaje del Ratoncito Pérez · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Mensaje del Ratoncito Pérez', 'Línea Mágica', 'raton');
}
