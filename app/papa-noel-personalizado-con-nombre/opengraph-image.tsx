import { landingOg, OG_SIZE } from '@/lib/seoOg';

export const alt = 'Papá Noel personalizado con su nombre · Línea Mágica';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OgImage() {
  return landingOg('Papá Noel personalizado con su nombre', 'Línea Mágica', 'noel');
}
