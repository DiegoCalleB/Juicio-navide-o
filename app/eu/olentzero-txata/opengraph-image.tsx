import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Olentzerorekin txata euskaraz · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Olentzerorekin txata euskaraz', 'Línea Mágica · Olentzero', 'olentzero');
}
