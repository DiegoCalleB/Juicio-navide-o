import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Línea Mágica en los medios · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Han hablado de Línea Mágica', 'Línea Mágica', 'none');
}
