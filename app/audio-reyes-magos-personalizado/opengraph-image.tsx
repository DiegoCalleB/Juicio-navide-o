import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Audio de los Reyes Magos personalizado · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Audio de los Reyes Magos personalizado', 'Línea Mágica', 'reyes');
}
