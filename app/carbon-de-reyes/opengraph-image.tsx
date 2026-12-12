import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'El carbón de Reyes · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('El carbón de Reyes', 'Línea Mágica', 'reyes');
}
